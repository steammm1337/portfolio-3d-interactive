import * as THREE from 'three'
import { Game } from './Game/Game.js'

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Game instance
const game = new Game(canvas)

// Animation loop
const tick = () => {
    game.update()
    window.requestAnimationFrame(tick)
}

tick()
