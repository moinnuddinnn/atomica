import { test, expect } from '@playwright/test'

test.describe('Atomic 3D viewport', () => {
  test('initializes the viewport or provides a fallback', async ({ page }) => {
    await page.goto('/')

    const viewport = page.getByTestId('atom-viewport')

    await expect(viewport).toHaveAttribute(
      'data-renderer',
      /^(ready|unavailable)$/,
    )

    const status = await viewport.getAttribute('data-renderer')

    if (status === 'ready') {
      await expect(viewport.locator('canvas')).toBeVisible()

      const rotationButton = page.getByRole('button', {
        name: 'Auto rotate',
        exact: true,
      })

      await rotationButton.click()

      await expect(rotationButton).toHaveAttribute('aria-pressed', 'true')

      await rotationButton.click()
    } else {
      await expect(
        page.getByText('3D rendering is unavailable on this device.'),
      ).toBeVisible()
    }
  })

  test('updates the preview when selecting carbon', async ({ page }) => {
    await page.goto('/')

    await page
      .getByRole('button', {
        name: 'Carbon (C), atomic number 6',
        exact: true,
      })
      .click()

    await expect(page.getByTestId('preview-caption')).toContainText('Carbon')
  })

  test('switches to nucleus mode', async ({ page }) => {
    await page.goto('/')

    await page
      .getByRole('button', {
        name: 'Nucleus',
        exact: true,
      })
      .click()

    await expect(page.getByTestId('preview-caption')).toContainText(
      'Symbolic nucleus preview',
    )
  })

  test('handles unavailable WebGL gracefully', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
        configurable: true,
        value: () => null,
      })
    })

    await page.goto('/')

    await expect(page.getByTestId('atom-viewport')).toHaveAttribute(
      'data-renderer',
      'unavailable',
    )

    await expect(page.getByTestId('element-tile')).toHaveCount(118)

    await expect(
      page.getByRole('button', {
        name: 'Reset camera',
      }),
    ).toBeDisabled()
  })
})
