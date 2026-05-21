import * as THREE from 'three'

export class Environment {
    constructor(game) {
        this.game = game
        this.scene = game.scene

        this.setLights()
    }

    setLights() {
        // Ambient light
        this.ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
        this.scene.add(this.ambientLight)

        // Directional light (sun)
        this.sunLight = new THREE.DirectionalLight(0xffffff, 1.5)
        this.sunLight.position.set(50, 50, 50)
        this.sunLight.castShadow = true
        this.sunLight.shadow.camera.far = 200
        this.sunLight.shadow.camera.left = -50
        this.sunLight.shadow.camera.right = 50
        this.sunLight.shadow.camera.top = 50
        this.sunLight.shadow.camera.bottom = -50
        this.sunLight.shadow.mapSize.set(2048, 2048)
        this.scene.add(this.sunLight)

        // Hemisphere light
        this.hemisphereLight = new THREE.HemisphereLight(0x87ceeb, 0x5a8f7b, 0.5)
        this.scene.add(this.hemisphereLight)
    }
}
