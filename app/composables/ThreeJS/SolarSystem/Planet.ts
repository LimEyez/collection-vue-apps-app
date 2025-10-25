import { Color, Mesh, MeshPhongMaterial, SphereGeometry, Vector3 } from "three";
import {
  SolarSystemObject,
  type ISolarSystemObject,
} from "./SolarSystemObject";

interface IPlanet extends ISolarSystemObject {
    color?: Color
}

export class Planet extends SolarSystemObject {
  _mesh: Mesh;

  constructor(props: IPlanet = {}) {
    const { widthSegments, heightSegments, color, ...defaultProp } = {
      color: new Color(0xFFFFFF),
      widthSegments: 16,
      heightSegments: 16,
      ...props
    };

    super(defaultProp);
    this._mesh = this._create({ widthSegments, heightSegments, color });
  }

  getThreeObject(): Mesh {
    return this._mesh;
  }

  _create({
    widthSegments,
    heightSegments,
    color,
  }: {
    widthSegments: number;
    heightSegments: number;
    color: Color;
  }): Mesh {
    const obj = new SphereGeometry(this._radius, widthSegments, heightSegments);
    const material = new MeshPhongMaterial({ color });
    this._mesh = new Mesh(obj, material);
    return this._mesh;
  }

  update(): void {
    this._mesh.position.copy(this._position)    
  }
}
