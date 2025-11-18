import * as THREE from 'three';

// --- Basic Setup ---
const scene = new THREE.Scene();
const canvas = document.getElementById('bg-canvas');

const camera = new THREE.PerspectiveCamera(
    75, 
    window.innerWidth / window.innerHeight, 
    0.1, 
    1000
);
camera.position.z = 2.5;

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true // Transparent background
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// --- Mouse Tracking ---
const mouse = new THREE.Vector2();
window.addEventListener('mousemove', (event) => {
    // Normalize mouse position (-1 to +1)
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
});

// --- 3D Objects (Particle System) ---
const particleCount = 7000;
const positions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount * 3; i++) {
    // Create particles in a sphere
    let theta = THREE.MathUtils.randFloatSpread(360); 
    let phi = THREE.MathUtils.randFloatSpread(360); 
    let radius = Math.random() * 3 + 1.5; // Spread them out
    
    positions[i * 3] = radius * Math.sin(theta) * Math.cos(phi);
    positions[i * 3 + 1] = radius * Math.sin(theta) * Math.sin(phi);
    positions[i * 3 + 2] = radius * Math.cos(theta);
}

const particleGeometry = new THREE.BufferGeometry();
particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

// Material for the particles
const particleMaterial = new THREE.PointsMaterial({
    color: 0x00be96, // The teal accent color
    size: 0.006,
    blending: THREE.AdditiveBlending, // Glow effect
    transparent: true,
    opacity: 0.8,
    depthWrite: false
});

const particles = new THREE.Points(particleGeometry, particleMaterial);
scene.add(particles);

// --- Animation Loop ---
const clock = new THREE.Clock();

const animate = () => {
    const elapsedTime = clock.getElapsedTime();

    // 1. Animate particles
    particles.rotation.y = elapsedTime * 0.05;
    particles.rotation.x = elapsedTime * 0.02;

    // 2. Animate camera/scene based on mouse
    // Use lerping for a smooth follow effect
    camera.position.x += (mouse.x * 0.5 - camera.position.x) * 0.02;
    camera.position.y += (-mouse.y * 0.5 - camera.position.y) * 0.02;
    camera.lookAt(scene.position);

    // 3. Render the scene
    renderer.render(scene, camera);
    
    // 4. Request next frame
    window.requestAnimationFrame(animate);
};

// --- Handle Window Resize ---
window.addEventListener('resize', () => {
    // Update camera aspect ratio
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    // Update renderer size
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Start the animation
animate();
