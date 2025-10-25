import { BoxGeometry, Mesh, MeshPhongMaterial } from "three"
import type { IAnimated } from "../Interfaces/IAnimated";
import { SceneObject } from "./SceneObject";

interface ICube {
    size: number
}

export class Cube extends SceneObject implements IAnimated{

    
    constructor({size} : ICube) {
        super();
        this._mesh = this.create(size);
    }

    create(size: number) {
        const geometry = new BoxGeometry(size, size, size);
        const material = new MeshPhongMaterial({ color: 0x44aa88 })
        const mesh = new Mesh(geometry, material);
        return mesh;
    }

    animate(time: number) {
        // this.rotateX(time%(Math.PI*2));
        // this.rotateZ(time%(Math.PI*2));
    }

    rotateX(radians: number){
        this._mesh.rotation.x = -radians;
    }

    rotateZ(radians: number){
        this._mesh.rotation.z = -radians;
    }
}


//   renderer.render(scene, camera);
