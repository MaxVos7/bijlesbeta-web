import { application, contact, cv, lead, signup } from '../support/answers'
import { CV_URL, DRAFT_TOKEN } from '../support/fake-portal'
import { expect, test } from '../support/server-test'
import { APPLICATIONS, OFFICE, TEST_KEY } from '../support/site-env'

/*
  The four form routes, end to end: a request in, and on the other side the
  portal and the mailbox it is handed to — both fakes, on this machine.

  What is being guarded is the promise in CLAUDE.md under "The office copy": a
  submission is only ever lost when the portal *and* the mail both failed, and
  then the visitor is told so.
*/

test.describe('/api/aanmelden', () => {
  test('hands a valid aanmelding to the portal and mails the office', async ({ api, portal, mailbox }) => {
    const response = await api.post('/api/aanmelden', { data: { ...signup, draftToken: DRAFT_TOKEN } })

    expect(response.status()).toBe(200)
    expect(await response.json()).toMatchObject({ ok: true })

    const [sent, ...more] = portal.sentTo('/register-external-full')
    expect(more).toHaveLength(0)
    expect(sent!.key).toBe(TEST_KEY)
    expect(sent!.json).toMatchObject({
      student_first_name: 'Testleerling',
      student_phone_number: '0600000000',
      student_level: 3,
      student_subjects_1: '2,4',
      student_year: '4',
      student_interval_type: 'weekly',
      student_weekly_amount_indication: 'standard',
      account_name: 'Testouder Voorbeeld',
      account_email: 'ouder@example.test',
      // Left blank by the visitor, and the portal needs the key regardless.
      account_phone_number: '',
      draft_token: DRAFT_TOKEN,
    })

    expect(mailbox.mails).toHaveLength(1)
    expect(mailbox.mails[0]).toMatchObject({ to: [OFFICE], subject: 'Aanmelding: Testouder Voorbeeld' })
    expect(mailbox.mails[0]!.text).toContain('Bijlesvakken: Wiskunde B, Natuurkunde')
  })

  test('keeps the aanmelding when the portal does not answer', async ({ api, portal, mailbox }) => {
    test.setTimeout(60_000)
    portal.on('/register-external-full', 'silence')

    const response = await api.post('/api/aanmelden', { data: signup })

    expect(await response.json()).toMatchObject({ ok: true })
    expect(mailbox.mails).toHaveLength(1)
    expect(mailbox.mails[0]!.subject).toBe('[NIET VERWERKT] Aanmelding: Testouder Voorbeeld')
    expect(mailbox.mails[0]!.text).toContain('Telefoonnummer leerling: 0600000000')
  })

  test('keeps the aanmelding when the portal refuses it, and says why', async ({ api, portal, mailbox }) => {
    portal.on('/register-external-full', { status: 422, body: { errors: { account_postcode: ['nee'] } } })

    expect(await (await api.post('/api/aanmelden', { data: signup })).json()).toMatchObject({ ok: true })
    expect(mailbox.mails[0]!.subject).toContain('[NIET VERWERKT]')
    expect(mailbox.mails[0]!.text).toContain('account_postcode')
  })

  test('does not take a redirect from the portal for a delivery', async ({ api, portal, mailbox }) => {
    portal.on('/register-external-full', { status: 302, location: '/login' })

    await api.post('/api/aanmelden', { data: signup })
    expect(mailbox.mails[0]!.subject).toContain('[NIET VERWERKT]')
  })

  test('tells the visitor to call when neither portal nor mail took it', async ({ api, portal, mailbox }) => {
    portal.on('/register-external-full', { status: 500 })
    mailbox.refusing = true

    const response = await api.post('/api/aanmelden', { data: signup })

    // 200 on purpose: a 502 would be replaced by the CDN's own error page.
    expect(response.status()).toBe(200)
    expect(await response.json()).toEqual({
      ok: false,
      message: 'We konden je aanmelding niet versturen. Bel of app ons even, dan plannen we je proefles direct in.',
    })
  })

  for (const [what, change] of Object.entries({
    'a phone number that is none': { studentPhone: '12345' },
    'an e-mail address that is none': { email: 'ouder@example' },
    'a school year out of range': { schoolYear: '9' },
    'no subjects': { subjects: [] },
    'no consent': { consent: false },
  })) {
    test(`refuses ${what}`, async ({ api, portal, mailbox }) => {
      const response = await api.post('/api/aanmelden', { data: { ...signup, ...change } })

      expect(response.status()).toBe(422)
      expect((await response.json()).data.message).toBe('Controleer de ingevulde gegevens en probeer het opnieuw.')
      expect(portal.requests).toHaveLength(0)
      expect(mailbox.mails).toHaveLength(0)
    })
  }
})

test.describe('/api/aanmelding-concept', () => {
  test('saves only what was answered, and returns the token', async ({ api, portal, mailbox }) => {
    const response = await api.post('/api/aanmelding-concept', {
      data: { step: 1, stepName: 'gegevens', answers: { contactFirstName: 'Testouder', studentPhone: '0600000000' } },
    })

    expect(await response.json()).toEqual({ ok: true, token: DRAFT_TOKEN })

    const draft = portal.sentTo('/external-signup-draft')[0]!.json!
    expect(draft).toMatchObject({ step: 1, account_name: 'Testouder', student_phone_number: '0600000000' })
    // A blank here would wipe an address the portal already holds.
    expect(draft).not.toHaveProperty('account_email')
    expect(mailbox.mails).toHaveLength(0)
  })

  test('is not an error for the visitor when the portal fails', async ({ api, portal }) => {
    portal.on('/external-signup-draft', { status: 500 })

    const response = await api.post('/api/aanmelding-concept', { data: { step: 1, answers: {} } })
    expect(response.status()).toBe(200)
    expect(await response.json()).toEqual({ ok: false, token: null })
  })
})

test.describe('/api/lead', () => {
  test('opens a draft and mails the office', async ({ api, portal, mailbox }) => {
    const response = await api.post('/api/lead', { data: lead })

    expect(await response.json()).toEqual({ ok: true, delivered: true, token: DRAFT_TOKEN })
    expect(portal.sentTo('/external-signup-draft')[0]!.json).toMatchObject({
      step: 0,
      account_name: 'Testouder',
      student_phone_number: '0600000000',
    })
    expect(mailbox.mails[0]).toMatchObject({ to: [OFFICE], subject: 'Gratis proefles: Testouder' })
    expect(mailbox.mails[0]!.text).toContain('Pagina: /tarieven/')
    // A lead is not a registration.
    expect(portal.sentTo('/register-external-full')).toHaveLength(0)
  })

  test('still mails the office when the portal does not answer', async ({ api, portal, mailbox }) => {
    test.setTimeout(60_000)
    portal.on('/external-signup-draft', 'silence')

    expect(await (await api.post('/api/lead', { data: lead })).json()).toEqual({ ok: true, delivered: true, token: null })
    expect(mailbox.mails).toHaveLength(1)
  })

  test('refuses a lead nobody can ring back', async ({ api, portal, mailbox }) => {
    expect((await api.post('/api/lead', { data: { ...lead, phone: '' } })).status()).toBe(422)
    expect((await api.post('/api/lead', { data: { ...lead, phone: '12345' } })).status()).toBe(422)
    expect(portal.requests).toHaveLength(0)
    expect(mailbox.mails).toHaveLength(0)
  })
})

test.describe('/api/contact', () => {
  test('hands a message to the portal, which does the mailing itself', async ({ api, portal, mailbox }) => {
    expect(await (await api.post('/api/contact', { data: contact })).json()).toEqual({ ok: true })

    expect(portal.sentTo('/register-external-contact')[0]!.json).toMatchObject({
      name: contact.name,
      email: contact.email,
      message: contact.message,
    })
    expect(mailbox.mails).toHaveLength(0)
  })

  test('mails the office when the portal does not answer', async ({ api, portal, mailbox }) => {
    test.setTimeout(60_000)
    portal.on('/register-external-contact', 'silence')

    expect(await (await api.post('/api/contact', { data: contact })).json()).toEqual({ ok: true })
    expect(mailbox.mails[0]!.subject).toContain('[NIET VERWERKT] Contact')
    expect(mailbox.mails[0]!.text).toContain(contact.message)
  })

  test('admits it when neither portal nor mail took it', async ({ api, portal, mailbox }) => {
    portal.on('/register-external-contact', { status: 503 })
    mailbox.refusing = true

    const answer = await (await api.post('/api/contact', { data: contact })).json()
    expect(answer.ok).toBe(false)
    expect(answer.message).toContain('Bel of mail ons')
  })

  test('refuses a message without a usable sender or text', async ({ api, portal }) => {
    expect((await api.post('/api/contact', { data: { ...contact, email: 'ouder' } })).status()).toBe(422)
    expect((await api.post('/api/contact', { data: { ...contact, message: 'kort' } })).status()).toBe(422)
    expect(portal.requests).toHaveLength(0)
  })
})

test.describe('/api/solliciteren', () => {
  test('uploads the CV, posts the application and mails both', async ({ api, portal, mailbox }) => {
    const response = await api.post('/api/solliciteren', { multipart: { ...application, cv } })

    expect(await response.json()).toEqual({ ok: true })
    // The upload has to come first: the application carries its address.
    expect(portal.requests.map(request => request.path)).toEqual([
      '/upload-external-resume',
      '/register-external-applicant',
    ])
    expect(portal.requests[0]!.body).toContain('a CV that only exists in the tests')
    expect(portal.requests[1]!.json).toMatchObject({
      first_name: 'Teststudent',
      phone_number: '0600000000',
      subjects: '2',
      resume_url: CV_URL,
    })

    expect(mailbox.mails[0]).toMatchObject({ to: [APPLICATIONS], subject: 'Sollicitatie: Teststudent Voorbeeld' })
    expect(mailbox.mails[0]!.attachments).toEqual([{ filename: cv.name, content: cv.buffer }])
  })

  test('saves the CV in the mail when the upload never answers', async ({ api, portal, mailbox }) => {
    test.setTimeout(90_000)
    portal.on('/upload-external-resume', 'silence')

    expect(await (await api.post('/api/solliciteren', { multipart: { ...application, cv } })).json()).toEqual({ ok: true })
    // Never an application without its CV.
    expect(portal.sentTo('/register-external-applicant')).toHaveLength(0)
    expect(mailbox.mails[0]!.subject).toContain('[NIET VERWERKT]')
    expect(mailbox.mails[0]!.attachments[0]!.content).toEqual(cv.buffer)
  })

  test('says so when a chosen kennismaking was just taken', async ({ api, portal, mailbox }) => {
    portal.on('/register-external-applicant', { status: 201, body: { intake: { booked: false } } })

    const response = await api.post('/api/solliciteren', { multipart: { ...application, intakeEventId: '7', cv } })
    expect(await response.json()).toEqual({ ok: true, intake: { booked: false } })
    expect(mailbox.mails[0]!.text).toContain('NOG INPLANNEN')
  })

  test('refuses an application without a CV, or with a file that is none', async ({ api, portal, mailbox }) => {
    const without = await api.post('/api/solliciteren', { multipart: application })
    expect(without.status()).toBe(422)
    expect((await without.json()).data.message).toBe('Voeg je CV toe om je aan te melden.')

    const image = { name: 'foto.png', mimeType: 'image/png', buffer: Buffer.from('png') }
    expect((await api.post('/api/solliciteren', { multipart: { ...application, cv: image } })).status()).toBe(422)

    expect(portal.requests).toHaveLength(0)
    expect(mailbox.mails).toHaveLength(0)
  })
})

test('a filled honeypot gets a thank-you and goes nowhere', async ({ api, portal, mailbox }) => {
  const website = 'https://spam.example.test'

  for (const response of [
    await api.post('/api/aanmelden', { data: { ...signup, website } }),
    await api.post('/api/contact', { data: { ...contact, website } }),
    await api.post('/api/lead', { data: { ...lead, website } }),
    await api.post('/api/solliciteren', { multipart: { ...application, website, cv } }),
  ]) {
    expect(await response.json()).toMatchObject({ ok: true })
  }

  expect(portal.requests).toHaveLength(0)
  expect(mailbox.mails).toHaveLength(0)
})
