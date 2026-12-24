import type { Page } from '@playwright/test'
import { cv } from '../support/answers'
import { expect, open, test } from '../support/browser-test'

const THANKS = /\/docent-worden\/bedankt\/$/

test.beforeEach(({ api }) => {
  api.on('/api/kennismaking', { json: { slots: [] } })
  api.on('/api/solliciteren', { json: { ok: true } })
})

const form = (page: Page) => page.locator('#aanmelden form')
const next = (page: Page) => form(page).getByRole('button', { name: 'Volgende' }).click()
const send = (page: Page) => form(page).getByRole('button', { name: 'Verzenden' }).click()

async function overJou(page: Page) {
  await form(page).getByLabel('Voornaam').fill('Teststudent')
  await form(page).getByLabel('Achternaam').fill('Voorbeeld')
  await form(page).getByLabel('Telefoon').fill('0600000000')
  await form(page).getByLabel('E-mailadres').fill('student@example.test')
  await form(page).getByLabel('Wiskunde B/D').check()
  await form(page).getByLabel('Mijn studie').fill('Technische wiskunde')
  await form(page).getByLabel('Postcode').fill('9712VL')
  await form(page).getByLabel('Huisnummer').fill('1')
  await form(page).getByLabel('Ik ga akkoord').check()
  await next(page)
  await expect(page.getByRole('heading', { name: 'Motivatie en CV' })).toBeVisible()
}

async function complete(page: Page) {
  await open(page, '/docent-worden/')
  await overJou(page)
  await form(page).getByLabel('Mijn motivatie').fill('Ik leg graag dingen uit.')
  await form(page).locator('input[type=file]').setInputFiles(cv)
  await expect(page.getByText(cv.name)).toBeVisible()
}

test('a student applies with a CV and a kennismaking', async ({ page, api }) => {
  api.on('/api/kennismaking', {
    json: {
      slots: [
        { id: 7, name: 'Kennismaking', startAt: '2030-01-16T13:00:00+01:00', endAt: '2030-01-16T14:00:00+01:00', location: '', full: false },
        { id: 8, name: 'Kennismaking', startAt: '2030-01-16T14:00:00+01:00', endAt: '2030-01-16T15:00:00+01:00', location: '', full: true },
      ],
    },
  })
  api.on('/api/solliciteren', {
    json: { ok: true, intake: { booked: true, label: 'woensdag 16 januari, 13:00 – 14:00', location: '' } },
  })
  await complete(page)
  await expect(form(page).getByRole('radio', { name: /14:00 – 15:00/ })).toBeDisabled()
  await form(page).getByRole('radio', { name: /13:00 – 14:00/ }).check()
  await send(page)

  await expect(page).toHaveURL(THANKS)
  await expect(page.getByText('Je kennismaking staat gepland op')).toBeVisible()

  const body = api.sentTo('/api/solliciteren')[0]!.request.postDataBuffer()!.toString('latin1')
  for (const part of ['Teststudent', 'Wiskunde B/D', `filename="${cv.name}"`, 'name="intakeEventId"\r\n\r\n7\r\n']) {
    expect(body).toContain(part)
  }
})

test('blank and mistyped answers are held back with a message', async ({ page, api }) => {
  await open(page, '/docent-worden/')
  await next(page)
  for (const message of ['Vul je voornaam in.', 'Vul je telefoonnummer in.', 'Kies minimaal één vak.', 'Vul je postcode in.']) {
    await expect(page.getByText(message)).toBeVisible()
  }

  await overJou(page)
  await send(page)
  await expect(page.getByText('Voeg je CV toe om je aan te melden.')).toBeVisible()

  await form(page).locator('input[type=file]')
    .setInputFiles({ name: 'foto.png', mimeType: 'image/png', buffer: Buffer.from('png') })
  await expect(page.getByText('Gebruik een pdf- of Word-bestand voor je CV.')).toBeVisible()
  expect(api.sentTo('/api/solliciteren')).toHaveLength(0)
})

test('an application that reached nobody keeps everything, CV included', async ({ page, api }) => {
  const message = 'We konden je aanmelding niet versturen. Mail je CV en motivatie naar ons.'
  api.on('/api/solliciteren', { json: { ok: false, message } })
  await complete(page)
  await send(page)
  await expect(form(page).getByRole('alert')).toHaveText(message)

  api.on('/api/solliciteren', 'unreachable')
  await send(page)
  await expect(form(page).getByRole('alert')).toContainText('Er ging iets mis bij het versturen')
  await expect(page.getByText(cv.name)).toBeVisible()

  api.on('/api/solliciteren', { json: { ok: true } })
  await send(page)
  await expect(page).toHaveURL(THANKS)
})

test('applying does not depend on the kennismaking times', async ({ page, api }) => {
  api.on('/api/kennismaking', 'silence')
  await complete(page)
  await send(page)
  await expect(page).toHaveURL(THANKS)
})

test('a CV dropped on the drop zone is attached', async ({ page }) => {
  await open(page, '/docent-worden/')
  await overJou(page)

  const dropped = await page.evaluateHandle(({ name, type }) => {
    const transfer = new DataTransfer()
    transfer.items.add(new File(['%PDF-1.4'], name, { type }))
    return transfer
  }, { name: cv.name, type: cv.mimeType })

  const zone = page.getByText('Sleep bestanden hierheen of')
  // A browser only drops where the page says it may, and otherwise opens the
  // file itself — which throws away everything typed so far.
  const allowed = await zone.evaluate((element, transfer) =>
    !element.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: transfer })), dropped)
  expect(allowed).toBe(true)

  await zone.dispatchEvent('drop', { dataTransfer: dropped })
  await expect(page.getByText(cv.name)).toBeVisible()
  await send(page)
  // The motivation is the only thing still missing.
  await expect(page.getByText('Voeg je CV toe')).toBeHidden()
})
