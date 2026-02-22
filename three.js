import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// --- 1. CORE SETUP ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.set(0, 5, 15);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // High performance for Pixel 6
document.body.appendChild(renderer.domElement);

// --- 2. THE STARFIELD (Particle System) ---
const starGeometry = new THREE.BufferGeometry();
const starMaterial = new THREE.PointsMaterial({ 
    color: 0xffffff, 
    size: 0.7, 
    transparent: true 
});

const starVertices = [];
for (let i = 0; i < 10000; i++) {
    const x = (Math.random() - 0.5) * 2000;
    const y = (Math.random() - 0.5) * 2000;
    const z = (Math.random() - 0.5) * 2000;
    starVertices.push(x, y, z);
}
starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
const stars = new THREE.Points(starGeometry, starMaterial);
scene.add(stars);

// --- 3. THE CUBE (Neon Green) ---
const cubeGeo = new THREE.BoxGeometry(3, 3, 3);
const cubeMat = new THREE.MeshStandardMaterial({ 
    color: 0x00ff88, 
    emissive: 0x00ff88, 
    emissiveIntensity: 0.5,
    metalness: 0.7, 
    roughness: 0.1 
});
const cube = new THREE.Mesh(cubeGeo, cubeMat);
cube.position.x = -5;
scene.add(cube);

// --- 4. THE SPHERE (Sun/Planet) ---
const sphereGeo = new THREE.SphereGeometry(2, 64, 64);
const sphereMat = new THREE.MeshStandardMaterial({ 
    color: 0xff4400, 
    emissive: 0xff1100, 
    emissiveIntensity: 0.8 
});
const sphere = new THREE.Mesh(sphereGeo, sphereMat);
sphere.position.x = 5;
scene.add(sphere);

// --- 5. LIGHTING ---
const pointLight = new THREE.PointLight(0xffffff, 150);
pointLight.position.set(0, 10, 10);
scene.add(pointLight);
scene.add(new THREE.AmbientLight(0x404040, 2));

// --- 6. CONTROLS ---
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// --- 7. ANIMATION LOOP ---
let time = 0;

function animate() {
    requestAnimationFrame(animate);
    time += 0.01;

    // Update Controls
    controls.update();

    // Rotate Cube
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    // Bounce Sphere
    sphere.position.y = Math.sin(time * 2) * 3;

    // Drift Stars
    stars.rotation.y += 0.0003;

    renderer.render(scene, camera);
}

// Handle Window Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

animate();
