<template>
  <div class="form-label">
    <label class="r">
      <slot></slot>
    </label>
    <transition name="form-blink" appear>
      <span class="error-info" v-if="error" role="alert">{{ error }}</span>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive, useSlots } from "vue";
import { useFormItem } from "@arco-design/web-vue";

const props = defineProps({
  error: String
});
// const { eventHandlers } = useFormItem();
// const slots = useSlots();
 
</script>

<style lang="less" scoped>
.form-label {
  font-style: normal;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 0 12px;
  padding-right: 12px;
  label {
    font-size: var(--font-size-1);
    color: #000;
    padding-left: 12px;
    &.r {
      padding-left: 0;
      &::before {
        content: "*";
        color: #eb5757;
        display: inline-block;
        margin-right: 4px;
        font-size: 16px;
      }
    }
  }

  .error-info {
    color: #eb5757;
    font-size: 16px;
  }
}
</style>
