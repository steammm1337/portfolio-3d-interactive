import * as THREE from 'three'

export class Vehicle {
    constructor(game) {
        this.game = game
        this.scene = game.scene
        this.physics = game.physics

        this.speed = 0
        this.maxSpeed = 20
        this.acceleration = 0.5
        this.friction = 0.95

        this.setGeometry()
        this.setMaterial()
        this.setMesh()
        this.setPhysics()
        this.setControls()
    }

    setGeometry() {
        this.geometry = new THREE.BoxGeometry(2, 1, 3)
    }

    setMaterial() {
        this.material = new THREE.MeshStandardMaterial({
            color: 0xff6b6b,
            roughness: 0.3,
            metalness: 0.7
        })
    }

    setMesh() {
        this.mesh = new THREE.Mesh(this.geometry, this.material)
        this.mesh.castShadow = true
        this.mesh.position.set(0, 2, 0)
        this.scene.add(this.mesh)
    }

    setPhysics() {
        this.rigidBody = this.physics.createBox(
            { x: 0, y: 2, z: 0 },
            { x: 2, y: 1, z: 3 },
            true
        )
        this.rigidBody.setLinearDamping(0.5)
        this.rigidBody.setAngularDamping(0.8)
    }

    setControls() {
        this.keys = {
            forward: false,
            backward: false,
            left: false,
            right: false
        }

        window.addEventListener('keydown', (e) => {
            switch(e.key.toLowerCase()) {
                case 'w':
                case 'arrowup':
                    this.keys.forward = true
                    break
                case 's':
                case 'arrowdown':
                    this.keys.backward = true
                    break
                case 'a':
                case 'arrowleft':
                    this.keys.left = true
                    break
                case 'd':
                case 'arrowright':
                    this.keys.right = true
                    break
            }
        })

        window.addEventListener('keyup', (e) => {
            switch(e.key.toLowerCase()) {
                case 'w':
                case 'arrowup':
                    this.keys.forward = false
                    break
                case 's':
                case 'arrowdown':
                    this.keys.backward = false
                    break
                case 'a':
                case 'arrowleft':
                    this.keys.left = false
                    break
                case 'd':
                case 'arrowright':
                    this.keys.right = false
                    break
            }
        })
    }

    update() {
        // Get physics position
        const position = this.rigidBody.translation()
        const rotation = this.rigidBody.rotation()

        // Update mesh
        this.mesh.position.set(position.x, position.y, position.z)
        this.mesh.quaternion.set(rotation.x, rotation.y, rotation.z, rotation.w)

        // Apply controls
        const impulse = { x: 0, y: 0, z: 0 }
        const torque = { x: 0, y: 0, z: 0 }

        if (this.keys.forward) {
            impulse.z = -this.acceleration
        }
        if (this.keys.backward) {
            impulse.z = this.acceleration
        }
        if (this.keys.left) {
            torque.y = 0.1
        }
        if (this.keys.right) {
            torque.y = -0.1
        }

        // Apply forces in local space
        const quaternion = new THREE.Quaternion(rotation.x, rotation.y, rotation.z, rotation.w)
        const impulseVector = new THREE.Vector3(impulse.x, impulse.y, impulse.z)
        impulseVector.applyQuaternion(quaternion)

        this.rigidBody.applyImpulse(impulseVector, true)
        this.rigidBody.applyTorqueImpulse(torque, true)

        // Update camera target
        if (this.game.camera.controls) {
            this.game.camera.controls.setTarget(position.x, position.y, position.z, false)
        }
    }
}
