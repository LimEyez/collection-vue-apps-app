<template>
  <div class="switch" id="theme-switcher" @click="switchTheme">
    <div :class="'switch-bg ' + (lightTheme ? 'left' : 'right')" />
    <Icon
      :class="'icon left ' + (lightTheme ? 'iconColor' : '')"
      name="mdi:brightness-7"
    />
    <Icon
      :class="'icon right ' + (!lightTheme ? 'iconColor' : '')"
      name="mdi:brightness-2"
    />
  </div>
</template>

<script setup lang="ts">
import "~/assets/css/main.scss";
const colorMode = useColorMode();
const lightTheme = ref(colorMode.value === "light" ? true : false);



//Функция изменения статуса светлой темы
const switchTheme = () => {
  lightTheme.value = !lightTheme.value;
  colorMode.preference = lightTheme.value ? "light" : "dark";
};
</script>

<style lang="scss" scoped>
.switch {
    width: 5rem;
    height: 2.5rem;

    overflow: hidden;
    position: relative;

    box-sizing: border-box;

    background-color: rgba(255, 255, 255, 0.19);

    outline-color: rgba(255, 255, 255, 0.331);
    outline-width: 0.0625rem;
    outline-style: solid;

    backdrop-filter: blur(50px);

    box-shadow: 0 0.0625rem 0.375rem 0 #0000001f;

    border-radius: 1.5625rem;
}

.switch * {
  top: 50%;

  position: absolute;

  transform: translate(-50%, -50%);

}

.switch-bg {
  width: 2.3rem;
  height: 2.3rem;

  border-radius: 1.5625rem;

  background-color: rgba(var(--base-color-rgb),0.4);

  backdrop-filter: blur(30px);

  transition: left 100ms linear;
}

.left {
  left: 25%;
}

.right {
  left: 75%;
}

.icon {
  width: 2rem;
  height: 2rem;

  background-color: rgba(var(--base-color-rgb),0.3);

  position: absolute;
}

.iconColor {
  background-color: rgba(var(--second-color-rgb),0.8);
}
</style>
