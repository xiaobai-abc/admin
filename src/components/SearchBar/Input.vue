<template>
  <a-form-item class="ms-form-item" :field="field" :label="label">
    <a-input
      class="ms-input"
      :placeholder="hintLabel"
      v-bind="$attrs"
    ></a-input>
  </a-form-item>
</template>

<script setup>
import { ref, reactive } from "vue";
defineOptions({
  inheritAttrs: false
});
const props = defineProps({
  field: String,
  label: String
});

const hintLabel = (() => {
  return "请输入" + props.label;
})();
</script>

<style lang="less" scoped></style>
