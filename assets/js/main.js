import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(d8d1e9 );

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 8;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);

// ----- GEOMETRÍA DEL TORUS -----
const geometry = new THREE.TorusGeometry(1, 0.4, 16, 100);

// ----- 1. MATERIAL PLANO -----
const torusFlat = new THREE.Mesh(
  geometry,
  new THREE.MeshStandardMaterial({ color: 0xff0000 }) // rojo sólido
);
torusFlat.position.x = -4;
scene.add(torusFlat);

// ----- 2. MATERIAL CON TEXTURA DIFUSA -----
const textureLoader = new THREE.TextureLoader();
const diffuseTexture = textureLoader.load('./assets/img/marmol.jpg'); // cambia por madera, lava, etc.
const torusDiffuse = new THREE.Mesh(
  geometry,
  new THREE.MeshStandardMaterial({ map: diffuseTexture })
);
torusDiffuse.position.x = 0;
scene.add(torusDiffuse);

// ----- 3. MATERIAL CON RELIEVE (normal map) -----
const normalTexture = textureLoader.load('./assets/img/normalMap.png'); // textura en escala de grises o mapa normal
const torusNormal = new THREE.Mesh(
  geometry,
  new THREE.MeshStandardMaterial({
    map: diffuseTexture,
    normalMap: normalTexture, // aquí simula rugosidad
    roughness: 0.8,
    metalness: 0.2,
  })
);
torusNormal.position.x = 4;
scene.add(torusNormal);

// ----- LUCES -----
const ambientLight = new THREE.AmbientLight(0x404040, 1);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

// ----- ANIMACIÓN -----
function animate() {
  torusFlat.rotation.y += 0.01;
  torusDiffuse.rotation.y += 0.01;
  torusNormal.rotation.y += 0.01;

  controls.update();
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);

// ----- RESIZE -----
window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});
