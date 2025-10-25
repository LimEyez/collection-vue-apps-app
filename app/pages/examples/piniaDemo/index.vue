<template>
  <div>
    <h1>Value: {{ store.count }}</h1>
  </div>
  
  <div @click="store.increment">
    +1
  </div>

  <div @click="() => console.log(store.doubleCount)">
    ×2
  </div>

</template>

<script lang="ts" setup>
definePageMeta({
  layout: "empty"
})

const store = useCounterStore();

</script>

<style lang="scss">
  
</style>