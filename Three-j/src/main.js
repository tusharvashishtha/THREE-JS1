import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const canvas = document.querySelector("canvas");

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
)

const renderer = new THREE.WebGLRenderer({canvas,antialias: true,
  alpha: true});
renderer.setSize(window.innerWidth, window.innerHeight);

const geometry = new THREE.RingGeometry(1 , 5, 40)
const material = new THREE.MeshBasicMaterial( { color: "green", side: THREE.DoubleSide} );
const ring = new THREE.Mesh(geometry , material);

const cubegeo = new THREE.BoxGeometry(1 , 1, 1)
const cubematerial = new THREE.MeshBasicMaterial( { color: 0xffff00, wireframe : true } );
const cube = new THREE.Mesh(cubegeo , cubematerial);
const cubegeo1 = new THREE.BoxGeometry(1 , 1, 1)
const cubematerial1 = new THREE.MeshBasicMaterial( { color: 0xffff00, wireframe : true } );
const cube1 = new THREE.Mesh(cubegeo1 , cubematerial1);

cube.position.x = -8
cube1.position.x = 8

const group = new THREE.Group();
group.add(ring)
group.add(cube)
group.add(cube1)

const controls = new OrbitControls( camera, renderer.domElement );
scene.add(group)


camera.position.z = 10;
const clock = new THREE.Clock();  
function animate(){
  window.requestAnimationFrame(animate); 
  controls.update();
  renderer.render(scene, camera)
}
animate()


