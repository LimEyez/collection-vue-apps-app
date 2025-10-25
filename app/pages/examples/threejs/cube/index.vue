<template>
  <canvas :id="canvasID" />
</template>

<script setup lang="ts">
import { Cube } from "~/composables/ThreeJS/Cube/Objects/Cube";
import type { SceneObject } from "~/composables/ThreeJS/Cube/Objects/SceneObject";
import { Sphere } from "~/composables/ThreeJS/Cube/Objects/Sphere";
import { MyScene } from "~/composables/ThreeJS/MyScene";
definePageMeta({
  layout: "empty",
});

const canvasID = "ThreeJSCanvasID";

const createCubeOfCubeElements = (
  size: number = 1,
  numberOfElements: number = 3,
  position: { x: number | undefined | null; y: number | undefined | null; z: number | undefined | null } | undefined | null = {
    x: 0,
    y: 0,
    z: 0,
  }
): SceneObject[] => {
  const elements = [];
  
  const gap = size / numberOfElements;
  const sizeElement = gap / 2;
  const startGapPosition = size/2;

  const startPositionX = (position?.x ?? 0) - startGapPosition + sizeElement/2;
  const startPositionY = (position?.y ?? 0) - startGapPosition + sizeElement/2;
  const startPositionZ = (position?.z ?? 0) - startGapPosition + sizeElement/2;



  let posX = startPositionX;
  for (let x = 1; x <= numberOfElements; x++) {
    let posY = startPositionY;
    for (let y = 1; y <= numberOfElements; y++) {
      let posZ = startPositionZ;
      for (let z = 1; z <= numberOfElements; z++) {
        const el = new Cube({ size: sizeElement });
        el.setPosition({ x: posX + sizeElement/2, y: posY + sizeElement/2, z: posZ + sizeElement/2});
        elements.push(el);
        posZ += gap;
      }
      posY += gap;
    }
    posX += gap;
  }

  return elements;
};

const createCubeOfSphereElements = (
  size: number = 1,
  numberOfElements: number = 3,
  position: { x: number | undefined | null; y: number | undefined | null; z: number | undefined | null } | undefined | null = {
    x: 0,
    y: 0,
    z: 0,
  }
): SceneObject[] => {
  const elements = [];
  
  const gap = size / numberOfElements;
  const sizeElement = (gap / 2);
  const startGapPosition = size/2;

  const startPositionX = (position?.x ?? 0) - startGapPosition + sizeElement/2;
  const startPositionY = (position?.y ?? 0) - startGapPosition + sizeElement/2;
  const startPositionZ = (position?.z ?? 0) - startGapPosition + sizeElement/2;

  let posX = startPositionX;
  for (let x = 1; x <= numberOfElements; x++) {
    let posY = startPositionY;
    for (let y = 1; y <= numberOfElements; y++) {
      let posZ = startPositionZ;
      for (let z = 1; z <= numberOfElements; z++) {
        const el = new Sphere({ radius: sizeElement/2 });
        el.setPosition({ x: posX + sizeElement/2, y: posY + sizeElement/2, z: posZ + sizeElement/2});
        elements.push(el);
        posZ += gap;
      }
      posY += gap;
    }
    posX += gap;
  }

  return elements;
};

onMounted(() => {
  const Scene = new MyScene({ canvasID });
  // Scene.add(...createCubeOfCubeElements(1, 5));
    Scene.add(...createCubeOfSphereElements(3, 10))
  Scene.createDefaultAmbientLight();
  Scene.createDefaultDirectionalLight();
  requestAnimationFrame(Scene.render);
});
</script>
<style lang=""></style>
