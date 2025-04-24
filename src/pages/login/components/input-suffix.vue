<template>
  <div class="suffix">
    <!-- 输入框的后缀 -->
    <i
      class="iconfont icon"
      :class="[visibility ? 'icon-eye-off' : 'icon-eye-on']"
    ></i>
    <i class="iconfont icon-arrow-close icon"></i>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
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
