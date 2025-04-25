<template>
  <FormItem :rules="rules" :field="field">
    <ArcoInput
      class="ms-input"
      :readonly="readonly"
      :disabled="disabled"
      :placeholder="hintLabel"
      :model-value="modelValue"
      v-bind="$attrs"
      @change="(e) => onInputChange(e, $attrs.field)"
      @update:modelValue="onUpdateModelValue"
    >
    </ArcoInput>

    <template #label>
      <template v-if="$slots.label">
        <component :is="$slots.label"> </component>
      </template>
      <template v-else>{{ label }}</template>
    </template>
  </FormItem>
</template>

<script setup>
import { ref, reactive } from "vue";
import FormItem from "./FormItem.vue";
import { requiredRules } from "./rules";
import { Input as ArcoInput } from "@arco-design/web-vue";
import { useForm } from "./hooks/useForm";

const props = defineProps({
  field: String,
  label: String,
  placeholder: String,
  readonly: Boolean,
  disabled: Boolean,
  modelValue: String
});
const emits = defineEmits(["update:modelValue"]);
const { validateFields } = useForm();

const hintLabel = (() => {
  if (props.readonly) return "未填写" + props.label;
  return props.placeholder || "请输入" + props.label;
})();
const rules = requiredRules(hintLabel);

function onInputChange(e, field) {
  validateFields(field);
}

function onUpdateModelValue(ev) {
  if (!props.readonly) {
    emits("update:modelValue", ev);
  }
}
</script>

<style lang="less" scoped></style>
