# 3D Interactive Portfolio

Interactive 3D portfolio inspired by Bruno Simon's work. Built with Three.js, Rapier3D physics, and Vite.

![Portfolio Preview](https://via.placeholder.com/800x400/87ceeb/ffffff?text=3D+Interactive+Portfolio)

## Features

- 🎮 **Interactive 3D World** - Drive a vehicle through a 3D environment
- ⚡ **Real Physics** - Rapier3D physics engine for realistic interactions
- 🎨 **Beautiful Graphics** - Three.js rendering with shadows and lighting
- 🎯 **Interactive Objects** - Boxes and spheres you can interact with
- 🎥 **Smooth Camera** - Camera controls that follow your vehicle
- ⌨️ **Keyboard Controls** - WASD or Arrow keys to drive

## Controls

- **W / ↑** - Move forward
- **S / ↓** - Move backward
- **A / ←** - Turn left
- **D / →** - Turn right
- **Mouse** - Rotate camera view
- **Scroll** - Zoom in/out

## Tech Stack

- **Three.js** - 3D graphics library
- **Rapier3D** - Physics engine
- **Camera Controls** - Smooth camera movement
- **GSAP** - Animation library
- **Vite** - Build tool

## Setup

```bash
# Install dependencies
npm install --legacy-peer-deps

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
portfolio-3d/
├── sources/
│   ├── Game/
│   │   ├── World/
│   │   │   ├── World.js
│   │   │   ├── Floor.js
│   │   │   ├── Environment.js
│   │   │   ├── Vehicle.js
│   │   │   └── InteractiveObjects.js
│   │   ├── Utils/
│   │   │   ├── EventEmitter.js
│   │   │   ├── Time.js
│   │   │   └── Sizes.js
│   │   ├── Game.js
│   │   ├── Camera.js
│   │   ├── Renderer.js
│   │   └── Physics.js
│   ├── style/
│   │   └── main.css
│   ├── index.html
│   └── index.js
├── static/
├── package.json
└── vite.config.js
```

## Architecture

### Game Loop (60 FPS)

1. **Time & Input** - Track delta time and keyboard input
2. **Physics Update** - Rapier3D world step
3. **Vehicle Update** - Apply forces based on input
4. **Objects Update** - Sync physics with 3D meshes
5. **Camera Update** - Follow vehicle smoothly
6. **Render** - Three.js rendering

### Physics System

- **Rapier3D** - High-performance physics engine
- **Dynamic Bodies** - Vehicle and interactive objects
- **Static Bodies** - Ground plane
- **Colliders** - Box and sphere shapes

### Rendering

- **WebGL Renderer** - Hardware-accelerated graphics
- **Shadow Mapping** - Realistic shadows
- **Tone Mapping** - ACES Filmic for better colors
- **Fog** - Atmospheric depth

## Inspired By

[Bruno Simon's Portfolio 2025](https://github.com/brunosimon/folio-2025) - An incredible 3D interactive portfolio experience.

## License

MIT

## Author

Created with Claude Code + Ruflo AI orchestration
