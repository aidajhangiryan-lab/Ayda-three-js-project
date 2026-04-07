import * as THREE from 'three';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger.js";
import { camera, lipstick, plane, lid, holder1 } from './main.js';

gsap.registerPlugin(ScrollTrigger);


gsap.to(lipstick.position, {
  x: 5,
  scrollTrigger: {
    trigger: ".ui-layer:nth-child(1)",
    start: "top top",
    endTrigger: ".ui-layer:nth-child(2)",
    end: "top top",
    scrub: 1,
  }
});

gsap.to(lid.position, {
  x: 5.4,          
  y: -0.1,      
  z: 0.2,
  scrollTrigger: {
    trigger: "#second-section",
    start: "top bottom",  
    end: "top top",
    scrub: 1
  }
});

gsap.to(lid.rotation, {
  x: Math.PI / 30,
  y: 0,
  z: -Math.PI / 15,
  scrollTrigger: {
    trigger: "#second-section",
    start: "top bottom",
    end: "top top",
    scrub: 1.2
  }
});

gsap.to("#first-section", {
  x: 1000,
  scrollTrigger: {
    trigger: ".ui-layer:nth-child(1)",
    start: "top top",
    endTrigger: ".ui-layer:nth-child(2)",
    end: "top top",
    scrub: 1,
  }
});

gsap.to("#second-section .content", {
  left: "35%",
  x: "-40%",
  scrollTrigger: {
    trigger: "#second-section",
    start: "top 90%",
    end: "top 40%",
    scrub: 1.5
  }
});





const listener = new THREE.AudioListener();
camera.add(listener);
const sound = new THREE.Audio(listener);
const audioLoader = new THREE.AudioLoader();

audioLoader.load('./music/1.mp3', function(buffer){
    sound.setBuffer(buffer);
    sound.setLoop(true);
    sound.setVolume(0.5);
});

const soundBtn = document.getElementById("sound");
if (soundBtn) {
    soundBtn.addEventListener("click", () => {
        if(!sound.isPlaying){
            sound.play();
            soundBtn.classList.add("playing");
        } else {
            sound.pause();
            soundBtn.classList.remove("playing");
        }
    });
}


