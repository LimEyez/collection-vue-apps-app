<template>
  <div @click="router.back()">< Вернуться</div>
  <slot />
</template>

<script lang="ts" setup>
import { useRouter } from "vue-router";
const router = useRouter();
</script>
