<template>
  <div class="contentContainerBubble">
    <svg xmlns="http://www.w3.org/2000/svg" version="1.1">
      <defs>
        <filter id="goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
    </svg>
    <div
      v-for="(bubble, index) in bubbles"
      :key="index"
      :class="'gradient bubble-gradient-' + index"
    />
  </div>
</template>

<script setup lang="ts">
//Рандомайзер
const getRandomNumber = (min: number, max: number): number => {
  return Math.random() * (max - min) + min;
};

const bubbles = Array(8)
  .fill(null)
  .map(() => ({
    time: `${getRandomNumber(20, 45)}s`,
    positions: [
      {
        x: `calc(${getRandomNumber(0, 100)}% - var(--size-circle))`,
        y: `${getRandomNumber(100, 150)}%`,
      },
      {
        x: `${getRandomNumber(0, 100)}%`,
        y: `calc(${getRandomNumber(-30, 0)}% - var(--size-circle))`,
      },
    ],
    colors: [
      "rgba(var(--gradient-color2), 0.8)",
      "rgba(var(--gradient-color1), 0)",
    ],
  }));

onMounted(() => {
  bubbles.forEach((bubble, index) =>
    createAnimationAndBubbleSettings(index, bubble.time, bubble.positions)
  );
});

//Создаю классы и анимации для каждого bubble
const createAnimationAndBubbleSettings = (
  id: number,
  time: string,
  positions: { x: string | null | undefined; y: string | null | undefined }[]
) => {
  const style = document.createElement("style");
  style.innerHTML = `
  @keyframes animation-bubble-${id} {
    ${positions
      .map(
        (position, index) =>
          `${(index / (positions.length - 1)) * 100}% {
            left: ${position.x ?? "0"}; 
            top: ${position.y ?? "0"}
          }`
      )
      .join("\n")}
    }

    
    .bubble-gradient-${id} {
        animation: animation-bubble-${id} ${time} linear infinite;
        animation-delay: -${id * 2}s;
    `;
  document.head.appendChild(style);
};
</script>

<style lang="scss" scoped>
.contentContainerBubble {
  min-width: 100%;
  min-height: 100%;

  position: absolute;

  z-index: -1000;

  overflow: hidden;

  filter: url(#goo) blur(20px);
}

.gradient {
  --size-circle: 600px;

  width: var(--size-circle);
  height: var(--size-circle);

  border-radius: 100%;

  position: absolute;
  top: calc(50% - var(--size-circle) / 2);
  left: calc(50% - var(--size-circle) / 2);
  background: radial-gradient(
    rgba(var(--gradient-color1), 0.8) 15%,
    rgba(var(--gradient-color2), 0.8) 50%,
    rgba(var(--gradient-color2), 0) 75%
  );

  mix-blend-mode: lighten;
}

.g1 {
  animation: moveInHorizontal 20s linear infinite;
}
.g2 {
  transform-origin: 50px 50px;
  animation: moveInHorizontal 20s linear infinite;
}
</style>
