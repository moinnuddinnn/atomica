import { test, expect } from '@playwright/test'

test.describe('Interactive periodic table', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('renders all 118 elements', async ({ page }) => {
    await expect(page.getByTestId('element-tile')).toHaveCount(118)
  })

  test('selects oxygen and updates the details panel', async ({ page }) => {
    await page
      .getByRole('button', {
        name: 'Oxygen (O), atomic number 8',
        exact: true,
      })
      .click()

    const details = page.getByRole('region', {
      name: 'Element information',
    })

    await expect(
      details.getByRole('heading', {
        name: 'Oxygen',
        exact: true,
      }),
    ).toBeVisible()

    await expect(
      page.getByRole('heading', {
        name: 'Oxygen Simulator',
      }),
    ).toBeVisible()
  })

  test('searches by element symbol', async ({ page }) => {
    await page
      .getByRole('searchbox', {
        name: 'Search elements',
      })
      .fill('Au')

    await expect(page.getByTestId('element-tile')).toHaveCount(1)

    await expect(
      page.getByRole('button', {
        name: 'Gold (Au), atomic number 79',
      }),
    ).toBeVisible()
  })

  test('searches by atomic number', async ({ page }) => {
    await page
      .getByRole('searchbox', {
        name: 'Search elements',
      })
      .fill('26')

    await expect(page.getByTestId('element-tile')).toHaveCount(1)

    await expect(
      page.getByRole('button', {
        name: 'Iron (Fe), atomic number 26',
      }),
    ).toBeVisible()
  })

  test('filters noble gases', async ({ page }) => {
    await page
      .getByLabel('Chemical family', {
        exact: true,
      })
      .selectOption('noble-gas')

    // Oganesson is classified as uncertain in our dataset.
    await expect(page.getByTestId('element-tile')).toHaveCount(6)
  })

  test('changes periodic property mode', async ({ page }) => {
    await page
      .getByLabel('Display mode', {
        exact: true,
      })
      .selectOption('electronegativity')

    await expect(page.getByText('Grey = unavailable')).toBeVisible()
  })

  test('changes simulation mode', async ({ page }) => {
    const button = page.getByRole('button', {
      name: 'Orbitals',
      exact: true,
    })

    await button.click()

    await expect(button).toHaveAttribute('aria-pressed', 'true')
  })

  test('handles an unsuccessful search', async ({ page }) => {
    await page
      .getByRole('searchbox', {
        name: 'Search elements',
      })
      .fill('invalid-element-xyz')

    await expect(page.getByText('No matching elements found.')).toBeVisible()
  })

  test('resets filters', async ({ page }) => {
    await page
      .getByRole('searchbox', {
        name: 'Search elements',
      })
      .fill('Hydrogen')

    await expect(page.getByTestId('element-tile')).toHaveCount(1)

    await page
      .getByRole('button', {
        name: 'Reset',
        exact: true,
      })
      .click()

    await expect(page.getByTestId('element-tile')).toHaveCount(118)
  })
})
