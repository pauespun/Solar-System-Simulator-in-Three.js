# Solar System 3D Simulator

An interactive and cross-platform 3D solar system simulator built with Three.js and modern web technologies.

![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![WebGL](https://img.shields.io/badge/WebGL-990000?style=flat-square&logo=webgl&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

---

## Overview

This project explores the capabilities of Three.js and WebGL for developing interactive, cross-platform 3D web applications.

The simulator provides a simplified representation of the Solar System, allowing users to explore planets, observe their orbital movements and interact with a three-dimensional environment directly from a web browser.

Developed as an academic research project for the Multiplatform and Distributed Programming course at UPC.

## Features

- Interactive 3D representation of the Solar System.
- The Sun and all eight planets.
- High-resolution 2K planetary textures.
- Planetary rotation and orbital animations.
- Interactive camera controls with zoom and rotation.
- Planet selection using raycasting.
- Astronomical information panels.
- Saturn's ring system.
- Responsive interface with mobile touch controls.
- Hardware-accelerated rendering through WebGL.
- Frame rate-independent animations.

## Technologies

| Technology | Purpose |
| :--- | :--- |
| Three.js | 3D graphics and scene management |
| WebGL | Hardware-accelerated rendering |
| JavaScript | Application logic and interactions |
| HTML5 | Application structure |
| CSS3 | Interface and responsive design |
| Vite | Local development environment |
| npm | Dependency management |

## Getting Started

### Requirements

- Node.js
- npm
- A WebGL-compatible browser

### Installation

Clone this repository and navigate to the project directory.

Install the dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

### Mobile Testing

To access the simulator from another device connected to the same local network:

```bash
npm run dev -- --host 0.0.0.0
```

Open the network URL provided by Vite on your mobile device.

## Controls

| Action | Desktop | Mobile |
| :--- | :--- | :--- |
| Rotate camera | Left mouse drag | One-finger drag |
| Zoom | Mouse wheel | Pinch gesture |
| Pan camera | Right mouse drag | Two-finger drag |
| Select planet | Left click | Tap |

## Project Structure

```text
solar-system-simulator/
├── public/
│   └── textures/
├── src/
│   ├── main.js
│   └── style.css
├── index.html
├── package.json
└── README.md
```

## Performance

The simulator was tested on desktop and mobile devices using different operating systems and browser engines.

| Operating System | Browser | Engine | FPS |
| :--- | :--- | :--- | ---: |
| Fedora Linux | Google Chrome | Blink | 60 |
| Fedora Linux | Mozilla Firefox | Gecko | 60 |
| Fedora Linux | Zen Browser | Gecko | 58 |
| Android | Google Chrome | Blink | 60 |

- Observed browser memory usage: approximately 55 MB.
- Display refresh rate: 60 Hz.
- Texture resolution: 2K.
- Single codebase across all tested platforms.

The simulator achieved smooth rendering without requiring additional performance optimizations.

Memory usage is an approximate browser-process measurement and does not necessarily include GPU memory. Frame rates are limited by the refresh rate of the tested displays.

## Limitations

The simulator is designed for educational and visual purposes rather than accurate astronomical calculations.

- Planet sizes and distances are not to scale.
- Planetary orbits are simplified as circular trajectories.
- Orbital and rotation speeds are not proportional to real values.
- Gravitational interactions are not simulated.
- Natural satellites and other celestial bodies are not included.

## Future Improvements

- [ ] Natural satellites and asteroid belts.
- [ ] Elliptical planetary orbits.
- [ ] Configurable simulation speed.
- [ ] Realistic planetary scales.
- [ ] Gravitational physics.
- [ ] Parallel processing using Web Workers.
- [ ] Extended cross-platform performance testing.

## Resources and Credits

### Documentation

- [Three.js Documentation](https://threejs.org/docs/)
- [Three.js Examples](https://threejs.org/examples/)
- [MDN WebGL API](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API)
- [Vite Documentation](https://vite.dev/guide/)

### Planetary Textures

All planetary textures are provided by [Solar System Scope](https://www.solarsystemscope.com/textures/) under the [Creative Commons Attribution 4.0 International License](https://creativecommons.org/licenses/by/4.0/).

## Author

**Pau Espún Ferrer**

Computer Engineering Student  
Universitat Politècnica de Catalunya (UPC)

Developed as an academic project exploring 3D graphics, web technologies and cross-platform application development.

---

*Built with Three.js, JavaScript and WebGL.*
