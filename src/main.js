import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';


export const scene = new THREE.Scene();

// LIPSTICK GROUP
export const lipstick = new THREE.Group();
scene.add(lipstick);

// CAMERA
const aspect = window.innerWidth / window.innerHeight;
const frustumSize = 10;
export const camera = new THREE.OrthographicCamera(
    -frustumSize * aspect / 2,
     frustumSize * aspect / 2,
     frustumSize / 2,
    -frustumSize / 2,
     0.1,
     100
);
camera.position.set(0, 2, 5);
camera.lookAt(lipstick);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.75;
renderer.localClippingEnabled = true;
renderer.setClearColor(0x000000, 0);
document.body.appendChild(renderer.domElement);

camera.position.set(0, 0, 7);

// CONTROLS
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// LIGHTS
const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
directionalLight.position.set(5, 10, 5);
scene.add(directionalLight);
const rimLight = new THREE.PointLight(0xffffff, 2);
rimLight.position.set(-4, 4, -4);
scene.add(rimLight);
const sparkleLight = new THREE.PointLight(0xffffff, 10, 10);
sparkleLight.position.set(1, 2, 1);
scene.add(sparkleLight);
export {ambientLight,directionalLight,rimLight,sparkleLight}
// HDR
const hdrTextureURL = new URL('./img/2.hdr', import.meta.url);
new RGBELoader().load(hdrTextureURL, (texture) => {
    texture.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = texture;
});

// PLATFORM
const platform = new THREE.Group();
const mainCylinder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.8, 0.8, 3, 32),
    new THREE.MeshStandardMaterial({ color:'#d7a992', metalness:0.8, roughness:0.0 })
);
platform.add(mainCylinder);

const r = 0.8;
for(let angle=0; angle<Math.PI*2; angle+=0.1){
    const x = r*Math.cos(angle);
    const z = r*Math.sin(angle);
    const miniCylinder = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02,0.02,3,32),
        new THREE.MeshStandardMaterial({ color:'#d7a992', metalness:0.8, roughness:0.0 })
    );
    miniCylinder.position.set(x,0,z);
    platform.add(miniCylinder);
}
lipstick.add(platform);
platform.updateWorldMatrix(true, true);
const platformPositions = new THREE.Box3().setFromObject(platform);

// HOLDER 1
const holder1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.7,0.1,30,100),
    new THREE.MeshStandardMaterial({ color:'#d7a992', metalness:0.8, roughness:0.0 })
);
holder1.rotation.x = Math.PI/2;
lipstick.add(holder1);
holder1.updateWorldMatrix(true, true);
const holder1Positions = new THREE.Box3().setFromObject(holder1);
const holder1Height = holder1Positions.max.y - holder1Positions.min.y;
holder1.position.y = platformPositions.max.y + holder1Height / 2;

// HOLDER 2
const holder2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.75,0.75,0.3,32),
    new THREE.MeshStandardMaterial({ color:'#d7a992', metalness:0.8, roughness:0.0 })
);
lipstick.add(holder2);
const holder2Height = 0.3;
holder2.position.y = holder1.position.y + holder1Height/2 + holder2Height/2;

// HOLDER 3
const holder3 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65,0.65,1,32),
    new THREE.MeshStandardMaterial({ color:'#d7a992', metalness:0.8, roughness:0.0 })
);
lipstick.add(holder3);
const holder3Height = 1;
holder3.position.y = holder2.position.y + holder2Height/2 + holder3Height/2;

// PRODUCT
const product = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5,0.5,4,32),
    new THREE.MeshStandardMaterial({ color:'#733430', metalness:0.1, roughness:0.5, side:THREE.DoubleSide })
);
lipstick.add(product);
const productHeight = 4;
product.position.y = holder3.position.y + holder3Height/2 + productHeight/2;

// CLIPPING
export const plane = new THREE.Plane(new THREE.Vector3(1,1,0).normalize(), -1);
plane.normal.multiplyScalar(-1);
product.material.clippingPlanes = [plane];
product.material.clipShadows = true;

// INITIAL TRANSFORM
lipstick.position.set(-5,-2,0);
lipstick.scale.set(1.15,1.15,1.15);
lipstick.rotation.set(Math.PI/30, 0, -Math.PI/15);
plane.normal.applyAxisAngle(new THREE.Vector3(0,1,0), Math.PI / 4);

// LID
export const lid = new THREE.Group();
scene.add(lid);

lid.position.set(5.4, 15, 0);
lid.scale.set(1.15,1.15,1.15)
const lidCylinder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.8, 0.8, 3, 32),
    new THREE.MeshStandardMaterial({ color:'#d7a992', metalness:0.8, roughness:0.0 })
);
lidCylinder.geometry.translate(0, 1.5, 0);
lid.add(lidCylinder);

for(let angle=0; angle<Math.PI*2; angle+=0.1){
    const x = r*Math.cos(angle);
    const z = r*Math.sin(angle);
    const miniCylinder = new THREE.Mesh(
        new THREE.CylinderGeometry(0.02,0.02,3,32),
        new THREE.MeshStandardMaterial({ color:'#d7a992', metalness:0.8, roughness:0.0 })
    );
    miniCylinder.geometry.translate(0, 1.5, 0); 
    miniCylinder.position.set(x,0,z);
    lid.add(miniCylinder);
}

const textureLoader = new THREE.TextureLoader();
const logoTexture = textureLoader.load('./img/2.png');
const logo = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: logoTexture, transparent: true })
);


//logo
logo.position.set(0, 1.5, 0.82); 
lid.add(logo);

export { 
    product, 
    platform, 
    holder1, 
    holder2, 
    holder3,
    renderer,
};

export let animationSettings = {
    isRotating: true
};

function animate(){
    requestAnimationFrame(animate);
        platform.rotation.y += 0.005;
       lid.rotateY(0.007);
    if(!isReachingTop){
        plane.constant += 0.005;
        if(plane.constant >= 0.05) isReachingTop = true;
    } else {
        plane.constant -= 0.005;
        if(plane.constant <= -0.8) isReachingTop = false;
    }

    renderer.render(scene, camera);
    controls.update();
}
let isReachingTop = false;
animate();

window.addEventListener('resize', () => {
    const aspect = window.innerWidth / window.innerHeight;

camera.left = -frustumSize * aspect / 2;
camera.right = frustumSize * aspect / 2;
camera.top = frustumSize / 2;
camera.bottom = -frustumSize / 2;

camera.updateProjectionMatrix();
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});