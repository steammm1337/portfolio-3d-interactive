import * as THREE from 'three'

export class InteractiveObjects {
    constructor(game) {
        this.game = game
        this.scene = game.scene
        this.physics = game.physics

        this.objects = []

        this.createObjects()
    }

    createObjects() {
        // Create boxes
        for (let i = 0; i < 10; i++) {
            const x = (Math.random() - 0.5) * 30
            const z = (Math.random() - 0.5) * 30
            const y = 5 + Math.random() * 5

            this.createBox({ x, y, z })
        }

        // Create spheres
        for (let i = 0; i < 5; i++) {
            const x = (Math.random() - 0.5) * 30
            const z = (Math.random() - 0.5) * 30
            const y = 5 + Math.random() * 5

            this.createSphere({ x, y, z })
        }
    }

    createBox(position) {
        const size = 1 + Math.random() * 1.5

        // Mesh
        const geometry = new THREE.BoxGeometry(size, size, size)
        const material = new THREE.MeshStandardMaterial({
            color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
            roughness: 0.4,
            metalness: 0.3
        })
        const mesh = new THREE.Mesh(geometry, material)
        mesh.position.set(position.x, position.y, position.z)
        mesh.castShadow = true
        mesh.receiveShadow = true
        this.scene.add(mesh)

        // Physics
        const rigidBody = this.physics.createBox(
            position,
            { x: size, y: size, z: size },
            true
        )

        this.objects.push({ mesh, rigidBody })
    }

    createSphere(position) {
        const radius = 0.5 + Math.random() * 0.8

        // Mesh
        const geometry = new THREE.SphereGeometry(radius, 32, 32)
        const material = new THREE.MeshStandardMaterial({
            color: new THREE.Color().setHSL(Math.random(), 0.7, 0.6),
            roughness: 0.3,
            metalness: 0.5
        })
        const mesh = new THREE.Mesh(geometry, material)
        mesh.position.set(position.x, position.y, position.z)
        mesh.castShadow = true
        mesh.receiveShadow = true
        this.scene.add(mesh)

        // Physics
        const rigidBody = this.physics.createSphere(position, radius, true)

        this.objects.push({ mesh, rigidBody })
    }

    update() {
        // Sync physics with meshes
        for (const object of this.objects) {
            const position = object.rigidBody.translation()
            const rotation = object.rigidBody.rotation()

            object.mesh.position.set(position.x, position.y, position.z)
            object.mesh.quaternion.set(rotation.x, rotation.y, rotation.z, rotation.w)
        }
    }
}
