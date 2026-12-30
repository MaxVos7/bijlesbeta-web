/**
 * The aanmeld wizard: sections, fields, options and conditional logic.
 *
 * Ported from the Gravity Form "Aanmeldformulier" that currently runs on
 * bijlesbeta.nl. Field keys are English; the trailing comment on each one is
 * the Gravity Forms field id, so the payload can still be mapped back when
 * Laravel starts receiving these submissions.
 *
 * Which fields are visible is a pure function of the current answers — the
 * same rules Gravity Forms evaluates in its conditional logic.
 */

export type SignupValues = {
  lessonKind: string // 57
  lessonKindNote: string // 96
  weeklyHours: string // 83
  totalHours: string // 95
  availability: string // 93
  location: string // 58
  locationNote: string // 97
  school: string // 98
  schoolYear: string // 37
  level: string // 17
  levelOther: string // 85
  subjects: string[] // 81 / 86 / 47
  subjectOther: string // 50
  studentFirstName: string // 9
  studentPhone: string // 4
  contactMethod: string // 91
  contactFirstName: string // 1.3
  contactLastName: string // 1.6
  email: string // 3
  postalCode: string // 67
  houseNumber: string // 68
  street: string // 69
  city: string // 66
  cityCode: string // 72 — hidden in GF, filled by the PDOK address lookup
  municipalityCode: string // 80 — hidden in GF, filled by the PDOK lookup
  addressNote: string // 22
  contactPhone: string // 23
  heardAbout: string // 24
  heardAboutOther: string // the wording behind "Anders"
  consent: boolean // 6
  website: string // honeypot, not a Gravity Forms field
}

export function emptySignupValues(): SignupValues {
  return {
    lessonKind: '',
    lessonKindNote: '',
    weeklyHours: '',
    totalHours: '',
    availability: '',
    location: '',
    locationNote: '',
    school: '',
    schoolYear: '',
    level: '',
    levelOther: '',
    subjects: [],
    subjectOther: '',
    studentFirstName: '',
    studentPhone: '',
    contactMethod: '',
    contactFirstName: '',
    contactLastName: '',
    email: '',
    postalCode: '',
    houseNumber: '',
    street: '',
    city: '',
    cityCode: '',
    municipalityCode: '',
    addressNote: '',
    contactPhone: '',
    heardAbout: '',
    heardAboutOther: '',
    consent: false,
    website: '',
  }
}

/** Text keys — every field except the checkbox group and the consent box. */
export type SignupTextKey = Exclude<keyof SignupValues, 'subjects' | 'consent'>

type Option = { label: string; value: string }

/**
 * Per-field length caps, for `maxlength` on the controls.
 *
 * Read off `SIGNUP_RULES`, which `server/api/aanmelden.post.ts` builds its
 * schema from, so the wizard and the endpoint can't disagree about what fits.
 * They were once written out here a second time — and before that only
 * enforced server-side, which meant a 600-character answer passed all four
 * steps and was rejected on submit, at the bottom of a long form.
 */
export const SIGNUP_MAX: Record<SignupTextKey, number> = maxLengths(SIGNUP_RULES)

/*
  The two halves of that agreement, checked by the compiler rather than by
  eye: a question the rules don't cover, or a rule no question asks for, stops
  the build instead of surfacing as a 422 at the end of the wizard.
*/
const _everyFieldHasARule: Record<SignupTextKey, FieldRule> = SIGNUP_RULES
const _everyRuleHasAField: Record<keyof typeof SIGNUP_RULES, unknown> = emptySignupValues()
void _everyFieldHasARule
void _everyRuleHasAField

export type SignupField =
  | {
      kind: 'radio'
      name: SignupTextKey
      label: string
      hint?: string
      required: boolean
      options: Option[]
    }
  | {
      kind: 'select'
      name: SignupTextKey
      label: string
      hint?: string
      required: boolean
      options: Option[]
    }
  | {
      kind: 'text'
      name: SignupTextKey
      label: string
      hint?: string
      required: boolean
      placeholder?: string
      inputType?: 'text' | 'tel' | 'email' | 'number'
      autocomplete?: string
      min?: number
      max?: number
    }
  /**
   * Gravity Forms' Name field: one label over two inputs sharing a row, with
   * the part name repeated as the placeholder. Modelled as its own kind
   * rather than two `text` fields so the label stays single, as on the live
   * form.
   */
  | {
      kind: 'name'
      name: SignupTextKey
      label: string
      hint?: string
      required: boolean
      parts: { name: SignupTextKey; placeholder: string; autocomplete: string }[]
    }
  | {
      kind: 'checkbox'
      name: 'subjects'
      label: string
      hint?: string
      required: boolean
      options: string[]
    }

export type SignupStep = {
  /**
   * Stable id for this step, used as the `stap_naam` on
   * `aanmelding_stap_voltooid`.
   *
   * It lives on the step rather than in a list beside it so the two cannot
   * drift: a fifth step will not compile without one, and a renamed `title`
   * leaves the funnel alone. `title` is Dutch prose for the visitor and gets
   * reworded; an analytics id is a key in a chart somebody built six months
   * ago and must not move. This is the same rule the field/rule assertions
   * further up enforce for the questions.
   */
  id: string
  title: string
  intro: string
  fields: (v: SignupValues) => SignupField[]
}

/** Gemeente Groningen. Addresses outside it may be out of reach for tutors. */
export const GRONINGEN_MUNICIPALITY_CODE = '0014'
/** The city of Groningen itself, within that gemeente. */
export const GRONINGEN_CITY_CODE = '1070'

const SUBJECTS_LOWER = ['Wiskunde', 'Natuurkunde', 'Scheikunde', 'NaSk']
/** The live field lists these interleaved rather than pairing the two
    wiskundes — kept in its order so the form reads the same. */
const SUBJECTS_UPPER = ['Wiskunde A', 'Natuurkunde', 'Wiskunde B', 'Scheikunde']

/** Basisschool (level 4) has groep 1–8; every other level 1–6. */
export function maxSchoolYear(v: Pick<SignupValues, 'level'>): number {
  return v.level === '4' ? 8 : 6
}

/** Which set of Bijlesvakken applies, or none if level/year don't say yet. */
function subjectOptions(v: SignupValues): string[] | null {
  const year = Number.parseInt(v.schoolYear, 10)
  const havoVwo = v.level === '2' || v.level === '3'
  const lower = Boolean(v.level) && !havoVwo
  const middle = havoVwo && v.schoolYear !== '' && year <= 3
  const upper = havoVwo && v.schoolYear !== '' && year >= 4

  if (lower || middle) return SUBJECTS_LOWER
  if (upper) return SUBJECTS_UPPER
  return null
}

/** "Ik ken jullie van" — the value is the label, as the portal stores it as text. */
export const HEARD_ABOUT_OPTIONS: Option[] = [
  'Vrienden of familie',
  'Google',
  'Instagram',
  'LinkedIn',
  'Mond tot mond',
  'Be Quick sponsor',
  'Anders',
].map((label) => ({ label, value: label }))

/**
 * The niveau options, hoisted out of the step so they can be read twice.
 *
 * The question needs the labels; analytics needs to turn the stored answer
 * back into one. `level` is stored as the portal's own numeric code — `'3'`
 * for vwo — and a bare `3` in PostHog is a number nobody can read six months
 * later. Looking the label up here rather than writing a second map means a
 * level added to this list cannot go out unlabelled: there is only one list.
 *
 * The labels double as the analytics slugs, which is why they are lowercase.
 */
export const LEVEL_OPTIONS: Option[] = [
  { label: 'Selecteer niveau', value: '' },
  { label: 'vmbo', value: '1' },
  { label: 'havo', value: '2' },
  { label: 'vwo', value: '3' },
  { label: 'basisschool', value: '4' },
  { label: 'Anders', value: 'different' },
]

/**
 * The "hoeveel bijles denk je nodig te hebben" options, hoisted for the same
 * reason as `LEVEL_OPTIONS`. Stored as `'1'`/`'2'`/`'3'`, which say nothing on
 * their own, so `optionLabel` is what turns one back into its question.
 */
export const TOTAL_HOURS_OPTIONS: Option[] = [
  { label: '1 uur', value: '1' },
  { label: 'tussen de 2 en 5 uur', value: '2' },
  { label: 'meer dan 5 uur', value: '3' },
]

/**
 * The readable form of a stored answer, for analytics.
 *
 * Returns the option's own label, so it can only ever describe a choice the
 * form actually offered. An answer with no matching option — which is what a
 * removed option leaves behind in a half-finished form — comes back empty
 * rather than as a stale code.
 */
export function optionLabel(options: Option[], value: string): string {
  if (!value) return ''
  return options.find((option) => option.value === value)?.label ?? ''
}

export const signupSteps: SignupStep[] = [
  {
    /*
      The proefles block's three fields, as the wizard's own first step. A
      visitor who came through `LeadForm` has already answered it and is put
      on step 2; one who came straight here answers it now. Either way the
      draft starts with a name and a number the office can ring.

      The e-mail is optional *here* and required on the last step, as on the
      block itself (live form 1). `contactFirstName` is the one "Naam" field
      on this step and the Voornaam of the split name on the last.
    */
    id: 'gegevens',
    title: 'Gegevens',
    intro:
      'Laat je naam en telefoonnummer achter, dan nemen we contact met je op over je gratis proefles.',
    fields: () => [
      {
        kind: 'text',
        name: 'contactFirstName',
        label: 'Naam',
        required: true,
        placeholder: 'Naam',
        autocomplete: 'name',
      },
      {
        kind: 'text',
        name: 'studentPhone',
        label: 'Telefoonnummer',
        required: true,
        placeholder: 'Telefoonnummer',
        inputType: 'tel',
        autocomplete: 'tel',
      },
      {
        kind: 'text',
        name: 'email',
        label: 'E-mailadres',
        required: false,
        placeholder: 'E-mailadres',
        inputType: 'email',
        autocomplete: 'email',
      },
    ],
  },

  {
    id: 'bijles',
    title: 'Bijles',
    intro:
      'We krijgen graag een beeld van wat je zoekt, zodat we zo snel mogelijk de juiste docent kunnen vinden.',
    fields: (v) => {
      const fields: SignupField[] = [
        {
          kind: 'radio',
          name: 'lessonKind',
          label: 'Wat voor soort bijles zoek je?',
          required: true,
          options: [
            { label: 'Wekelijks bijles', value: 'weekly' },
            {
              label: 'Af en toe bijles (bijvoorbeeld voor toetsen of examens)',
              value: 'incidental',
            },
            { label: 'Anders', value: 'different' },
          ],
        },
      ]

      if (v.lessonKind === 'different') {
        fields.push({
          kind: 'text',
          name: 'lessonKindNote',
          label: 'Geef een toelichting over wat je verwacht van de bijles',
          required: false,
          placeholder:
            'Ik heb over twee weken een toets. Ik heb nog snel wat ondersteuning nodig.',
        })
      }

      if (v.lessonKind === 'weekly') {
        fields.push({
          kind: 'radio',
          name: 'weeklyHours',
          label: 'Hoeveel uur bijles wil je ongeveer?',
          required: true,
          options: [
            { label: '1 uur per week', value: 'basis' },
            { label: '2 uur per week', value: 'standard' },
            { label: 'Meer dan 2 uur per week', value: 'premium' },
          ],
        })
      }

      if (v.lessonKind === 'incidental' || v.lessonKind === 'different') {
        fields.push({
          kind: 'radio',
          name: 'totalHours',
          label: 'Hoeveel bijles denk je nodig te hebben?',
          required: true,
          options: TOTAL_HOURS_OPTIONS,
        })
      }

      // Only the answer that belongs to the chosen lesson kind counts —
      // switching from Wekelijks to Anders left the old one in state and
      // unlocked the next question before it had been answered.
      const hoursAnswered = v.lessonKind === 'weekly' ? v.weeklyHours : v.totalHours
      if (hoursAnswered.trim()) {
        fields.push({
          kind: 'text',
          name: 'availability',
          label: 'Op welk moment van de week ben je vaak beschikbaar voor bijles?',
          required: true,
          placeholder: 'dinsdag- en donderdagavond',
        })
      }

      if (v.availability.trim()) {
        fields.push({
          kind: 'radio',
          name: 'location',
          label: 'Waar wil je het liefst bijles krijgen?',
          hint: 'Op welke locatie zou je bijles het liefste laten plaatsvinden.',
          required: true,
          options: [
            { label: 'Thuis', value: 'at_home' },
            { label: 'Openbare locaties (zoals een bieb)', value: 'library' },
            { label: 'Op school', value: 'at_school' },
            { label: 'Online', value: 'online' },
            { label: 'Anders', value: 'anders' },
          ],
        })
      }

      if (v.location === 'anders') {
        fields.push({
          kind: 'text',
          name: 'locationNote',
          label: 'Geef toelichting over waar je de bijles wil laten plaatsvinden.',
          required: false,
          placeholder: 'Ik wil bijles op de hogeschool',
        })
      }

      if (v.location === 'at_school') {
        fields.push({
          kind: 'text',
          name: 'school',
          label: 'Op welke school zit je?',
          required: false,
          placeholder: 'Het Werkman College',
        })
      }

      return fields
    },
  },

  {
    id: 'leerling_en_vak',
    title: 'Leerling en vak',
    intro:
      'Vertel ons voor wie de bijles is en met welk vak we kunnen helpen. Daarna neemt de docent contact op om de proefles in te plannen.',
    fields: (v) => {
      const fields: SignupField[] = [
        {
          kind: 'text',
          name: 'studentFirstName',
          label: 'Voornaam leerling',
          required: true,
          placeholder: 'Voornaam leerling',
        },
        {
          kind: 'select',
          name: 'level',
          label: 'Niveau',
          required: true,
          options: LEVEL_OPTIONS,
        },
      ]

      if (v.level === 'different') {
        fields.push({
          kind: 'text',
          name: 'levelOther',
          label: 'Ander niveau',
          required: false,
        })
      }

      fields.push({
        kind: 'text',
        name: 'schoolYear',
        label: 'Schooljaar',
        /*
          Basisschool runs to groep 8, every other level to 6. The portal's
          `student_year` allows 1–8 and the shared rule is that outer bound;
          the 6 for the other levels is held here and in `SignupForm`.
        */
        hint: `Voer een getal tussen 1 en ${maxSchoolYear(v)} in.`,
        required: true,
        placeholder: 'Schooljaar',
        inputType: 'number',
        /*
          `student_year` is `min:1` as well as `max:6` on the portal, and a 0
          fails the whole submission just as an 8 does. These two are the
          control's own attributes; the range that is *enforced* — for the
          wizard and the endpoint alike — is `SIGNUP_RULES.schoolYear`, so
          change it there as well if it ever moves.
        */
        min: 1,
        max: maxSchoolYear(v),
      })

      const subjects = subjectOptions(v)
      if (subjects) {
        fields.push({
          kind: 'checkbox',
          name: 'subjects',
          label: 'Bijlesvakken',
          required: true,
          options: subjects,
        })
      }

      if (v.level) {
        fields.push({
          kind: 'text',
          name: 'subjectOther',
          label: 'Staat het vak er niet tussen?',
          required: false,
        })
      }

      fields.push(
        {
          kind: 'text',
          name: 'studentPhone',
          label: 'Telefoonnummer leerling',
          hint: 'Op dit nummer neemt de bijlesdocent contact met je op om een proefles in te plannen.',
          required: true,
          placeholder: 'Telefoonnummer',
          inputType: 'tel',
          autocomplete: 'tel',
        },
        {
          kind: 'radio',
          name: 'contactMethod',
          label: 'Hoe kan de bijlesdocent contact opnemen?',
          required: true,
          options: [
            { label: 'Whatsapp (aanbevolen)', value: 'Whatsapp (aanbevolen)' },
            { label: 'Sms', value: 'Sms' },
            { label: 'Bellen', value: 'Bellen' },
          ],
        },
      )

      return fields
    },
  },

  {
    id: 'factuurgegevens',
    title: 'Factuurgegevens',
    intro:
      'Bijna klaar, we hebben alleen nog een paar gegevens nodig voor de administratie.',
    fields: (v) => {
      const fields: SignupField[] = [
        {
          kind: 'name',
          name: 'contactFirstName',
          label: 'Naam contactpersoon',
          required: true,
          parts: [
            {
              name: 'contactFirstName',
              placeholder: 'Voornaam',
              autocomplete: 'given-name',
            },
            {
              name: 'contactLastName',
              placeholder: 'Achternaam',
              autocomplete: 'family-name',
            },
          ],
        },
        {
          kind: 'text',
          name: 'email',
          label: 'E-mailadres',
          required: true,
          placeholder: 'E-mailadres',
          inputType: 'email',
          autocomplete: 'email',
        },
        {
          kind: 'text',
          name: 'postalCode',
          label: 'Postcode',
          required: true,
          placeholder: 'Postcode',
          autocomplete: 'postal-code',
        },
        {
          kind: 'text',
          name: 'houseNumber',
          label: 'Huisnummer',
          required: true,
          placeholder: 'Huisnummer',
        },
      ]

      // Gravity Forms reveals street and city once postcode and house number
      // are both filled; the address lookup normally fills them in by then.
      if (v.postalCode && v.houseNumber) {
        fields.push(
          {
            kind: 'text',
            name: 'street',
            label: 'Straat',
            required: true,
            placeholder: 'Straat',
            autocomplete: 'address-line1',
          },
          {
            kind: 'text',
            name: 'city',
            label: 'Plaats',
            required: true,
            placeholder: 'Plaats',
            autocomplete: 'address-level2',
          },
        )
      }

      fields.push(
        {
          kind: 'text',
          name: 'addressNote',
          label: 'Adres opmerking',
          required: false,
          placeholder: 'Adres opmerking (optioneel)',
        },
        {
          kind: 'text',
          name: 'contactPhone',
          label: 'Telefoonnummer contactpersoon',
          required: false,
          placeholder: 'Telefoonnummer contactpersoon (optioneel)',
          inputType: 'tel',
        },
        {
          kind: 'radio',
          name: 'heardAbout',
          label: 'Ik ken jullie van',
          required: true,
          // The value is the label: it goes to the portal's `account_known_via`
          // and into the office copy as written.
          options: HEARD_ABOUT_OPTIONS,
        },
      )

      if (v.heardAbout === 'Anders') {
        fields.push({
          kind: 'text',
          name: 'heardAboutOther',
          label: 'Waar ken je ons van?',
          required: true,
          placeholder: 'Vul in waar je ons van kent',
        })
      }

      return fields
    },
  },
]

/**
 * The wizard's heading for a visitor handed over by a campaign's proefles
 * block, keyed by the `actie` query parameter `LeadForm` adds to its
 * redirect. They have already given their name and number, so the wizard
 * greets them as nearly done rather than as a fresh start. An unknown key
 * falls back to `signupCopy`.
 */
type ActieCopy = {
  title: string
  intro: string
  /**
   * The lines that otherwise promise a proefles, for a campaign that has none:
   * the kicker, a step's intro by step id, a field's hint by field name, and
   * the thank-you page. That page reads them off the same `actie` parameter.
   */
  kicker?: string
  stepIntros?: Readonly<Record<string, string>>
  hints?: Readonly<Record<string, string>>
  bedankt?: { body: string; steps: readonly { title: string; body: string }[] }
}

export const signupActieCopy: Record<string, ActieCopy> = {
  utrecht: {
    title: 'Bijna klaar!',
    intro: 'We hebben nog wat gegevens nodig om een passende docent te vinden.',
  },
  /** `/bijles-in-groningen`; the key is `campaignKey` in its data file. */
  'groningen-week': {
    title: 'Bijna klaar!',
    intro: 'We hebben nog wat gegevens nodig om een passende docent te vinden.',
    kicker: 'Tijdelijk: eerste week gratis bij elk pakket',
    stepIntros: {
      gegevens: 'Laat je naam en telefoonnummer achter, dan nemen we contact met je op over je bijles.',
      leerling_en_vak:
        'Vertel ons voor wie de bijles is en met welk vak we kunnen helpen. Daarna neemt de docent contact op om de eerste les in te plannen.',
    },
    hints: {
      studentPhone: 'Op dit nummer neemt de bijlesdocent contact met je op om de eerste les in te plannen.',
    },
    bedankt: {
      body: 'We hebben je aanmelding goed ontvangen. We nemen binnenkort contact met je op om je eerste les in te plannen.',
      steps: [
        { title: 'We zoeken je docent', body: 'We gaan direct op zoek naar een docent die goed bij je past.' },
        { title: 'Je pakket start', body: 'Je krijgt de factuur met de gratis week eraf. Je kunt al beginnen voordat je hebt betaald.' },
        { title: 'Je eerste les', body: 'Niet tevreden met de eerste les? Laat het ons weten, dan krijg je die terugbetaald.' },
      ],
    },
  },
}

export const signupCopy = {
  kicker: 'Start altijd met een gratis proefles',
  title: 'Aanmelden',
  stepLabel: (step: number, total: number) => `Stap ${step} van ${total}`,
  next: 'Volgende',
  back: 'Vorige',
  submit: 'Aanmelden',
  submitting: 'Versturen…',
  /** While a returning visitor's saved answers are fetched. */
  resuming: 'We halen je aanmelding erbij…',
  invalid: 'Vul de verplichte velden in om verder te gaan.',
  /** Shown under the individual field, as Gravity Forms does. */
  fieldRequired: 'Dit veld is verplicht.',
  numberRange: (max: number) => `Voer een getal kleiner dan of gelijk aan ${max} in.`,
  numberMin: (min: number) => `Voer een getal groter dan of gelijk aan ${min} in.`,
  wholeNumber: 'Voer een heel getal in.',
  invalidEmail: 'Vul een geldig e-mailadres in.',
  /* The portal only accepts `0612345678` or `+31612345678`; see `normalisePhone`. */
  invalidPhone: 'Vul een geldig Nederlands telefoonnummer in, bijvoorbeeld 0612345678.',
  tooLong: (max: number) => `Dit antwoord is te lang. Gebruik maximaal ${max} tekens.`,
  requiredMark: '(Vereist)',
  /** The privacy consent on the first step, which already saves a draft. */
  privacyPrefix: 'Ik ga akkoord met het',
  privacyLink: 'privacybeleid',
  consentPrefix: 'Ik ga akkoord met de',
  consentTerms: 'algemene voorwaarden',
  consentAnd: 'en het',
  consentPrivacy: 'privacy beleid',
  lookingUpAddress: 'We zoeken je adres op…',
  travelWarning:
    'Let op: voor bijles aan huis buiten Groningen rekenen we een extra reisvergoeding.',
  // The confirmation is a page of its own now: `aanmeldenBedanktPage` in site.ts.
} as const
