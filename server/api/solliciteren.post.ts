import { z } from 'zod'
import type { H3Event } from 'h3'
import type { Row } from '../utils/office-copy'
import type { PortalResult } from '../utils/portal'

/**
 * Docent applications, posted to the portal's `register-external-applicant` —
 * the endpoint the Gravity Forms "Sollicitatieformulier" webhook uses today.
 *
 * This one takes multipart rather than JSON, because the CV travels with it.
 * The portal's `resume_url` is required and is handed to a job that fetches it
 * over HTTP, so the file has to be somewhere public before the application is
 * posted: the CV is uploaded first, and the application is only sent once that
 * returns a URL. An applicant is never recorded without the CV they attached.
 *
 * If either step fails, the application is not lost with it — the office gets
 * the answers *and the CV as an attachment*, which at that moment is the only
 * copy of the file in existence. That is the one thing this route must never
 * get wrong: somebody's CV cannot be asked for twice.
 */

/**
 * Matches the portal's own rules, so a submission it would refuse fails here.
 *
 * The rules are `APPLICATION_RULES` in `shared/utils/form-rules.ts`, which
 * `ApplicationForm` checks against before it posts — this route used to spell
 * them out a second time, and the two halves drifted: the form checked the
 * phone number and nothing else's length, so a long motivation or a mistyped
 * e-mail cost the applicant everything they had typed, CV included.
 */
const schema = z.object({
  ...ruleFields(APPLICATION_RULES),
  subjects: ruleList(APPLICATION_SUBJECTS_RULE),
  privacy: z.literal(true),
})

/** What the portal's resume job can actually read back. */
const ALLOWED_CV_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]
const MAX_CV_BYTES = 10 * 1024 * 1024

/** UTM parameters `ApplicationForm` passes along from the page's own URL. */
const CAMPAIGN_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const

function invalid(message: string): never {
  throw createError({ statusCode: 422, statusMessage: 'Validation failed', data: { message } })
}

export default defineEventHandler(async (event) => {
  rateLimit(event)

  const parts = await readMultipartFormData(event)

  if (!parts?.length) {
    invalid('Controleer de ingevulde gegevens en probeer het opnieuw.')
  }

  // `subjects` repeats once per checked box; everything else appears once.
  const fields: Record<string, unknown> = { subjects: [] as string[] }
  let cv: { data: Uint8Array, filename: string, type: string } | undefined

  for (const part of parts) {
    if (part.name === 'cv' && part.filename) {
      cv = { data: part.data, filename: part.filename, type: part.type ?? 'application/octet-stream' }
      continue
    }
    if (!part.name || part.filename) continue

    const value = part.data.toString('utf8')
    if (part.name === 'subjects') (fields.subjects as string[]).push(value)
    else if (part.name === 'privacy') fields.privacy = value === 'true'
    else fields[part.name] = value
  }

  const body = schema.safeParse(fields)

  if (!body.success) {
    invalid('Controleer de ingevulde gegevens en probeer het opnieuw.')
  }

  const { website, ...v } = body.data

  /*
    The campaign the applicant arrived on, when the form found one in its URL.
    Not part of the schema — it is for the analytics event only and never
    reaches the portal or the office — so it is read off the raw fields,
    clamped, and dropped when absent.
  */
  const campaign: Record<string, string> = {}
  for (const key of CAMPAIGN_KEYS) {
    const value = fields[key]
    if (typeof value === 'string' && value.trim()) campaign[key] = value.trim().slice(0, 200)
  }

  // Silently accept honeypot hits so bots get no signal.
  if (isSpam({ website })) {
    // `as const`, or `ok` widens to boolean and the result stops being a
    // discriminated union the forms can branch on.
    return { ok: true as const }
  }

  if (!cv) invalid('Voeg je CV toe om je aan te melden.')
  if (cv.data.length > MAX_CV_BYTES) invalid('Je CV is te groot. Gebruik een bestand van maximaal 10 MB.')
  if (!ALLOWED_CV_TYPES.includes(cv.type)) invalid('Gebruik een pdf- of Word-bestand voor je CV.')

  /*
    The upload and the application are two calls to a portal that may be down
    for both. Neither ends the request any more: whatever happened, the office
    gets the application with the CV attached, and the applicant is told it
    arrived unless it reached nobody at all.
  */
  const upload = await uploadResume(event, cv)

  const handoff = upload.ok
    ? await postToPortal(
        event,
        '/register-external-applicant',
        portalPayload({
          first_name: v.firstName,
          last_name: v.lastName,
          phone_number: normalisePhone(v.phone) ?? v.phone,
          email: v.email,
          subjects: subjectIds(v.subjects),
          study: v.study,
          motivation: v.motivation,
          // Absent only when the portal isn't configured, which is dev-only —
          // the upload reports a failure rather than a null url otherwise.
          resume_url: upload.url ?? '',
          postcode: v.postalCode,
          housenumber: v.houseNumber,
          known_via: v.heardFrom,
          // Blank when no time was picked; the portal reads that as none.
          intake_event_id: v.intakeEventId,
        }),
      )
    : upload

  /*
    The kennismaking time, when one was picked. The portal books it in the same
    call that creates the applicant and says whether it did: a time somebody
    else took a moment earlier is not a reason to refuse an application, so it
    comes back as `booked: false` on a 201. Three outcomes, then — booked, not
    booked, and a hand-off that failed so nothing was — and only the first is
    an appointment. The office reads which one it was, because in the other two
    somebody is waiting for a call.
  */
  const intake = v.intakeEventId ? await intakeOutcome(event, v.intakeEventId, handoff) : null

  const { applicationsEmail } = useRuntimeConfig(event)

  const delivered = await sendOfficeCopy(event, {
    to: applicationsEmail,
    kind: 'Sollicitatie',
    from: { name: `${v.firstName} ${v.lastName}`.trim(), email: v.email },
    outcome: handoff.ok ? { ok: true } : { ok: false, reason: handoff.reason },
    rows: [
      ['Naam', `${v.firstName} ${v.lastName}`.trim()],
      ['E-mailadres', v.email],
      ['Telefoonnummer', normalisePhone(v.phone) ?? v.phone],
      ['Postcode en huisnummer', `${v.postalCode} ${v.houseNumber}`.trim()],
      ['Vakken', v.subjects],
      ['Studie', v.study],
      ['Motivatie', v.motivation],
      ['Ken ons van', v.heardFrom],
      ['Kennismaking', intake ? intake.forOffice : 'geen tijd gekozen'],
      ['CV', cv.filename],
    ] satisfies Row[],
    /*
      Always attached, not only on a failure. The portal keeps the staged
      upload for seven days and deletes it once the queue has fetched it, so
      the mail is the office's own lasting copy — and if the upload failed, it
      is the only one.
    */
    attachments: [{ filename: cv.filename, content: cv.data, contentType: cv.type }],
  })

  const result = deliveryResult(handoff, delivered,
    'We konden je aanmelding niet versturen. Mail je CV en motivatie naar ons, dan pakken we het direct op.',
  )

  /*
    The conversion, counted here and not only in the browser — see
    `captureServerEvent`. On every application that passed validation,
    including one that reached nobody (`aangekomen: false`), so a failure is
    visible too. Not on a honeypot hit, which returned above. Only the shape of
    the submission: the subject labels are our own checkbox options.
  */
  captureServerEvent(event, 'sollicitatie_ontvangen', {
    aangekomen: result.ok,
    portaal_verwerkt: handoff.ok,
    kantoor_gemaild: delivered,
    vakken: v.subjects,
    vakken_aantal: v.subjects.length,
    kennismaking: intake ? (intake.forVisitor.booked ? 'geboekt' : 'niet_geboekt') : 'geen',
    ...campaign,
  })

  // Only on a submission that arrived: there is no appointment to talk about
  // on one that reached nobody.
  return result.ok && intake ? { ...result, intake: intake.forVisitor } : result
})

/** What the applicant is told about the time they picked. */
type IntakeAnswer = { booked: true, label: string, location: string } | { booked: false }

async function intakeOutcome(
  event: H3Event,
  chosen: string,
  handoff: PortalResult,
): Promise<{ forOffice: string, forVisitor: IntakeAnswer }> {
  const answer = handoff.ok ? handoff.data?.intake : undefined
  const booked = answer?.booked === true ? parseIntakeSlot(answer) : null

  if (booked) {
    const place = booked.location ? ` (${booked.location})` : ''

    return {
      forOffice: `${intakeLabel(booked)}${place} — ingepland in het portaal`,
      forVisitor: { booked: true, label: intakeLabel(booked), location: booked.location },
    }
  }

  // Not booked. Name the time anyway, so the office knows what was asked for —
  // read back from the portal rather than taken from the form, which only
  // knows an id.
  const slot = (await fetchIntakeSlots(event)).find(slot => String(slot.id) === chosen)
  const wanted = slot ? intakeLabel(slot) : `tijd ${chosen}`

  return {
    forOffice: handoff.ok
      ? `koos ${wanted}, maar die tijd was niet meer vrij — NOG INPLANNEN`
      : `koos ${wanted} — NIET INGEPLAND, de aanmelding is niet verwerkt`,
    forVisitor: { booked: false },
  }
}
