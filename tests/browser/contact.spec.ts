import type { Page } from '@playwright/test'
import { expect, open, test } from '../support/browser-test'

const send = (page: Page) => page.getByRole('button', { name: 'Verzenden' }).click()

async function fill(page: Page) {
  await page.getByLabel('Voornaam').fill('Testouder')
  await page.getByLabel('Achternaam').fill('Voorbeeld')
  await page.getByLabel('E-mailadres').fill('ouder@example.test')
  await page.getByLabel('Bericht').fill('Dit is een testbericht.')
  await page.getByLabel('Ik ga akkoord').check()
}

// The same form, on the page it belongs to and under the examentraining.
for (const [path, subject] of [['/contact/', 'Algemene vraag'], ['/examentraining/', 'Examentraining']] as const) {
  test(`a message from ${path} is sent`, async ({ page, api }) => {
    api.on('/api/contact', { json: { ok: true } })
    await open(page, path)
    await fill(page)
    await send(page)

    await expect(page.getByRole('heading', { name: 'Bedankt voor je bericht' })).toBeVisible()
    expect(api.bodies('/api/contact')).toEqual([{
      name: 'Testouder Voorbeeld',
      email: 'ouder@example.test',
      phone: '',
      message: 'Dit is een testbericht.',
      subject,
      website: '',
    }])
  })
}

test('blank and mistyped answers are held back with a message', async ({ page, api }) => {
  await open(page, '/contact/')
  await send(page)

  for (const message of [
    'Vul je voornaam in.',
    'Vul je achternaam in.',
    'Ga akkoord met het privacybeleid om te versturen.',
  ]) await expect(page.getByText(message)).toBeVisible()

  await fill(page)
  await page.getByLabel('E-mailadres').fill('ouder@example')
  await page.getByLabel('Bericht').fill('kort')
  await send(page)
  await expect(page.getByText('Vul een geldig e-mailadres in.')).toBeVisible()
  await expect(page.getByText('Vertel ons iets meer (minimaal 10 tekens).')).toBeVisible()
  expect(api.requests).toHaveLength(0)
})

test('a message that reached nobody is kept, and can be sent again', async ({ page, api }) => {
  const message = 'We konden je bericht niet versturen. Bel of mail ons even.'
  api.on('/api/contact', { json: { ok: false, message } })
  await open(page, '/contact/')
  await fill(page)
  await send(page)
  await expect(page.getByRole('alert')).toHaveText(message)

  api.on('/api/contact', 'unreachable')
  await send(page)
  await expect(page.getByRole('alert')).toContainText('Er ging iets mis bij het versturen')
  await expect(page.getByLabel('Bericht')).toHaveValue('Dit is een testbericht.')

  api.on('/api/contact', { json: { ok: true } })
  await send(page)
  await expect(page.getByRole('heading', { name: 'Bedankt voor je bericht' })).toBeVisible()
})
