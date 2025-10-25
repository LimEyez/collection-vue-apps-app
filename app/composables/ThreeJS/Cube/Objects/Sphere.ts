import { Mesh, MeshPhongMaterial, SphereGeometry } from "three";
import { SceneObject } from "./SceneObject";

interface ISphere {radius: number}

export class Sphere extends SceneObject {
  constructor({radius} : ISphere) {
    super();
    this._mesh =this.create(radius)
  }

  create(radius: number): Mesh {
    const geometry = new SphereGeometry(radius, 16, 16);
    const material = new MeshPhongMaterial({ color: 0x44aa88 });
    const mesh = new Mesh(geometry, material);
    return mesh;
  }

  animate(time: number): void {
      
  }

}
