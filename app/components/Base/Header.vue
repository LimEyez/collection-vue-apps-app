<template>
  <header class="headerContainer container">
    <div class="container contentContainer">
      <div class="containerLinks">
        <NuxtLink
          v-for="(link, index) in headerLinks"
          :key="index"
          :to="link.href"
        >
          <h1>
            {{ link.name }}
          </h1>
        </NuxtLink>
      </div>
      <SwitchColor />
    </div>
  </header>
</template>

<script setup lang="ts">
import SwitchColor from "./SwitchColor.vue";

const headerLinks = [
  { name: "Home", href: "/" },
  { name: "Examples", href: "/examples" },
];
</script>

<style lang="scss" scoped>
.headerContainer {
  width: 100%;
  height: 4rem;

  position: fixed;
  top: 0.2rem;
  left: 50%;

  z-index: 1000;

  border-radius: 2rem;

  display: flex;
  justify-content: center;

  transform: translate(-50%, 50%);

  background-color: #ffffff0f;

  outline-color: rgba(255, 255, 255, 0.417);
  outline-width: 1px;
  outline-style: solid;

  backdrop-filter: blur(30px);

  box-shadow: -1px 4px 20px 2px #00000018;
}

.contentContainer {
  width: 100%;
  height: 100%;

  padding-left: 0.625rem;
  padding-right: 0.625rem;

  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}

.containerLinks {
  display: flex;
  gap: 0.2rem;

  padding-left: 1rem;
  padding-right: 1rem;

  font-size: 1.5rem;

  a {
    padding-left: 1rem;
    padding-right: 1rem;

    overflow: hidden;

    box-sizing: border-box;

    position: relative;

    border-radius: 1rem;
    // background-color: rgba(255, 255, 255, 0.329);
    &:hover {
      &::before {
          opacity: 100%;
      }
    }

    &::before {
      content: "";
      width: 100%;
      height: 100%;
      position: absolute;
      
      left: 0;
      
      background-color: rgba(255, 255, 255, 0);
      opacity: 0;

      backdrop-filter: blur(30px);

      border-radius: 1rem;

      transition: opacity ease-in 0.1s;
    }
  }
}
</style>
