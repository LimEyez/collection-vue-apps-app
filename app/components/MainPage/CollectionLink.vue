<template>
  <NuxtLink :href="props.href">
    <div class="containerItem">
      <h1>{{ props.name }}</h1>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
const props = defineProps({
  name: {
    type: String,
    default: "Application",
  },
  href: {
    type: String,
    default: "#",
  },
});
</script>

<style scoped lang="scss">
.containerItem {
  width: max-content;
  min-width: 20rem;

  height: 20rem;

  display: inline-block;

  padding: 1rem;

  font-size: 2rem;

  border-radius: 1rem;

  backdrop-filter: blur(40px);

  outline-width: 0.0625rem;
  outline-color: rgba(255, 255, 255, 0.302);
  outline-style: solid;

  background-color: rgba(255, 255, 255, 0.116);
  color: var(--base-color);

  box-shadow: -1px 4px 20px 2px #00000018;
}

.containerItem {
  h1::after {
    content: "->";
  }
}
</style>
