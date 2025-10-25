import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  AmbientLight,
  Color
} from "three";

import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import { SolarSystem } from "./SolarSystem";

interface IScene {
  canvasID: string;
}

export class SolarSystemApp {
  scene: Scene;
  camera: PerspectiveCamera;
  renderer: WebGLRenderer;
  solarSystem: SolarSystem;
  control: OrbitControls;
  boost: number = 1;

  constructor({ canvasID }: IScene) {
    this.scene = this.create();
    this.camera = this.createCamera();
    this.renderer = this.createRenderer(canvasID);
    this.solarSystem = new SolarSystem({scene: this.scene});
    this.control = new OrbitControls(this.camera, this.renderer.domElement);
  }

  //Создаем сцену в канвасе по id
  create() {
    return new Scene();
  }

  //Создаем основную камеру
  createCamera() {
    const camera = new PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.setZ(5);
    return camera;
  }

  //Создаем рендер
  createRenderer(canvasID: string) {
    const canvas = document.querySelector(`#${canvasID}`)!;
    const renderer = new WebGLRenderer({
      antialias: true,
      canvas: canvas,
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    return renderer;
  }

  createDefaultAmbientLight() {
    const light = new AmbientLight(new Color(255,255,255), 0.001);
    this.scene.add(light);
  }

  createDefaultDirectionalLight() {
    const color = 0xffffff;
    const intensity = 1;
    const light = new THREE.DirectionalLight(color, intensity);
    light.position.set(3, 2, 1);
    this.scene.add(light);
  }

  render = (time: number) => {
    time *= 0.001; //seconds
    this.solarSystem.update(time * this.boost);
    this.renderer.render(this.scene, this.camera);

    requestAnimationFrame(this.render);
  };

}
