<template>
  <span
    @click="startCount"
    class="get-code-btn"
    :class="{
      disabled: isCounting
    }"
  >
    <RB v-if="isCounting" :count="count"></RB>
    <template v-else>获取验证码</template>
  </span>
</template>

<script setup>
import { ref, onUnmounted, h } from "vue";

const emits = defineEmits(["getCode"]);
const count = ref(60); // 倒计时秒数
const isCounting = ref(false);
let timer = null;

function startCount() {
  if (isCounting.value) return;
  isCounting.value = true;
  count.value = 60;
  timer = setInterval(() => {
    count.value--;
    if (count.value <= 0) {
      clearInterval(timer);
      timer = null;
      isCounting.value = false;
    }
  }, 1000);

  emits("getCode");
}

const RB = ({ count }) => ["重新获取", h("span", {}, `(${count})`)];

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<style lang="less" scoped>
.get-code-btn {
  color: #0054f7;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  &.disabled {
    color: #828282;
    font-size: 18px;
    font-weight: 500;
    cursor: not-allowed;
    :deep(span) {
      font-family: al_light;
      color: #bdbdbd;
      font-weight: 500;
    }
  }
}
</style>
