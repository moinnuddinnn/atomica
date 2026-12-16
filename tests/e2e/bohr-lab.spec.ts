import { test, expect } from '@playwright/test'

test.describe('Mathematical Bohr laboratory', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')

    await page
      .getByRole('button', {
        name: 'Hydrogenic model',
        exact: true,
      })
      .click()
  })

  test('displays hydrogen ground state energy', async ({ page }) => {
    await expect(page.getByTestId('bohr-energy')).toHaveText('-13.6057 eV')
  })

  test('displays the calculated Bohr radius', async ({ page }) => {
    await expect(page.getByTestId('bohr-radius')).toHaveText('0.05292 nm')
  })

  test('applies photon absorption', async ({ page }) => {
    await expect(page.getByTestId('photon-kind')).toHaveText(
      'Photon absorption',
    )

    await page
      .getByRole('button', {
        name: 'Apply photon transition',
        exact: true,
      })
      .click()

    await expect(page.getByLabel('Current energy level')).toHaveValue('2')

    await expect(page.getByTestId('bohr-energy')).toHaveText('-3.4014 eV')
  })

  test('calculates Balmer-alpha emission', async ({ page }) => {
    await page.getByLabel('Current energy level').selectOption('3')

    await page.getByLabel('Target energy level').selectOption('2')

    await expect(page.getByTestId('photon-kind')).toHaveText('Photon emission')

    await expect(page.getByTestId('photon-wavelength')).toHaveText('656.11 nm')
  })

  test('supports a helium cation', async ({ page }) => {
    await page
      .getByRole('button', {
        name: 'Helium (He), atomic number 2',
        exact: true,
      })
      .click()

    await expect(page.getByTestId('bohr-energy')).toHaveText('-54.4228 eV')
  })

  test('disables unsupported hydrogenic systems', async ({ page }) => {
    await page
      .getByRole('button', {
        name: 'Iron (Fe), atomic number 26',
        exact: true,
      })
      .click()

    await expect(
      page.getByRole('button', {
        name: 'Hydrogenic model',
        exact: true,
      }),
    ).toBeDisabled()

    await expect(page.getByTestId('preview-caption')).toContainText(
      'Illustrative shell model',
    )
  })

  test('disables identical-level transitions', async ({ page }) => {
    await page.getByLabel('Target energy level').selectOption('1')

    await expect(
      page.getByRole('button', {
        name: 'Apply photon transition',
        exact: true,
      }),
    ).toBeDisabled()
  })
})
