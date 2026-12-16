import { test, expect } from '@playwright/test'

test.describe('Atomic animation playback', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')

    const viewport = page.getByTestId('atom-viewport')

    await expect(viewport).toHaveAttribute(
      'data-renderer',
      /^(ready|unavailable)$/,
    )
  })

  test('plays and pauses electron animation', async ({ page }) => {
    const status = await page
      .getByTestId('atom-viewport')
      .getAttribute('data-renderer')

    test.skip(status !== 'ready', 'WebGL unavailable')

    await page
      .getByRole('button', {
        name: /Play electrons/,
      })
      .click()

    await expect(
      page.getByRole('button', {
        name: /Pause electrons/,
      }),
    ).toHaveAttribute('aria-pressed', 'true')

    await page
      .getByRole('button', {
        name: /Pause electrons/,
      })
      .click()

    await expect(
      page.getByRole('button', {
        name: /Play electrons/,
      }),
    ).toHaveAttribute('aria-pressed', 'false')
  })

  test('changes animation speed', async ({ page }) => {
    const status = await page
      .getByTestId('atom-viewport')
      .getAttribute('data-renderer')

    test.skip(status !== 'ready', 'WebGL unavailable')

    const speed = page.getByLabel('Animation speed', {
      exact: true,
    })

    await speed.selectOption('2')

    await expect(speed).toHaveValue('2')
  })

  test('resets electron playback', async ({ page }) => {
    const status = await page
      .getByTestId('atom-viewport')
      .getAttribute('data-renderer')

    test.skip(status !== 'ready', 'WebGL unavailable')

    await page
      .getByRole('button', {
        name: /Play electrons/,
      })
      .click()

    await page
      .getByRole('button', {
        name: 'Reset animation',
        exact: true,
      })
      .click()

    await expect(
      page.getByRole('button', {
        name: /Play electrons/,
      }),
    ).toBeVisible()
  })

  test('disables electron playback in nucleus mode', async ({ page }) => {
    await page
      .getByRole('button', {
        name: 'Nucleus',
        exact: true,
      })
      .click()

    await expect(
      page.getByRole('button', {
        name: /Play electrons/,
      }),
    ).toBeDisabled()

    await expect(
      page.getByLabel('Animation speed', {
        exact: true,
      }),
    ).toBeDisabled()
  })
})
