<template>
  <div class="form-label">
    <slot></slot>
    <transition name="form-blink" appear>
      <div class="error-info" v-if="error" role="alert">{{ error }}</div>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
const props = defineProps({
  error: String
});
</script>

<style lang="less" scoped>
.form-label {
  color: #828282;
  font-size: 16px;
  font-style: normal;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px 16px;
  .error-info {
    color: #eb5757;
    font-size: 16px;
  }
}
</style>
