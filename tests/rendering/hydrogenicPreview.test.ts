import { describe, expect, it } from 'vitest'

import { createHydrogenicPreview } from '../../src/rendering/geometry/hydrogenicPreview'

import { disposeObject } from '../../src/rendering/core/disposeObject'

describe('Hydrogenic atomic geometry', () => {
  it.each([1, 2, 3, 6, 10])('renders exactly one electron for Z=%i', (z) => {
    const preview = createHydrogenicPreview(z, 1)

    try {
      let electrons = 0

      preview.object.traverse((object) => {
        if (object.name === 'electron') {
          electrons++
        }
      })

      expect(electrons).toBe(1)

      expect(preview.object.userData.charge).toBe(z - 1)
    } finally {
      disposeObject(preview.object)
    }
  })

  it.each([1, 2, 3, 4])('places the electron in energy level %i', (n) => {
    const preview = createHydrogenicPreview(1, n)

    try {
      expect(
        preview.object.getObjectByName(`electron-orbit-${n}`),
      ).toBeDefined()

      expect(preview.object.userData.principalQuantumNumber).toBe(n)
    } finally {
      disposeObject(preview.object)
    }
  })

  it('preserves mathematical radius ratios', () => {
    const ground = createHydrogenicPreview(1, 1)
    const excited = createHydrogenicPreview(1, 3)

    try {
      expect(
        excited.object.userData.displayRadius /
          ground.object.userData.displayRadius,
      ).toBeCloseTo(9, 10)
    } finally {
      disposeObject(ground.object)
      disposeObject(excited.object)
    }
  })
})
