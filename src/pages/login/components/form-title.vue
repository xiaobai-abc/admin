<template>
  <div class="title">
    <span class="te">{{ title }}</span>
    <span class="sb">{{ sub }}</span>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
const props = defineProps({
  title: String,
  sub: String
});
</script>

<style lang="less" scoped>
.title {
  display: flex;
  align-items: center;
  .te {
    color: #333;
    font-size: 26px;
    font-style: normal;
    font-weight: 700;
    margin-right: 20px;
  }
  .sb {
    color: #828282;
    font-size: 16px;
    font-style: normal;
    font-weight: 500;
  }
}
</style>
