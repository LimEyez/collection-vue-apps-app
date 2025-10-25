<template>
  <div>
    <Header />
    <main>
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import Header from "~/components/Base/Header.vue";
</script>

<style scoped lang="scss">
main {
  min-height: 100vh;
  
  display: flex;
  justify-content: center;
  position: relative;
  
}
</style>
