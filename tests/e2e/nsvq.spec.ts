import { expect, test, type Page } from '@playwright/test'

function collectErrors(page: Page) {
  const errors: string[] = []
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
  page.on('pageerror', (e) => errors.push(e.message))
  return errors
}

test('nsvq page renders steps and figures, no demos or review sections', async ({ page }) => {
  const errors = collectErrors(page)
  await page.goto('./#/t/nsvq')
  await expect(page.locator('#step-4')).toBeAttached()
  expect(await page.locator('.kb-step').count()).toBe(4)
  expect(await page.locator('.kb-diagram').count()).toBe(6)
  expect(await page.locator('.kb-demo').count()).toBe(0)
  for (const id of ['cheatsheet', 'pitfalls', 'flashcards']) expect(await page.locator(`#${id}`).count()).toBe(0)
  expect(await page.locator('.katex-error').count()).toBe(0)
  expect(errors).toEqual([])
})

test('LAPA aside links to NSVQ step 3 and returns', async ({ page }) => {
  await page.goto('./#/t/lapa')
  const ref = page.getByRole('button', { name: /NSVQ 第 3 步/ })
  await ref.scrollIntoViewIfNeeded()
  await ref.click()
  await expect(page).toHaveURL(/#\/t\/nsvq/)
  await expect(page.locator('#step-3')).toBeInViewport()
  await page.getByRole('button', { name: /回到《LAPA/ }).click()
  await expect(page).toHaveURL(/#\/t\/lapa$/)
})
