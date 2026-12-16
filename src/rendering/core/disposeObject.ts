import * as THREE from 'three'

export function disposeObject(object: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>()
  const materials = new Set<THREE.Material>()

  object.traverse((child) => {
    if (
      child instanceof THREE.Mesh ||
      child instanceof THREE.Line ||
      child instanceof THREE.Points
    ) {
      geometries.add(child.geometry)

      const entries = Array.isArray(child.material)
        ? child.material
        : [child.material]

      entries.forEach((material) => materials.add(material))
    }
  })

  geometries.forEach((geometry) => geometry.dispose())
  materials.forEach((material) => material.dispose())

  object.removeFromParent()
  object.clear()
}
