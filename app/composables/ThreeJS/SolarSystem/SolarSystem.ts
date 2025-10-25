import { Group, Object3D, type Scene } from "three";
import type { SolarSystemObject } from "./SolarSystemObject";

interface ISolarSystem {
  scene: Scene;
}

export class SolarSystem {
  _objects: SolarSystemObject[];
  _scene: Scene;
  _obj: Group;

  constructor({ scene }: ISolarSystem) {
    this._objects = [];
    this._scene = scene;
    this._obj = new Group();

    this._scene.add(this._obj)
  }

  add(...objects: SolarSystemObject[]) {
    for (let item of objects) {
      this._objects.push(item);
    //   this._scene.add(item.getThreeObject());
    this._obj.add(item.getThreeObject());

}
  }

  update(time: number) {
    for (let item of this._objects) {
      item.animateSatellites(time);
      item.update();
    }
  }


  getThreeObj(...objects: Object3D[]) : Group {
    return this._obj
  }
}
