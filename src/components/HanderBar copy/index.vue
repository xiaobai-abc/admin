<template>
  <Teleport to="body">
    <div class="handView">
      <!-- 页底部的操作按钮 -->
      <a-button v-if="resetButton" @click="emits('reset')">重置</a-button>
      <slot name="handler">
        <a-button :loading="loading" type="primary" @click="emits('submit')">
          提交
        </a-button>
      </slot>
    </div>
  </Teleport>
</template>

<script setup>
import {} from "vue";
defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  resetButton: {
    type: Boolean,
    default: false
  }
});
const emits = defineEmits(["reset", "submit"]);
</script>

<style lang="less" scoped>
.handView {
  background: #fff;
  box-shadow: 10px -3px 12px 0px rgba(0, 0, 0, 0.08);
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 99;
  // 更改包含块
  padding: 14px 40px;
  text-align: right;
  // width: calc(100% - 220px);
  width: 100%;
  animation: fade 0.3s;

  button {
    margin-left: 20px;
    border-radius: 4px;
    padding: 0 24px;
  }
}
</style>
