import * as THREE from 'three'
import { Environment } from './Environment.js'
import { Floor } from './Floor.js'
import { Vehicle } from './Vehicle.js'
import { InteractiveObjects } from './InteractiveObjects.js'

export class World {
    constructor(game) {
        this.game = game
        this.scene = game.scene

        // Wait for physics to initialize
        const checkPhysics = setInterval(() => {
            if (this.game.physics) {
                clearInterval(checkPhysics)
                this.init()
            }
        }, 100)
    }

    init() {
        this.environment = new Environment(this.game)
        this.floor = new Floor(this.game)
        this.vehicle = new Vehicle(this.game)
        this.interactiveObjects = new InteractiveObjects(this.game)
    }

    update() {
        if (this.vehicle) {
            this.vehicle.update()
        }
        if (this.interactiveObjects) {
            this.interactiveObjects.update()
        }
    }
}
