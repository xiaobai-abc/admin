<template>
  <!-- 搜索组 -->
  <a-button-group style="flex: 1">
    <a-button style="flex: 1; justify-content: flex-start; cursor: auto">
      <slot></slot>
    </a-button>
    <a-button style="width: 20%" type="primary" @click="emits('click')">
      <template #icon>
        <icon-more />
      </template>
    </a-button>
  </a-button-group>
</template>

<script setup>
import {} from "vue";
const emits = defineEmits(["click"]);
</script>

<style lang="less" scoped></style>
