import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { 
    lipstick, 
    product, 
    platform, 
    holder1, 
    holder2, 
    holder3,
    lid,
    scene,
    camera,
    renderer,
   animationSettings,
    plane 
    ,ambientLight,directionalLight,rimLight,sparkleLight
} from './main.js';

animationSettings.isRotating = false;


const loader = new GLTFLoader();

const arr = []
const positions = [[1,2,2],[1,5,3],[-2,3,-2]]
for(let i=0; i<3;i++){

loader.load(
  'models/1.glb', 
  function (gltf) {
    const model = gltf.scene;
    arr.push(model)
    lipstick.add(model);

    model.userData.speedX = (Math.random() - 0.5) * 0.05
    model.userData.speedY = (Math.random() - 0.5) * 0.05


    model.position.set(positions[i][0],positions[i][1],positions[i][2]); 
    model.scale.set(0.5, 0.5, 0.5);    
  },
  undefined,
  function (error) {
    console.error(error);
  }
);

}




lipstick.position.set(0, -2, 0);
lipstick.rotation.set(0, 0, 0); 
lipstick.scale.set(1,1,1);

lid.scale.set(0,0,0)




function animateStatic() {
    requestAnimationFrame(animateStatic);
    renderer.render(scene, camera);
    plane.constant = 1.7;   
    platform.rotation.y = 0.007
        lipstick.rotation.y +=0.005 
    for(let i=0; i<arr.length;i++){
   arr[i].rotation.x += arr[i].userData.speedX
     arr[i].rotation.y +=0.01

    }



}
animateStatic();




const changeColor = (object, colorValue) => {
    if (!object) return;
    object.traverse((child) => {
        if (child.isMesh) {
            child.material = child.material.clone();
            child.material.color.set(colorValue);
        }
    });
};

document.querySelector('.sidebar.left')?.addEventListener('click', (e) => {
    const circle = e.target.closest('.color-circle');
    if (circle) changeColor(product, circle.dataset.color);
});

document.querySelector('.sidebar.right')?.addEventListener('click', (e) => {
    const circle = e.target.closest('.color-circle');
    if (circle) {
        const color = circle.dataset.color;
        [platform, holder1, holder2,holder3, lid].forEach(obj => changeColor(obj, color));
    }
});