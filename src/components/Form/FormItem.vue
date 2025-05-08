<template>
  <ArcoFormItem no-style>
    <div class="ms-form-item">
      <FormLabel :error="errorsStr" :rules="$attrs.rules">
        <slot name="label"></slot>
      </FormLabel>
      <slot></slot>
    </div>
  </ArcoFormItem>
</template>

<script setup>
import { ref, reactive, computed, useAttrs } from "vue";
import FormLabel from "./FormLabel.vue";
import { FormItem as ArcoFormItem } from "@arco-design/web-vue";
import { useForm } from "./hooks/useForm";
const attrs = useAttrs();
const { errors } = useForm();
// 提示错误的信息
const errorsStr = computed(() => {
  const er = errors.value || {};
  const evRules = er[attrs.field];
  if (!evRules) return "";
  return evRules.message;
});
</script>

<style lang="less" scoped>
.ms-form-item {
  border-radius: 5px;
}
</style>
