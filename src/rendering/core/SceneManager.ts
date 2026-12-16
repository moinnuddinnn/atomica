import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { disposeObject } from './disposeObject'

export class SceneManager {
  readonly scene: THREE.Scene
  readonly camera: THREE.PerspectiveCamera
  readonly renderer: THREE.WebGLRenderer
  readonly controls: OrbitControls

  private readonly container: HTMLElement
  private readonly resizeObserver: ResizeObserver

  private model: THREE.Object3D | null = null
  private modelRadius = 2
  private disposed = false

  constructor(container: HTMLElement) {
    this.container = container

    this.scene = new THREE.Scene()

    this.camera = new THREE.PerspectiveCamera(45, 1, 0.01, 200)

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'low-power',
    })

    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))

    this.renderer.setClearColor(0x000000, 0)

    this.renderer.outputColorSpace = THREE.SRGBColorSpace

    this.renderer.toneMapping = THREE.ACESFilmicToneMapping

    this.renderer.domElement.setAttribute(
      'aria-label',
      'Three-dimensional atomic preview',
    )

    this.renderer.domElement.setAttribute('role', 'img')

    container.appendChild(this.renderer.domElement)

    this.controls = new OrbitControls(this.camera, this.renderer.domElement)

    this.controls.enableDamping = true
    this.controls.dampingFactor = 0.08

    this.controls.enablePan = true
    this.controls.enableZoom = true

    this.controls.autoRotate = false
    this.controls.autoRotateSpeed = 1.2

    this.controls.minDistance = 0.5
    this.controls.maxDistance = 100

    this.setupLighting()

    this.resizeObserver = new ResizeObserver(() => {
      this.resize()
    })

    this.resizeObserver.observe(container)

    this.resize()
    this.resetCamera()

    let previousTime: number | null = null

    this.renderer.setAnimationLoop((time) => {
      if (this.disposed) return

      const delta =
        previousTime === null ? 0 : Math.min((time - previousTime) / 1000, 0.1)

      previousTime = time

      this.controls.update(delta)

      this.renderer.render(this.scene, this.camera)
    })
  }

  private setupLighting(): void {
    const ambient = new THREE.AmbientLight(0xffffff, 1.4)

    const key = new THREE.DirectionalLight(0xcceeff, 3)

    key.position.set(5, 8, 10)

    const rim = new THREE.DirectionalLight(0x6366f1, 2)

    rim.position.set(-6, -3, -5)

    this.scene.add(ambient, key, rim)
  }

  private resize(): void {
    if (this.disposed) return

    const width = Math.max(this.container.clientWidth, 1)

    const height = Math.max(this.container.clientHeight, 1)

    this.camera.aspect = width / height

    this.camera.updateProjectionMatrix()

    this.renderer.setSize(width, height, false)
  }

  setModel(model: THREE.Object3D, radius: number): void {
    if (this.model) {
      disposeObject(this.model)
    }

    this.model = model
    this.modelRadius = radius

    this.scene.add(model)

    this.resetCamera()
  }

  setAutoRotate(enabled: boolean): void {
    this.controls.autoRotate = enabled
  }

  resetCamera(): void {
    const verticalFov = THREE.MathUtils.degToRad(this.camera.fov)

    const horizontalFov =
      2 * Math.atan(Math.tan(verticalFov / 2) * this.camera.aspect)

    const limitingFov = Math.min(verticalFov, horizontalFov)

    const distance = (this.modelRadius * 1.25) / Math.sin(limitingFov / 2)

    const direction = new THREE.Vector3(1, 0.7, 1.4).normalize()

    this.camera.position.copy(direction.multiplyScalar(distance))

    this.controls.target.set(0, 0, 0)

    this.controls.maxDistance = Math.max(distance * 3, 30)

    this.controls.update()
  }

  dispose(): void {
    if (this.disposed) return

    this.disposed = true

    this.renderer.setAnimationLoop(null)

    this.resizeObserver.disconnect()

    this.controls.dispose()

    if (this.model) {
      disposeObject(this.model)
      this.model = null
    }

    this.scene.clear()

    this.renderer.dispose()

    this.renderer.domElement.remove()
  }
}
