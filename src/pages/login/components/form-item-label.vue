<template>
  <div class="form-label">
    <slot></slot>
    <div class="error-info">错误xxxxx</div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
</script>

<style lang="less" scoped>
.form-label {
  color: #828282;
  font-size: 14px;
  font-style: normal;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px 16px;
  .error-info {
    color: #eb5757;
    font-size: 14px;
  }
}
</style>
