import { Color, Mesh, MeshPhongMaterial, Object3D, SphereGeometry, Vector3 } from "three";

export interface ISolarSystemObject {
  radius?: number | undefined;
  widthSegments?: number | undefined;
  heightSegments?: number | undefined;
}
/** 
@param orbitSpeed Время, за которое происходит один оборот вокруг родителя по радиусу самого родителя
@param startAngleOrbitPosition Начальное положение на орбите в радианах
*/
export abstract class SolarSystemObject {
  _position: Vector3;
  _radius: number;
  _satellites: SolarSystemObject[];
  orbitParentRadius: number = 0;
  orbitSpeed: number = 0;
  startAngleOrbitPosition: number = 0;

  constructor(props: ISolarSystemObject = {}) {
    const { radius = 0.5, } = {
      ...props,
    };
    this._radius = radius;
    this._position = new Vector3(0, 0, 0);
    this._satellites = [];
  }

  setPosition(position: Vector3) {
    this._position.copy(position);
  }

  getPosition(): Vector3 {
    return this._position.clone();
  }

  addSatellites(...satellites: SolarSystemObject[]): void{
    this._satellites.push(...satellites)
  }

  updatePositionOnOrbit(parentPosition : Vector3, time: number){
    const delta = ((time % this.orbitSpeed) / this.orbitSpeed);
    const angle = delta * 2 * Math.PI + this.startAngleOrbitPosition;

    this.setPosition(
            new Vector3(
        parentPosition.x + Math.cos(angle) * this.orbitParentRadius,
        0,
        parentPosition.z + Math.sin(angle) * this.orbitParentRadius
      )
    )
  }

  animateSatellites(time: number){
    
    for (let item of this._satellites){
    
      item.updatePositionOnOrbit(this._position, time);
    }
  }

  /**
  @param update - Для переопределения позиции объйкта (фактически)
  */
  abstract update() : void;

  abstract getThreeObject() : Object3D
}
