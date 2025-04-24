<template>
  <div class="card">
    <!-- 卡片 -->
    <div class="cardHead">
      <h5>
        <slot name="title">{{ title || "标题" }}</slot>
      </h5>
      <slot name="handler"></slot>
    </div>
    <div
      v-if="$slots.default"
      :class="{
        cardContent: !noStyle
      }"
      :style="contentStyle"
    >
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
import {} from "vue";

const props = defineProps({
  title: String,
  noStyle: {
    type: Boolean,
    default: false
  },
  contentStyle: {
    type: Object,
    default: () => ({})
  }
});
</script>

<style lang="less" scoped>
.card {
  .cardHead {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
    align-items: center;
    h5 {
      font-size: 16px;
      font-weight: 500;
    }
  }
  .cardContent {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(352px, 1fr));
    column-gap: 70px;
    row-gap: 20px;
    align-items: start;
    align-content: flex-start;
    margin-bottom: 20px;
  }
  :deep(.input) {
    border: none;
    &.arco-input-focus {
      background-color: #f2f3f5;
    }
  }
}
</style>
