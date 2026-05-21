export class Physics {
    constructor(game, RAPIER) {
        this.game = game
        this.RAPIER = RAPIER

        // Create physics world
        this.world = new RAPIER.World({ x: 0.0, y: -9.81, z: 0.0 })

        // Store rigid bodies and colliders
        this.bodies = []
    }

    createBox(position, size, isDynamic = true) {
        const rigidBodyDesc = isDynamic
            ? this.RAPIER.RigidBodyDesc.dynamic()
            : this.RAPIER.RigidBodyDesc.fixed()

        rigidBodyDesc.setTranslation(position.x, position.y, position.z)
        const rigidBody = this.world.createRigidBody(rigidBodyDesc)

        const colliderDesc = this.RAPIER.ColliderDesc.cuboid(
            size.x / 2,
            size.y / 2,
            size.z / 2
        )
        this.world.createCollider(colliderDesc, rigidBody)

        this.bodies.push(rigidBody)
        return rigidBody
    }

    createSphere(position, radius, isDynamic = true) {
        const rigidBodyDesc = isDynamic
            ? this.RAPIER.RigidBodyDesc.dynamic()
            : this.RAPIER.RigidBodyDesc.fixed()

        rigidBodyDesc.setTranslation(position.x, position.y, position.z)
        const rigidBody = this.world.createRigidBody(rigidBodyDesc)

        const colliderDesc = this.RAPIER.ColliderDesc.ball(radius)
        this.world.createCollider(colliderDesc, rigidBody)

        this.bodies.push(rigidBody)
        return rigidBody
    }

    update() {
        this.world.step()
    }
}
