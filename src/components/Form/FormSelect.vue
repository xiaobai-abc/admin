<template>
  <FormItem :rules="rules" :field="field">
    <ArcoInput
      v-if="readonly"
      class="ms-input"
      readonly
      :model-value="modelValue"
    >
    </ArcoInput>
    <!-- @update:modelValue="onUpdateModelValue" -->

    <ArcoSelect
      class="ms-select"
      :disabled="disabled"
      :placeholder="hintLabel"
      :model-value="modelValue"
      :options="options"
      v-bind="$attrs"
      @change="(e) => onSelectChange(e, $attrs.field)"
      @update:modelValue="onUpdateModelValue"
    >
      <slot></slot>
    </ArcoSelect>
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
import { Select as ArcoSelect, Input as ArcoInput } from "@arco-design/web-vue";
import { useForm } from "./hooks/useForm";

const props = defineProps({
  field: String,
  label: String,
  placeholder: String,
  readonly: Boolean,
  disabled: Boolean,
  modelValue: [String, Number, Boolean, Object, Array],
  options: Array
});
const emits = defineEmits(["update:modelValue"]);
const { validateFields } = useForm();
const hintLabel = (() => {
  if (props.readonly) return "未选择" + props.label;
  return props.placeholder || "请选择" + props.label;
})();
const rules = requiredRules(hintLabel);
function onSelectChange(e, field) {
  // if (!props.readonly) emits("update:modelValue", String(e));
  validateFields(field);
}
function onUpdateModelValue(ev) {
  if (!props.readonly) {
    emits("update:modelValue", ev);
  }
}
</script>

<style lang="less" scoped></style>
