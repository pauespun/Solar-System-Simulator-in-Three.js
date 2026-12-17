
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './style.css';

// ========================================
// 1. ESCENA
// ========================================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050510);

// ========================================
// 2. CÁMARA
// ========================================

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 34, 49);

// ========================================
// 3. RENDERIZADOR
// ========================================

const renderer = new THREE.WebGLRenderer({
  antialias: true
});

renderer.setSize(
  window.innerWidth,
  window.innerHeight
);

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio, 2)
);

document.querySelector('#app').appendChild(
  renderer.domElement
);

// ========================================
// 4. CONTROLES DE CÁMARA
// ========================================

const controls = new OrbitControls(
  camera,
  renderer.domElement
);

controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 3;
controls.maxDistance = 100;

// ========================================
// 5. CARGADOR DE TEXTURAS
// ========================================

const textureLoader = new THREE.TextureLoader();

function loadTexture(filename) {
  const texture = textureLoader.load(
    `/textures/${filename}`
  );

  texture.colorSpace = THREE.SRGBColorSpace;

  return texture;
}

// ========================================
// 6. SOL
// ========================================

const sun = new THREE.Mesh(
  new THREE.SphereGeometry(2, 64, 32),
  new THREE.MeshBasicMaterial({
    map: loadTexture('2k_sun.jpg')
  })
);

scene.add(sun);

// ========================================
// 7. ILUMINACIÓN
// ========================================

const sunlight = new THREE.PointLight(
  0xffffff,
  600
);

sunlight.position.set(0, 0, 0);
scene.add(sunlight);

// Luz ambiental suave para mejorar visibilidad
const ambientLight = new THREE.AmbientLight(
  0xffffff,
  0.4
);

scene.add(ambientLight);

// ========================================
// 8. DATOS DE LOS PLANETAS
// ========================================

const planetData = [
  {
    name: 'Mercurio',
    radius: 0.28,
    distance: 4.5,
    orbitSpeed: 0.85,
    rotationSpeed: 0.3,
    texture: '2k_mercury.jpg',

    type: 'Planeta terrestre',
    diameter: '4.879 km',
    distanceFromSun: '57,9 millones de km',
    orbitalPeriod: '88 días',
    description: 'Es el planeta más cercano al Sol y el más pequeño del sistema solar.'
  },
  {
    name: 'Venus',
    radius: 0.55,
    distance: 6.5,
    orbitSpeed: 0.65,
    rotationSpeed: -0.1,
    texture: '2k_venus_surface.jpg',

    type: 'Planeta terrestre',
    diameter: '12.104 km',
    distanceFromSun: '108,2 millones de km',
    orbitalPeriod: '224,7 días',
    description: 'Es el planeta más caliente del sistema solar debido a su densa atmósfera.'
  },
  {
    name: 'Tierra',
    radius: 0.6,
    distance: 8.5,
    orbitSpeed: 0.5,
    rotationSpeed: 1.5,
    texture: '2k_earth_daymap.jpg',

    type: 'Planeta terrestre',
    diameter: '12.742 km',
    distanceFromSun: '149,6 millones de km',
    orbitalPeriod: '365,25 días',
    description: 'Es nuestro planeta y el único lugar conocido que alberga vida.'
  },
  {
    name: 'Marte',
    radius: 0.38,
    distance: 11,
    orbitSpeed: 0.41,
    rotationSpeed: 1.2,
    texture: '2k_mars.jpg',

    type: 'Planeta terrestre',
    diameter: '6.779 km',
    distanceFromSun: '227,9 millones de km',
    orbitalPeriod: '687 días',
    description: 'Es conocido como el planeta rojo debido al óxido de hierro de su superficie.'
  },
  {
    name: 'Júpiter',
    radius: 1.35,
    distance: 15,
    orbitSpeed: 0.24,
    rotationSpeed: 2,
    texture: '2k_jupiter.jpg',

    type: 'Gigante gaseoso',
    diameter: '139.820 km',
    distanceFromSun: '778,6 millones de km',
    orbitalPeriod: '11,86 años',
    description: 'Es el planeta más grande del sistema solar y destaca por su Gran Mancha Roja.'
  },
  {
    name: 'Saturno',
    radius: 1.2,
    distance: 19,
    orbitSpeed: 0.18,
    rotationSpeed: 1.8,
    texture: '2k_saturn.jpg',

    type: 'Gigante gaseoso',
    diameter: '116.460 km',
    distanceFromSun: '1.433,5 millones de km',
    orbitalPeriod: '29,45 años',
    description: 'Es especialmente conocido por su espectacular sistema de anillos.'
  },
  {
    name: 'Urano',
    radius: 0.85,
    distance: 23,
    orbitSpeed: 0.13,
    rotationSpeed: -0.7,
    texture: '2k_uranus.jpg',

    type: 'Gigante helado',
    diameter: '50.724 km',
    distanceFromSun: '2.872,5 millones de km',
    orbitalPeriod: '84 años',
    description: 'Es un gigante helado que destaca por la gran inclinación de su eje de rotación.'
  },
  {
    name: 'Neptuno',
    radius: 0.83,
    distance: 27,
    orbitSpeed: 0.1,
    rotationSpeed: 0.9,
    texture: '2k_neptune.jpg',

    type: 'Gigante helado',
    diameter: '49.244 km',
    distanceFromSun: '4.495,1 millones de km',
    orbitalPeriod: '164,8 años',
    description: 'Es el planeta más alejado del Sol y presenta vientos extremadamente rápidos.'
  }
];

// ========================================
// 9. FUNCIÓN PARA CREAR ÓRBITAS
// ========================================

function createOrbit(distance) {
  const points = [];

  for (let i = 0; i <= 128; i++) {
    const angle = (i / 128) * Math.PI * 2;

    points.push(
      new THREE.Vector3(
        Math.cos(angle) * distance,
        0,
        Math.sin(angle) * distance
      )
    );
  }

  const geometry = new THREE.BufferGeometry()
    .setFromPoints(points);

  const material = new THREE.LineBasicMaterial({
    color: 0x555555
  });

  const orbit = new THREE.Line(
    geometry,
    material
  );

  scene.add(orbit);
}

// ========================================
// 10. FUNCIÓN PARA CREAR PLANETAS
// ========================================

function createSaturnRings() {
  const ringGroup = new THREE.Group();

  // Definición de las bandas
  const ringBands = [
    {
      inner: 1.5,
      outer: 1.8,
      color: 0x8b7355,
      opacity: 0.6
    },
    {
      inner: 1.85,
      outer: 2.15,
      color: 0xd6c4a5,
      opacity: 0.85
    },
    {
      inner: 2.2,
      outer: 2.6,
      color: 0xa89578,
      opacity: 0.7
    }
  ];

  // Crear las bandas
  for (const band of ringBands) {
    const geometry = new THREE.RingGeometry(
      band.inner,
      band.outer,
      128
    );

    const material = new THREE.MeshBasicMaterial({
      color: band.color,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: band.opacity,
      depthWrite: false
    });

    const ring = new THREE.Mesh(
      geometry,
      material
    );

    // Colocar cada anillo horizontalmente
    ring.rotation.x = -Math.PI / 2;

    ringGroup.add(ring);
  }

  // Inclinar el conjunto de anillos
  ringGroup.rotation.z = THREE.MathUtils.degToRad(
    26.7
  );

  return ringGroup;
}


function createPlanet(data, index) {
  const geometry = new THREE.SphereGeometry(
    data.radius,
    48,
    32
  );

  const material = new THREE.MeshStandardMaterial({
    map: loadTexture(data.texture),
    roughness: 0.9
  });

  const mesh = new THREE.Mesh(
    geometry,
    material
  );

  // Posición inicial diferente para cada planeta
  const angle = index * Math.PI / 4;

  mesh.position.set(
    Math.cos(angle) * data.distance,
    0,
    Math.sin(angle) * data.distance
  );

  scene.add(mesh);
	
	// Guardar el nombre para futuras interacciones
	mesh.name = data.name;

	// Crear anillos solo para Saturno
	let rings = null;

	if (data.name === 'Saturno') {
		rings = createSaturnRings();

		// Posición inicial de los anillos
		rings.position.copy(mesh.position);

		scene.add(rings);
	}
  // Dibujar su órbita
  createOrbit(data.distance);

	// Devolver el planeta con sus propiedades
	return {
	...data,
		mesh,
		angle,
		rings
	};
}

// Crear todos los planetas
const planets = planetData.map(createPlanet);

 // ========================================
 // 10.5. SELECCIÓN DE PLANETAS
 // ========================================

// Crear el detector de intersecciones
const raycaster = new THREE.Raycaster();

// Coordenadas del ratón
const pointer = new THREE.Vector2();

// Obtener los elementos del panel HTML
const infoPanel = document.querySelector('#planet-info');

const infoName = document.querySelector('#planet-name');
const infoType = document.querySelector('#planet-type');
const infoDiameter = document.querySelector('#planet-diameter');
const infoDistance = document.querySelector('#planet-distance');
const infoPeriod = document.querySelector('#planet-period');
const infoDescription = document.querySelector('#planet-description');

const closeButton = document.querySelector('#close-info');

// Mostrar información del planeta
function showPlanetInfo(planet) {
  infoName.textContent = planet.name;
  infoType.textContent = planet.type;
  infoDiameter.textContent = planet.diameter;
  infoDistance.textContent = planet.distanceFromSun;
  infoPeriod.textContent = planet.orbitalPeriod;
  infoDescription.textContent = planet.description;

  infoPanel.classList.remove('hidden');
}

// Ocultar el panel
function hidePlanetInfo() {
  infoPanel.classList.add('hidden');
}

// Evento del botón de cerrar
closeButton.addEventListener('click', hidePlanetInfo);

// Detectar clics sobre la escena
function selectPlanet(event) {

  // Obtener las dimensiones del lienzo
  const bounds = renderer.domElement.getBoundingClientRect();

  // Convertir las coordenadas del ratón
  // al sistema de coordenadas de Three.js
  pointer.x =
    ((event.clientX - bounds.left) / bounds.width) * 2 - 1;

  pointer.y =
    -((event.clientY - bounds.top) / bounds.height) * 2 + 1;

  // Proyectar un rayo desde la cámara
  raycaster.setFromCamera(pointer, camera);

  // Comprobar las intersecciones con los planetas y el Sol
  const selectableObjects = [
    sun,
    ...planets.map(planet => planet.mesh)
  ];

  const intersections = raycaster.intersectObjects(
    selectableObjects
  );

  // Comprobar si hemos seleccionado un planeta
  if (
    intersections.length > 0 &&
    intersections[0].object !== sun
  ) {

    const selectedObject = intersections[0].object;

    const selectedPlanet = planets.find(
      planet => planet.mesh === selectedObject
    );

    if (selectedPlanet) {
      showPlanetInfo(selectedPlanet);
    }

  } else {
    hidePlanetInfo();
  }
}

// Escuchar los clics sobre el lienzo 3D
renderer.domElement.addEventListener(
  'click',
  selectPlanet
);

// ========================================
// 11. ANIMACIONES
// ========================================

let previousTime = null;

let frameCount = 0;
let lastMeasurement = performance.now();

function measurePerformance() {
    frameCount++;

    const now = performance.now();
    const elapsed = now - lastMeasurement;

    if (elapsed >= 2000) {
        const fps = frameCount * 1000 / elapsed;

        console.log({
            FPS: fps.toFixed(1),
            drawCalls: renderer.info.render.calls,
            triangles: renderer.info.render.triangles,
            textures: renderer.info.memory.textures,
            geometries: renderer.info.memory.geometries
        });

        frameCount = 0;
        lastMeasurement = now;
    }
}

function animate(timeMs) {
  const delta = previousTime === null
    ? 0
    : Math.min(
        (timeMs - previousTime) / 1000,
        0.05
      );

  previousTime = timeMs;

  for (const planet of planets) {
    // Movimiento orbital
    planet.angle += planet.orbitSpeed * delta;

    planet.mesh.position.x =
      Math.cos(planet.angle) * planet.distance;

    planet.mesh.position.z =
      Math.sin(planet.angle) * planet.distance;

    // Rotación sobre su eje
    planet.mesh.rotation.y +=
      planet.rotationSpeed * delta;
	  
	// Mover los anillos junto con Saturno
	if (planet.rings) {
		planet.rings.position.copy(
			planet.mesh.position
		);
	}

  }

  // Rotación del Sol
  sun.rotation.y += 0.05 * delta;

  controls.update();
  renderer.render(scene, camera);
  measurePerformance();
}

renderer.setAnimationLoop(animate);

// ========================================
// 12. REDIMENSIONAMIENTO
// ========================================

function resizeRenderer() {
    const container = document.querySelector('#app');

    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;
    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);
}

window.addEventListener('resize', resizeRenderer);

resizeRenderer();

