import type { Page } from '@playwright/test'
import { expect, open, test } from '../support/browser-test'

const THANKS = /\/aanmelden\/bedankt\/$/
const CALL_US = 'We konden je aanmelding niet versturen. Bel of app ons even.'

test.beforeEach(({ api }) => {
  api.on('/api/aanmelding-concept', { json: { ok: true, token: 'concept-1' } })
  api.on('/api/adres', {
    json: { found: true, street: 'Teststraat', city: 'Groningen', cityCode: '1070', municipalityCode: '0014' },
  })
  api.on('/api/aanmelden', { json: { ok: true, loggedIn: false } })
})

const next = (page: Page) => page.getByRole('button', { name: 'Volgende' }).click()
const send = (page: Page) => page.getByRole('button', { name: 'Aanmelden', exact: true }).click()
const step = (page: Page, number: number) =>
  expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', String(number))
/**
 * The choices are drawn boxes over a hidden input, so the label is what is
 * clicked — on the box itself, because the consent labels have links in them.
 */
const choose = (page: Page, label: string) =>
  page.locator('form label', { hasText: label }).first().click({ position: { x: 10, y: 10 } })

async function gegevens(page: Page) {
  await page.getByLabel('Naam', { exact: false }).first().fill('Testouder')
  await page.getByLabel('Telefoonnummer').fill('06 00 00 00 00')
  await choose(page, 'Ik ga akkoord')
  await next(page)
  await step(page, 2)
}

async function bijles(page: Page) {
  await choose(page, 'Wekelijks bijles')
  await choose(page, '2 uur per week')
  await page.getByLabel('Op welk moment van de week').fill('dinsdagavond')
  await choose(page, 'Thuis')
  await next(page)
  await step(page, 3)
}

async function leerling(page: Page) {
  await page.getByLabel('Voornaam leerling').fill('Testleerling')
  await page.getByLabel('Niveau').selectOption({ label: 'vwo' })
  await page.getByLabel('Schooljaar').fill('4')
  await choose(page, 'Wiskunde B')
  await choose(page, 'Whatsapp')
  await next(page)
  await step(page, 4)
}

async function factuur(page: Page) {
  await page.getByLabel('Achternaam').fill('Voorbeeld')
  await page.getByLabel('E-mailadres').fill('ouder@example.test')
  await page.getByLabel('Postcode').fill('9712 VL')
  await page.getByLabel('Huisnummer').fill('1')
  await expect(page.getByLabel('Straat')).toHaveValue('Teststraat')
  await choose(page, 'Google')
  await choose(page, 'Ik ga akkoord')
}

async function complete(page: Page) {
  await open(page, '/aanmelden/')
  await gegevens(page)
  await bijles(page)
  await leerling(page)
  await factuur(page)
}

test('a parent gets through all four steps to the thank-you page', async ({ page, api }) => {
  await complete(page)
  await send(page)

  await expect(page).toHaveURL(THANKS)
  await expect(page.getByRole('heading', { name: 'Bedankt voor je aanmelding!' })).toBeVisible()

  expect(api.bodies('/api/aanmelden')).toEqual([expect.objectContaining({
    contactFirstName: 'Testouder',
    contactLastName: 'Voorbeeld',
    email: 'ouder@example.test',
    lessonKind: 'weekly',
    weeklyHours: 'standard',
    location: 'at_home',
    level: '3',
    // A string: the route refuses the number an `<input type="number">` gives.
    schoolYear: '4',
    subjects: ['Wiskunde B'],
    city: 'Groningen',
    consent: true,
    draftToken: 'concept-1',
  })])
  expect(api.bodies('/api/aanmelding-concept').map(body => body.step)).toEqual([1, 2, 3, 4])
})

test('blank and mistyped answers are held back with a message', async ({ page, api }) => {
  await open(page, '/aanmelden/')

  await next(page)
  await step(page, 1)
  // Name, phone and the privacy box; the e-mail is optional here.
  await expect(page.getByText('Dit veld is verplicht.')).toHaveCount(3)

  await page.getByLabel('Naam', { exact: false }).first().fill('Testouder')
  await page.getByLabel('Telefoonnummer').fill('12345')
  await page.getByLabel('E-mailadres').fill('ouder@example')
  await choose(page, 'Ik ga akkoord')
  await next(page)
  await step(page, 1)
  await expect(page.getByText('Vul een geldig Nederlands telefoonnummer in')).toBeVisible()
  await expect(page.getByText('Vul een geldig e-mailadres in.')).toBeVisible()
  expect(api.requests).toHaveLength(0)

  await page.getByLabel('Telefoonnummer').fill('0600000000')
  await page.getByLabel('E-mailadres').fill('ouder@example.test')
  await next(page)
  await step(page, 2)
})

test('a school year that does not exist is held back', async ({ page }) => {
  await open(page, '/aanmelden/')
  await gegevens(page)
  await bijles(page)

  await page.getByLabel('Niveau').selectOption({ label: 'havo' })
  await page.getByLabel('Schooljaar').fill('7')
  await next(page)
  await step(page, 3)
  await expect(page.getByText('Voer een getal kleiner dan of gelijk aan 6 in.')).toBeVisible()

  await page.getByLabel('Niveau').selectOption({ label: 'basisschool' })
  await expect(page.getByText('kleiner dan of gelijk aan 6')).toBeHidden()
})

test('nothing is sent without the final consent', async ({ page, api }) => {
  await complete(page)
  const consent = page.getByRole('checkbox', { name: 'Ik ga akkoord' })
  await expect(consent).toBeChecked()
  await choose(page, 'Ik ga akkoord')
  await expect(consent).not.toBeChecked()
  await send(page)

  await expect(page.getByText('Dit veld is verplicht.')).toBeVisible()
  expect(api.sentTo('/api/aanmelden')).toHaveLength(0)
})

test('a failed aanmelding keeps every answer, and can be sent again', async ({ page, api }) => {
  api.on('/api/aanmelden', { json: { ok: false, message: CALL_US } })
  await complete(page)
  await send(page)
  await expect(page.getByRole('alert')).toHaveText(CALL_US)

  // The route itself is gone: no answer to quote, still a way forward.
  api.on('/api/aanmelden', 'unreachable')
  await send(page)
  await expect(page.getByRole('alert')).toContainText('Er ging iets mis bij het versturen')
  await expect(page.getByLabel('Achternaam')).toHaveValue('Voorbeeld')

  api.on('/api/aanmelden', { json: { ok: true, loggedIn: false } })
  await send(page)
  await expect(page).toHaveURL(THANKS)
  expect(api.sentTo('/api/aanmelden')).toHaveLength(3)
})

test('a silent portal and address service do not stop the aanmelding', async ({ page, api }) => {
  api.on('/api/aanmelding-concept', 'silence')
  api.on('/api/adres', { json: { found: false } })

  await open(page, '/aanmelden/')
  await gegevens(page)
  await bijles(page)
  await leerling(page)

  await page.getByLabel('Achternaam').fill('Voorbeeld')
  await page.getByLabel('E-mailadres').fill('ouder@example.test')
  await page.getByLabel('Postcode').fill('9712 VL')
  await page.getByLabel('Huisnummer').fill('1')
  await page.getByLabel('Straat').fill('Teststraat')
  await page.getByLabel('Plaats').fill('Groningen')
  await choose(page, 'Google')
  await choose(page, 'Ik ga akkoord')
  await send(page)

  // The form waits a few seconds for the draft, then goes without its token.
  await expect(page).toHaveURL(THANKS, { timeout: 10_000 })
  expect(api.bodies('/api/aanmelden')[0]).not.toHaveProperty('draftToken')
})

test('a double click sends one aanmelding', async ({ page, api }) => {
  api.on('/api/aanmelden', 'silence')
  await complete(page)
  await page.getByRole('button', { name: 'Aanmelden', exact: true }).dblclick()

  await expect(page.getByRole('button', { name: 'Versturen…' })).toBeDisabled()
  await expect.poll(() => api.sentTo('/api/aanmelden').length).toBe(1)
})

test('a visitor from the reminder gets their answers back', async ({ page, api }) => {
  api.on('/api/aanmelding-concept', {
    json: {
      draft: {
        token: 'concept-2',
        lastStep: 2,
        form: { contactFirstName: 'Testouder', studentPhone: '0600000000', lessonKind: 'weekly' },
      },
    },
  })
  await open(page, '/aanmelden/?verder=1')
  await step(page, 3)
  await expect(page.getByLabel('Telefoonnummer leerling')).toHaveValue('0600000000')
})
