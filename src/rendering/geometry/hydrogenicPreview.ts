import * as THREE from 'three'

import { getBohrLevel } from '../../engine/atomic/bohrExperiment'

import {
  createNucleusMaterial,
  createElectronMaterial,
  createShellMaterial,
} from '../materials/atomicMaterials'

export function createHydrogenicPreview(atomicNumber: number, n: number) {
  const level = getBohrLevel(atomicNumber, n)
  const ground = getBohrLevel(atomicNumber, 1)

  // Display units are normalized to the ground-state
  // Bohr radius of the selected hydrogenic species.
  const radius = 0.35 * (level.radiusMeters / ground.radiusMeters)

  const atom = new THREE.Group()

  atom.name = 'hydrogenic-atom'

  atom.userData = {
    atomicNumber,
    principalQuantumNumber: n,
    electronCount: 1,
    charge: level.charge,
    physicalRadiusMeters: level.radiusMeters,
    displayRadius: radius,
  }

  const nucleus = new THREE.Mesh(
    new THREE.SphereGeometry(Math.max(0.035, radius * 0.045), 32, 24),
    createNucleusMaterial(),
  )

  nucleus.name = 'nucleus-placeholder'

  atom.add(nucleus)

  const shell = new THREE.Group()

  shell.name = `shell-${n}`

  const points: THREE.Vector3[] = []

  for (let i = 0; i < 160; i++) {
    const angle = (i / 160) * Math.PI * 2

    points.push(
      new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius),
    )
  }

  const ring = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(points),
    createShellMaterial(),
  )

  shell.add(ring)

  const orbit = new THREE.Group()

  orbit.name = `electron-orbit-${n}`

  const electron = new THREE.Mesh(
    new THREE.SphereGeometry(Math.max(0.025, radius * 0.035), 24, 16),
    createElectronMaterial(),
  )

  electron.name = 'electron'

  electron.position.set(radius, 0, 0)

  orbit.add(electron)
  shell.add(orbit)

  shell.rotation.x = 0.3

  atom.add(shell)

  return {
    object: atom,
    radius: radius * 1.15,
  }
}
