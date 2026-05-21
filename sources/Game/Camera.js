import * as THREE from 'three'
import CameraControls from 'camera-controls'

export class Camera {
    constructor(game) {
        this.game = game
        this.sizes = game.sizes
        this.scene = game.scene
        this.canvas = game.canvas

        this.setInstance()
        this.setControls()
    }

    setInstance() {
        this.instance = new THREE.PerspectiveCamera(
            35,
            this.sizes.width / this.sizes.height,
            0.1,
            1000
        )
        this.instance.position.set(20, 10, 20)
        this.scene.add(this.instance)
    }

    setControls() {
        this.controls = new CameraControls(this.instance, this.canvas)
        this.controls.dollySpeed = 0.5
        this.controls.minDistance = 5
        this.controls.maxDistance = 100
        this.controls.maxPolarAngle = Math.PI / 2 - 0.1
    }

    resize() {
        this.instance.aspect = this.sizes.width / this.sizes.height
        this.instance.updateProjectionMatrix()
    }

    update() {
        const delta = this.game.time.delta / 1000
        this.controls.update(delta)
    }
}
