import { test, expect } from '@playwright/test'

test.describe('ATOMICA initialization', () => {
  test('displays the application heading', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByRole('heading', {
        name: 'ATOMICA',
        exact: true,
      }),
    ).toBeVisible()
  })

  test('displays the laboratory description', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByText('Interactive Atomic & Quantum Laboratory'),
    ).toBeVisible()
  })

  test('displays the initialization status', async ({ page }) => {
    await page.goto('/')

    await expect(
      page.getByText('System initialized'),
    ).toBeVisible()
  })

  test('loads without uncaught JavaScript errors', async ({ page }) => {
    const errors: string[] = []

    page.on('pageerror', (error) => {
      errors.push(error.message)
    })

    await page.goto('/')

    await expect(
      page.getByRole('heading', {
        name: 'ATOMICA',
        exact: true,
      }),
    ).toBeVisible()

    expect(errors).toEqual([])
  })
})
