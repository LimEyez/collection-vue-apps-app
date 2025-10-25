import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  AmbientLight,
} from "three";

import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/Addons.js";
import { render } from "vue";
import type { SceneObject } from "./Cube/Objects/SceneObject";

interface IScene {
  canvasID: string;
}

export class MyScene {
  scene: Scene;
  camera: PerspectiveCamera;
  renderer: WebGLRenderer;
  control?: OrbitControls;
  objects: SceneObject[];

  constructor({ canvasID }: IScene) {
    this.scene = this.create();
    this.camera = this.createCamera();
    this.renderer = this.createRenderer(canvasID);
    this.control = new OrbitControls(this.camera, this.renderer.domElement);
    this.objects = [];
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
    const light = new AmbientLight(0x404040, 1);
    this.scene.add(light);
  }

  createDefaultDirectionalLight() {
    const color = 0xffffff;
    const intensity = 3;
    const light = new THREE.DirectionalLight(color, intensity);
    light.position.set(3, 2, 1);
    this.scene.add(light);
  }

  render = (time: number) => {
    time *= 0.001;

    this.objects.forEach((obj) => {
      obj.animate(time);
    });

    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(this.render);
  };

  add(...objects: SceneObject[]) {
    this.objects.push(...objects);

    this.scene.add(...objects.map((obj) => obj.get()));
  }
}
