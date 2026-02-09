import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

const canvas = document.querySelector("canvas");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

new RGBELoader()
  .load('https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/cobblestone_street_night_2k.hdr', function (hdr) {
    hdr.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = hdr;
    scene.background = hdr;
  });


const textureloader = new THREE.TextureLoader();
const jupiter = textureloader.load("./2k_jupiter.jpg");
jupiter.colorSpace = THREE.SRGBColorSpace;
camera.position.z = 40;

const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

const geometry = new THREE.SphereGeometry(15, 32, 16);
const material = new THREE.MeshPhysicalMaterial({  map: jupiter,
  roughness: 1,
  metalness: 0 });
const sphere = new THREE.Mesh(geometry, material);
scene.add(sphere);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;


function animate() {
  requestAnimationFrame(animate);
  sphere.rotation.y += 0.001
  controls.update();
  renderer.render(scene, camera);
}

animate();
