import {
  Color,
  Group,
  Mesh,
  MeshBasicMaterial,
  PointLight,
  SphereGeometry,
} from "three";
import {
  SolarSystemObject,
  type ISolarSystemObject,
} from "./SolarSystemObject";

interface IStar extends ISolarSystemObject {
    lightColor?: Color,
    meshColor?: Color
}

export class Star extends SolarSystemObject {
  _obj: Group;

  constructor(props: IStar = {}) {
    const { widthSegments, heightSegments, lightColor, meshColor, ...defaultProps } = {
      lightColor: new Color(0xFFFFFF),
      meshColor: new Color(0xFFFFFF),
      widthSegments: 16,
      heightSegments: 16,
      ...props,
    };
    super(defaultProps);

    this._obj = this._create({widthSegments, heightSegments, lightColor, meshColor})!;
  }

  _create({
    widthSegments,
    heightSegments,
    lightColor,
    meshColor
  }: {
    widthSegments: number;
    heightSegments: number;
    lightColor: Color;
    meshColor: Color
  }): Group {
    const light = new PointLight(lightColor, 250, 250);

    const obj = new SphereGeometry(this._radius, widthSegments, heightSegments);
    const material = new MeshBasicMaterial({ color: meshColor });
    const mesh = new Mesh(obj, material);

    const groupObj = new Group().add(mesh, light);
    return groupObj;
  }

  getThreeObject(): Group {
    return this._obj;
  }

  update(): void {
    this._obj.position.copy(this._position);
  }
}
