import * as THREE from 'three'

import type { PeriodicElement } from '../../types/periodicTable'

import {
  createNucleusMaterial,
  createElectronMaterial,
  createShellMaterial,
} from '../materials/atomicMaterials'

export type PreviewMode = 'bohr' | 'nucleus'

export function createAtomicPreview(
  element: PeriodicElement,
  mode: PreviewMode,
) {
  const atom = new THREE.Group()

  atom.name = `${element.symbol}-preview`

  const nucleus = new THREE.Mesh(
    new THREE.SphereGeometry(mode === 'nucleus' ? 0.8 : 0.35, 32, 24),
    createNucleusMaterial(),
  )

  nucleus.name = 'nucleus-placeholder'

  atom.add(nucleus)

  if (mode === 'nucleus') {
    return {
      object: atom,
      radius: 1.1,
    }
  }

  const shells = element.electronShells ?? []

  if (shells.length === 0) {
    return {
      object: atom,
      radius: 1.1,
    }
  }

  const electronGeometry = new THREE.SphereGeometry(0.085, 16, 12)

  const electronMaterial = createElectronMaterial()
  const shellMaterial = createShellMaterial()

  shells.forEach((electronCount, index) => {
    const shell = new THREE.Group()

    shell.name = `shell-${index + 1}`

    const radius = 1.25 + index * 0.8

    const points: THREE.Vector3[] = []

    for (let i = 0; i < 128; i++) {
      const angle = (i / 128) * Math.PI * 2

      points.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          0,
          Math.sin(angle) * radius,
        ),
      )
    }

    const ringGeometry = new THREE.BufferGeometry().setFromPoints(points)

    const ring = new THREE.LineLoop(ringGeometry, shellMaterial)

    shell.add(ring)

    const orbit = new THREE.Group()
    orbit.name = `electron-orbit-${index + 1}`
    shell.add(orbit)

    for (let i = 0; i < electronCount; i++) {
      const angle = (i / electronCount) * Math.PI * 2 + index * 0.4

      const electron = new THREE.Mesh(electronGeometry, electronMaterial)

      electron.name = 'electron'

      electron.position.set(
        Math.cos(angle) * radius,
        0,
        Math.sin(angle) * radius,
      )

      orbit.add(electron)
    }

    shell.rotation.x = index * 0.38 + 0.3
    shell.rotation.z = index * 0.2

    atom.add(shell)
  })

  return {
    object: atom,
    radius: 1.25 + (shells.length - 1) * 0.8 + 0.15,
  }
}
