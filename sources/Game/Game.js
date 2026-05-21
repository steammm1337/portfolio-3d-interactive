import * as THREE from 'three'
import RAPIER from '@dimforge/rapier3d'
import CameraControls from 'camera-controls'
import { Time } from './Utils/Time.js'
import { Sizes } from './Utils/Sizes.js'
import { Camera } from './Camera.js'
import { Renderer } from './Renderer.js'
import { World } from './World/World.js'
import { Physics } from './Physics.js'

CameraControls.install({ THREE })

export class Game {
    constructor(canvas) {
        // Setup
        this.canvas = canvas

        // Utils
        this.sizes = new Sizes()
        this.time = new Time()

        // Three.js basics
        this.scene = new THREE.Scene()
        this.scene.background = new THREE.Color(0x87ceeb)
        this.scene.fog = new THREE.Fog(0x87ceeb, 50, 200)

        // Camera
        this.camera = new Camera(this)

        // Renderer
        this.renderer = new Renderer(this)

        // Physics
        this.initPhysics()

        // World
        this.world = new World(this)

        // Resize event
        this.sizes.on('resize', () => {
            this.resize()
        })

        // Time tick event
        this.time.on('tick', () => {
            this.update()
        })
    }

    async initPhysics() {
        await RAPIER.init()
        this.physics = new Physics(this, RAPIER)
    }

    resize() {
        this.camera.resize()
        this.renderer.resize()
    }

    update() {
        if (this.physics) {
            this.physics.update()
        }

        if (this.world) {
            this.world.update()
        }

        this.camera.update()
        this.renderer.update()
    }

    destroy() {
        this.sizes.off('resize')
        this.time.off('tick')

        // Traverse scene
        this.scene.traverse((child) => {
            if (child instanceof THREE.Mesh) {
                child.geometry.dispose()

                for (const key in child.material) {
                    const value = child.material[key]
                    if (value && typeof value.dispose === 'function') {
                        value.dispose()
                    }
                }
            }
        })

        this.renderer.instance.dispose()
    }
}
