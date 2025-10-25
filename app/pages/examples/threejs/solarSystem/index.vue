<template>
  <canvas :id="canvasID" />
</template>

<script setup lang="ts">
import { Color, PointLight, Scene, Vector3, WebGLRenderer } from "three";
import { Planet } from "~/composables/ThreeJS/SolarSystem/Planet";
import { SolarSystem } from "~/composables/ThreeJS/SolarSystem/SolarSystem";
import { SolarSystemApp } from "~/composables/ThreeJS/SolarSystem/SolarSystemApp";
import type { SolarSystemObject } from "~/composables/ThreeJS/SolarSystem/SolarSystemObject";
import { Star } from "~/composables/ThreeJS/SolarSystem/Star";
definePageMeta({
  layout: "empty",
});

const canvasID = "ThreeJSCanvasSolarSystemID";

type solarSystemObjectData = {
  name: string;
  type: "star" | "planet";
  color: number; // hex, можно использовать в THREE.Color
  radius: number; // относительный радиус (R_sun = 1)
  orbitRadius?: number | undefined; // расстояние от родителя (в тех же единицах)
  orbitPeriod?: number | undefined; // период обращения вокруг родителя, в сутках
  satellites?: solarSystemObjectData[]; // вложенные спутники
  startAngleOrbitPosition?: number | undefined
};

const solarSystemData: solarSystemObjectData[] = [
  {
    name: "Sun",
    type: "star",
    color: 0xffffaa,
    radius: 2.5,
    satellites: [
      {
        name: "Mercury",
        type: "planet",
        color: 0xb5b5b5,
        radius: 0.3,
        orbitRadius: 5,
        orbitPeriod: 88,
        startAngleOrbitPosition: Math.PI / 4,
      },
      {
        name: "Venus",
        type: "planet",
        color: 0xe6d3a6,
        radius: 0.4,
        orbitRadius: 7,
        orbitPeriod: 225,
        startAngleOrbitPosition: Math.PI / 2.5,
      },
      {
        name: "Earth",
        type: "planet",
        color: 0x2b7cff,
        radius: 0.45,
        orbitRadius: 9,
        orbitPeriod: 365,
        startAngleOrbitPosition: Math.PI / 1.5,
        satellites: [
          {
            name: "Moon",
            type: "planet",
            color: 0x888888,
            radius: 0.12,
            orbitRadius: 1,
            orbitPeriod: 27,
            startAngleOrbitPosition: Math.PI / 3,
          },
        ],
      },
      {
        name: "Mars",
        type: "planet",
        color: 0xc1440e,
        radius: 0.4,
        orbitRadius: 11,
        orbitPeriod: 687,
        startAngleOrbitPosition: Math.PI,
      },
      {
        name: "Jupiter",
        type: "planet",
        color: 0xd6a76a,
        radius: 1.0,
        orbitRadius: 14,
        orbitPeriod: 4331,
        startAngleOrbitPosition: Math.PI / 2,
        satellites: [
          {
            name: "Io",
            type: "planet",
            color: 0xffdd99,
            radius: 0.1,
            orbitRadius: 1.5,
            orbitPeriod: 20,
          },
          {
            name: "Europa",
            type: "planet",
            color: 0xc9c9c9,
            radius: 0.1,
            orbitRadius: 2.2,
            orbitPeriod: 40,
          },
        ],
      },
      {
        name: "Saturn",
        type: "planet",
        color: 0xe6d5a3,
        radius: 0.9,
        orbitRadius: 17,
        orbitPeriod: 10759,
        startAngleOrbitPosition: Math.PI / 1.5,
      },
      {
        name: "Uranus",
        type: "planet",
        color: 0x7ad3e6,
        radius: 0.7,
        orbitRadius: 20,
        orbitPeriod: 30687,
        startAngleOrbitPosition: Math.PI / 3,
      },
      {
        name: "Neptune",
        type: "planet",
        color: 0x2f58c6,
        radius: 0.7,
        orbitRadius: 23,
        orbitPeriod: 60190,
        startAngleOrbitPosition: Math.PI / 4,
      },
    ],
  },
];


function createObjectFromData(
  object: solarSystemObjectData,
  arrayOfObjects: SolarSystemObject[]
): SolarSystemObject {
  const {
    color,
    radius,
    satellites,
    orbitRadius = 0,
    orbitPeriod = 0,
    startAngleOrbitPosition = 0
  } = object;
  let obj: SolarSystemObject;
  if (object.type === "star") {
    obj = new Star({ radius });
  } else {
    obj = new Planet({ color: new Color(color), radius });
  }
  obj.orbitParentRadius = orbitRadius;
  obj.orbitSpeed = orbitPeriod;
  obj.startAngleOrbitPosition = startAngleOrbitPosition;

  satellites?.forEach((satellite) => {
    obj.addSatellites(createObjectFromData(satellite, arrayOfObjects));
  });
  arrayOfObjects.push(obj);
  return obj;
}

onMounted(() => {
  const solarSystemApp = new SolarSystemApp({ canvasID });
  solarSystemApp.boost = 50;
  solarSystemApp.createDefaultAmbientLight();
  solarSystemApp.camera.position.copy(new Vector3(0,0,20));
  solarSystemApp.solarSystem.getThreeObj().rotateZ(35)
  const objects: SolarSystemObject[] = [];

  solarSystemData.forEach((object) => {
    createObjectFromData(object, objects);
  });

  objects.forEach((obj) => {
    solarSystemApp.solarSystem.add(obj);
  });

  requestAnimationFrame(solarSystemApp.render);
});
</script>
<style lang=""></style>
