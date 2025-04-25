<template>
  <a-form-item class="ms-form-item" :field="field" :label="label">
    <a-select
      class="ms-select"
      :placeholder="hintLabel"
      v-bind="$attrs"
    ></a-select>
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
  return "请选择" + props.label;
})();
</script>

<style lang="less" scoped></style>
