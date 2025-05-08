<template>
  <div class="grid-content">
    <h5 v-if="title">
      <slot name="title">{{ title || "标题" }}</slot>
    </h5>
    <div
      v-if="$slots.default"
      :class="{
        content: !noStyle
      }"
      :style="contentStyle"
    >
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
const props = defineProps({
  title: String,
  noStyle: {
    type: Boolean,
    default: false
  },
  min: String,
  contentStyle: {
    type: Object,
    default: () => ({})
  }
});

const contentStyle = computed(() => {
  const style = props.contentStyle || {};
  return {
    "--min": props.min,
    ...style
  };
});
</script>

<style lang="less" scoped>
.grid-content {
  --min: 400px;
  margin-bottom: 20px;
  h5 {
    font-size: var(--font-size-1);
    font-weight: 500;
    color: var(--color-3);
    padding-bottom: 24px;
  }
  .content {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(var(--min), 1fr));
    column-gap: 32px;
    row-gap: 24px;
    align-items: start;
    align-content: flex-start;
  }
}
</style>
