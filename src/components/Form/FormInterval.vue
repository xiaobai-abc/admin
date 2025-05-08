<template>
  <FormItem :rules="rules" :field="field">
    <div class="interval-view">
      <ArcoInputNumber
        class="ms-input"
        :min="1"
        hide-button
        v-model="minValue"
        :readonly="readonly"
        :disabled="disabled"
        v-bind="$attrs"
        placeholder="请输入最低值"
        @change="onInputChange"
      ></ArcoInputNumber>
      <span class="w"></span>
      <ArcoInputNumber
        class="ms-input"
        :min="1"
        hide-button
        v-model="maxValue"
        :readonly="readonly"
        :disabled="disabled"
        v-bind="$attrs"
        placeholder="请输入最高值"
        @change="onInputChange"
      ></ArcoInputNumber>
    </div>

    <template #label>
      <component v-if="$slots.label" :is="$slots.label"></component>
      <span v-else>{{ label }}</span>
    </template>
  </FormItem>
</template>

<script setup>
import { ref, reactive, computed } from "vue";
import FormItem from "./FormItem.vue";
import { InputNumber as ArcoInputNumber } from "@arco-design/web-vue";
import { useForm } from "./hooks/useForm";

// 用于区间
const props = defineProps({
  field: String,
  label: String,
  placeholder: String,
  readonly: Boolean,
  disabled: Boolean,
  modelValue: {
    type: Array,
    default: () => []
  }
});
const emits = defineEmits(["update:modelValue"]);
const { validateFields } = useForm();

const minValue = computed({
  set(v) {
    emits("update:modelValue", [v, props.modelValue[1]]);
  },
  get() {
    return props.modelValue[0];
  }
});
const maxValue = computed({
  set(v) {
    emits("update:modelValue", [props.modelValue[0], v]);
  },
  get() {
    return props.modelValue[1];
  }
});
function onInputChange(e) {
  validateFields(props.field);
}
const rules = [
  {
    required: true,
    validator: (value, callback) => {
      const [min, max] = value;
      if (!min && !max) return callback("请输入最低值和最高值");
      if (!min) return callback("请输入最低值");
      if (!max) return callback("请输入最高值");
      if (min > max) return callback("最高值不能小于最低值");
      callback();
    }
  }
];
</script>

<style lang="less" scoped>
.interval-view {
  display: flex;
  align-items: center;
  justify-content: space-between;
  .w {
    width: 24px;
    margin: 0 10px;
    height: 1px;
    background-color: #828282;
  }
}
</style>
