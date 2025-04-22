<template>
  <div
    class="content enter-x"
    :style="{ '--ry': ry + 'deg', '--rx': rx + 'deg' }"
  >
    <img
      class="login-img"
      src="@/assets/login_img.png"
      alt="后台总管理系统"
      title="觅视科技"
      @mousemove="onImgMouseMove"
      @mouseleave="onImgMouseLeave"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
const rx = ref(0);
const ry = ref(0);

function getRotateDeg(range, value, length) {
  return (value / length) * (range[1] - range[0]) + range[0];
}
const range = [-10, 10];
function onImgMouseMove(e) {
  const { offsetX, offsetY, target } = e;
  target.style.transition = "none";
  ry.value = -getRotateDeg(range, offsetX, target.offsetWidth);
  rx.value = getRotateDeg(range, offsetY, target.offsetHeight);
}
function onImgMouseLeave(e) {
  const { target } = e;
  target.style.transition = "all 0.3s";
  rx.value = 0;
  ry.value = 0;
}
</script>

<style lang="less" scoped>
.content {
  position: absolute;
  inset: 0 0 0 0;
  margin: auto;
  width: fit-content;
  height: fit-content;
  text-align: center;
}
.login-img {
  max-width: 610px;
  max-height: 890px;
  width: 30vw;
  min-width: 440px;
  transform: perspective(800px) rotateY(var(--ry, 0deg))
    rotateX(var(--rx, 0deg));
}
</style>
