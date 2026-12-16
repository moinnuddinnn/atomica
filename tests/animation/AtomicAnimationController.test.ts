import { describe, expect, it } from 'vitest'

import { getElementByAtomicNumber } from '../../src/data/elements'

import { createAtomicPreview } from '../../src/rendering/geometry/atomicPreview'

import { AtomicAnimationController } from '../../src/animation/core/AtomicAnimationController'

import { disposeObject } from '../../src/rendering/core/disposeObject'

function createFixture(atomicNumber: number) {
  const element = getElementByAtomicNumber(atomicNumber)

  const preview = createAtomicPreview(element, 'bohr')

  const controller = new AtomicAnimationController(preview.object)

  return {
    element,
    preview,
    controller,
    dispose() {
      controller.dispose()
      disposeObject(preview.object)
    },
  }
}

describe('Atomic animation controller', () => {
  it.each([1, 6, 11, 26, 79, 92, 118])(
    'creates one animation per shell for Z=%i',
    (atomicNumber) => {
      const fixture = createFixture(atomicNumber)

      try {
        expect(fixture.controller.orbitCount).toBe(
          fixture.element.electronShells?.length,
        )
      } finally {
        fixture.dispose()
      }
    },
  )

  it('creates no electron animations in nucleus mode', () => {
    const preview = createAtomicPreview(getElementByAtomicNumber(6), 'nucleus')

    const controller = new AtomicAnimationController(preview.object)

    try {
      expect(controller.orbitCount).toBe(0)
    } finally {
      controller.dispose()
      disposeObject(preview.object)
    }
  })

  it('advances hydrogen by a quarter revolution', () => {
    const fixture = createFixture(1)

    try {
      fixture.controller.seek(600)

      const orbit = fixture.preview.object.getObjectByName('electron-orbit-1')

      expect(orbit?.rotation.y).toBeCloseTo(Math.PI / 2, 3)
    } finally {
      fixture.dispose()
    }
  })

  it('resets electron rotation', () => {
    const fixture = createFixture(6)

    try {
      fixture.controller.seek(1000)
      fixture.controller.reset()

      fixture.preview.object.traverse((object) => {
        if (object.name.startsWith('electron-orbit-')) {
          expect(object.rotation.y).toBe(0)
        }
      })
    } finally {
      fixture.dispose()
    }
  })

  it.each([0.25, 0.5, 1, 2, 4])('accepts playback speed %s', (speed) => {
    const fixture = createFixture(1)

    try {
      expect(() => fixture.controller.setSpeed(speed)).not.toThrow()
    } finally {
      fixture.dispose()
    }
  })

  it.each([0, -1, 5, NaN, Infinity])(
    'rejects invalid playback speed %s',
    (speed) => {
      const fixture = createFixture(1)

      try {
        expect(() => fixture.controller.setSpeed(speed)).toThrow(RangeError)
      } finally {
        fixture.dispose()
      }
    },
  )

  it('disposes animations safely', () => {
    const fixture = createFixture(6)

    try {
      fixture.controller.dispose()

      expect(fixture.controller.orbitCount).toBe(0)

      expect(() => fixture.controller.dispose()).not.toThrow()
    } finally {
      fixture.dispose()
    }
  })
})
