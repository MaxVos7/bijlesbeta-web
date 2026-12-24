import type { Page } from '@playwright/test'
import { expect, open, test } from '../support/browser-test'

const block = (page: Page) => page.locator('form', { has: page.getByRole('button', { name: 'Proefles claimen' }) }).last()
const claim = (page: Page) => block(page).getByRole('button', { name: 'Proefles claimen' }).click()

async function fill(page: Page, name = 'Testouder', phone = '06-00000000', email = 'ouder@example.test') {
  await block(page).getByLabel('Naam').fill(name)
  await block(page).getByLabel('Telefoonnummer').fill(phone)
  await block(page).getByLabel('E-mailadres').fill(email)
}

/** The wizard, opened on its second step because the block was the first. */
async function expectWizard(page: Page) {
  await expect(page).toHaveURL(/\/aanmelden\/$/)
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2')
}

// The homepage, the prices, a landing page (whose hero has the form as well).
for (const path of ['/', '/tarieven/', '/bijles-wiskunde-groningen/']) {
  test(`the block on ${path} hands the visitor to the aanmelding`, async ({ page, api }) => {
    api.on('/api/lead', { json: { ok: true, delivered: true, token: 'concept-1' } })
    await open(page, path)
    await fill(page)
    await claim(page)

    await expectWizard(page)
    // Never in the address: it would end up in every statistic.
    expect(page.url()).not.toContain('0600000000')

    await page.getByRole('button', { name: 'Vorige' }).click()
    await expect(page.getByLabel('Telefoonnummer')).toHaveValue('0600000000')
    await expect(page.getByLabel('E-mailadres')).toHaveValue('ouder@example.test')

    expect(api.bodies('/api/lead')).toEqual([
      expect.objectContaining({ name: 'Testouder', phone: '06-00000000', email: 'ouder@example.test' }),
    ])
  })
}

test('a campaign page keeps its own words in the aanmelding', async ({ page, api }) => {
  api.on('/api/lead', { json: { ok: true, delivered: true, token: 'concept-1' } })
  await open(page, '/actie-utrecht/')
  await fill(page)
  await claim(page)

  await expect(page).toHaveURL(/\/aanmelden\/actie\/\?actie=utrecht$/)
  await expect(page.getByRole('heading', { name: 'Bijna klaar!' })).toBeVisible()
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2')
})

test('blank and mistyped answers are held back with a message', async ({ page, api }) => {
  api.on('/api/lead', { json: { ok: true, delivered: true, token: null } })
  await open(page, '/tarieven/')
  const alert = block(page).getByRole('alert')

  await claim(page)
  await expect(alert).toHaveText('Vul je naam en telefoonnummer in.')

  await fill(page, 'Testouder', '12345')
  await claim(page)
  await expect(alert).toContainText('Vul een geldig telefoonnummer in')

  await fill(page, 'Testouder', '0600000000', 'ouder@example')
  await claim(page)
  await expect(alert).toHaveText('Vul een geldig e-mailadres in.')
  expect(api.requests).toHaveLength(0)

  // The e-mail address may be left out.
  await fill(page, 'Testouder', '0600000000', '')
  await claim(page)
  await expectWizard(page)
})

for (const answer of ['silence', 'unreachable'] as const) {
  test(`the visitor moves on when the lead meets ${answer}`, async ({ page, api }) => {
    api.on('/api/lead', answer)
    await open(page, '/tarieven/')
    await fill(page)
    await claim(page)
    await expectWizard(page)
  })
}
