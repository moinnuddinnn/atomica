import { describe, expect, it } from 'vitest'

import { getElementByAtomicNumber } from '../../src/data/elements'

import { createAtomicPreview } from '../../src/rendering/geometry/atomicPreview'

import { disposeObject } from '../../src/rendering/core/disposeObject'

describe('Atomic preview geometry', () => {
  it.each([1, 6, 8, 11, 26, 79, 92, 118])(
    'generates the correct electron count for Z=%i',
    (atomicNumber) => {
      const element = getElementByAtomicNumber(atomicNumber)

      const preview = createAtomicPreview(element, 'bohr')

      let electronCount = 0

      preview.object.traverse((object) => {
        if (object.name === 'electron') {
          electronCount++
        }
      })

      expect(electronCount).toBe(atomicNumber)

      disposeObject(preview.object)
    },
  )

  it.each([1, 6, 11, 26, 92])(
    'generates the correct shell count for Z=%i',
    (atomicNumber) => {
      const element = getElementByAtomicNumber(atomicNumber)

      const preview = createAtomicPreview(element, 'bohr')

      const shells = preview.object.children.filter((object) =>
        object.name.startsWith('shell-'),
      )

      expect(shells.length).toBe(element.electronShells?.length)

      disposeObject(preview.object)
    },
  )

  it('creates a symbolic nucleus without electrons', () => {
    const preview = createAtomicPreview(getElementByAtomicNumber(6), 'nucleus')

    expect(preview.object.children).toHaveLength(1)

    expect(preview.object.children[0].name).toBe('nucleus-placeholder')

    disposeObject(preview.object)
  })

  it('removes disposed geometry from its parent', () => {
    const preview = createAtomicPreview(getElementByAtomicNumber(1), 'bohr')

    disposeObject(preview.object)

    expect(preview.object.children).toHaveLength(0)
    expect(preview.object.parent).toBeNull()
  })
})
