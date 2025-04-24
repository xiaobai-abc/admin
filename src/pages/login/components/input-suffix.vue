<template>
  <div class="suffix">
    <!-- 输入框的后缀 -->
    <i
      v-if="password"
      class="iconfont icon"
      :class="[visibility ? 'icon-eye-off' : 'icon-eye-on']"
      @click="onEye"
    ></i>
    <i
      class="iconfont icon-arrow-close icon arco-input-clear-btn"
      @click="onClear"
    ></i>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
const emits = defineEmits(["hand"]);
const props = defineProps({
  password: {
    type: Boolean,
    defalut: false
  },

  visibility: {
    type: Boolean,
    defalut: false
  }
});

// 点击眼睛
function onEye() {
  emits("hand", "eye", !props.visibility);
}
function onClear() {
  emits("hand", "clear");
}
</script>

<style lang="less" scoped>
.suffix {
  display: flex;
  align-items: center;
  .icon {
    cursor: pointer;
    color: #bdbdbd;
    font-size: 20px;
  }
  .icon-eye-on {
    margin-right: 12px;
    font-size: 24px;
  }
}
</style>
