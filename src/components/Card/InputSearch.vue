<template>
  <a-input class="input" :model-value="label" readonly v-if="readonly">
  </a-input>

  <a-input-search
    v-else
    class="input"
    :model-value="label"
    v-bind="$attrs"
  ></a-input-search>
</template>

<script setup>
import { ref, useAttrs } from "vue";

const props = defineProps({
  readonly: { type: Boolean, default: false },
  label: { type: String, default: "" }
});
</script>

<style lang="less" scoped></style>
