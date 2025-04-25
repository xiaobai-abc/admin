<template>
  <ArcoForm layout="vertical" ref="formRef">
    <slot></slot>
  </ArcoForm>
</template>

<script setup>
import { ref, reactive, provide } from "vue";
import { Form as ArcoForm } from "@arco-design/web-vue";
const formRef = ref();
const mergedErrors = ref({});
provide("errors", mergedErrors);
provide("formRef", formRef);
provide("validate", handValidate);
provide("validateFields", validateFields);

// 验证部分字段
function validateFields(fields) {
  if (!formRef.value) return;
  return formRef.value.validateField(fields, (errors = {}) => {
    // delete mergedErrors.value[fields];
    mergedErrors.value[fields] = errors[fields];
  });
}

function handValidate() {
  if (!formRef.value) return;
  return formRef.value.validate((errors) => {
    console.log("errors", errors);
    mergedErrors.value = errors;
  });
}

defineExpose({
  validate: handValidate
});
</script>

<style lang="less" scoped></style>
