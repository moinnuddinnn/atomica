import * as THREE from 'three'

export function createNucleusMaterial() {
  return new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0x9a3412,
    emissiveIntensity: 0.7,
    roughness: 0.35,
    metalness: 0.2,
  })
}

export function createElectronMaterial() {
  return new THREE.MeshStandardMaterial({
    color: 0x67e8f9,
    emissive: 0x22d3ee,
    emissiveIntensity: 1.8,
    roughness: 0.25,
    metalness: 0.1,
  })
}

export function createShellMaterial() {
  return new THREE.LineBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.45,
  })
}
