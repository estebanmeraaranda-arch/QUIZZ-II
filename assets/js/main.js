import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xD8BFD8);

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

// geometria del torus
const geometry = new THREE.TorusGeometry(1, 0.4, 16, 100);

// 1- plano
const torusFlat = new THREE.Mesh(
  geometry,
  new THREE.MeshStandardMaterial({ color: 0xdda0dd }) 
);
torusFlat.position.x = -4;
scene.add(torusFlat);

// 2- textura difusa
const textureLoader = new THREE.TextureLoader();
const diffuseTexture = textureLoader.load('./assets/img/img1.jpg'); 
const torusDiffuse = new THREE.Mesh(
  geometry,
  new THREE.MeshStandardMaterial({ map: diffuseTexture })
);
torusDiffuse.position.x = 0;
scene.add(torusDiffuse);


// 3- relieve con normal map
const diffuseTexture2 = textureLoader.load('./assets/img/img2.jpg'); 
const normalTexture = textureLoader.load('./assets/img/img2.jpg'); 

const torusNormal = new THREE.Mesh(
  geometry,
  new THREE.MeshStandardMaterial({
    map: diffuseTexture2,     
    normalMap: normalTexture, // se aplica relieve
    roughness: 0.8,
    metalness: 0.2,
  })
);

torusNormal.position.x = 4;
scene.add(torusNormal);

// luces
const ambientLight = new THREE.AmbientLight(0x404040, 1);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

// animacion
function animate() {
  torusFlat.rotation.y += 0.01;
  torusDiffuse.rotation.y += 0.01;
  torusNormal.rotation.y += 0.01;

  controls.update();
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);

// resize
window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});
