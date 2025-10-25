<template>
  <Gradient/>
  <div class="contentContainer container">
    <CollectionLink
      v-for="(item, index) in COLLECTION_ITEMS"
      :key="item.href + index"
      :name="item.title"
      :to="item.href"
    >
    </CollectionLink>
  </div>
</template>

<script setup lang="ts">
import CollectionLink from "~/components/MainPage/CollectionLink.vue";
import Gradient from "~/components/Base/Gradient.vue";
const COLLECTION_ITEMS = [
  { title: "SCROLL-TIME", href: "/examples/scrollTime" },
  { title: "Pinia Demo", href: "/examples/piniaDemo" },
  { title: "ThreeJS Cube", href: "/examples/threejs/cube" },
  { title: "ThreeJS SolarSystem", href: "/examples/threejs/solarsystem" },
  { title: "LINK", href: "/" },
];
</script>

<style lang="scss" scoped>
.contentContainer {  
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  align-content: flex-start;
  
  gap: 2rem;

  margin-top: 10rem;


}
</style>
