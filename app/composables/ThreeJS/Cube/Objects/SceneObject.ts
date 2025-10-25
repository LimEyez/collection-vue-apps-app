import type { Mesh, Vector3 } from "three";
import type { IAnimated } from "../Interfaces/IAnimated";

type Coordinate = number | null | undefined;

export abstract class SceneObject implements IAnimated {
  _mesh!: Mesh;

  constructor() {
    if (this.constructor == SceneObject) {
      throw new Error("Abstract classes can't be instantiated.");
    }
  }

  abstract create(...args: any[]): Mesh;

  abstract animate(...args: any[]): void;

  get(): Mesh {
    return this._mesh;
  }

  setPosition(
    {
      x,
      y,
      z,
    }: {
      x: Coordinate;
      y: Coordinate;
      z: Coordinate;
    } = { x: 0, y: 0, z: 0 }
  ): Vector3 {
    this._mesh.position.set(x ?? 0, y ?? 0, z ?? 0);
    return this._mesh.position;
  }
}
