<template>
  <div class="title-bar">
    <h5 v-if="title">
      <slot name="title">{{ title }}</slot>
    </h5>
    <slot name="handler"></slot>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
const props = defineProps({
  title: String
});
</script>

<style lang="less" scoped>
.title-bar {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  align-items: center;
  h5 {
    font-size: var(--font-size);
    font-weight: 500;
    color: var(--color-2);
  }
}
</style>
