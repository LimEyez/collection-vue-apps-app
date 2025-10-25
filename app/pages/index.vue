<script setup lang="ts">
import CollectionLink from "~/components/MainPage/CollectionLink.vue";
import Hero from "~/components/Base/Hero.vue";
import Header from "~/components/Base/Header.vue";
import Gradient from "~/components/Base/Gradient.vue";


</script>

<template>
    <Gradient/>
    <div class="mainContainer container">
      <Hero>
        </Hero>
    </div>
</template>

<style lang="scss" scoped>
.mainContainer {
  transform: translate(-50%, 0%);
  position: absolute;
  left: 50%;
}

.saveZoneContainer {
  min-width: 100%;
  height: 10rem;
}
</style>
