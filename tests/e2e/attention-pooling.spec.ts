import { expect, test, type Page } from '@playwright/test'

function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push(e.message))
  return errors
}

test('attention-pooling page renders three steps and six figures', async ({ page }) => {
  const errors = collectErrors(page)
  await page.goto('./#/t/attention-pooling')
  await expect(page.locator('#step-3')).toBeAttached()
  expect(await page.locator('.kb-step').count()).toBe(3)
  expect(await page.locator('.kb-diagram').count()).toBe(6)
  expect(await page.locator('.kb-demo').count()).toBe(0)
  for (const id of ['cheatsheet', 'pitfalls', 'flashcards']) expect(await page.locator(`#${id}`).count()).toBe(0)
  expect(await page.locator('.katex-error').count()).toBe(0)
  expect(errors).toEqual([])
})

test('UniVLA links to attention pooling and returns', async ({ page }) => {
  await page.goto('./#/t/univla')
  const ref = page.locator('#step-5').getByRole('button', { name: /attention pooling/ })
  await ref.scrollIntoViewIfNeeded()
  await ref.click()
  await expect(page).toHaveURL(/#\/t\/attention-pooling/)
  await page.getByRole('button', { name: /回到《UniVLA/ }).click()
  await expect(page).toHaveURL(/#\/t\/univla$/)
})
