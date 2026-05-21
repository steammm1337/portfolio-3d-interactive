import * as THREE from 'three'

export class Floor {
    constructor(game) {
        this.game = game
        this.scene = game.scene
        this.physics = game.physics

        this.setGeometry()
        this.setMaterial()
        this.setMesh()
        this.setPhysics()
    }

    setGeometry() {
        this.geometry = new THREE.PlaneGeometry(200, 200)
    }

    setMaterial() {
        this.material = new THREE.MeshStandardMaterial({
            color: 0x5a8f7b,
            roughness: 0.8,
            metalness: 0.2
        })
    }

    setMesh() {
        this.mesh = new THREE.Mesh(this.geometry, this.material)
        this.mesh.rotation.x = -Math.PI * 0.5
        this.mesh.receiveShadow = true
        this.scene.add(this.mesh)
    }

    setPhysics() {
        // Create static ground collider
        const groundColliderDesc = this.physics.RAPIER.ColliderDesc.cuboid(100, 0.1, 100)
        this.physics.world.createCollider(groundColliderDesc)
    }
}
