<template>
  <a-input v-if="!password" class="input">
    <template v-for="(item, key) in $slots" #[key]>
      <slot :name="key"></slot>
    </template>
    <template #suffix>
      <div class="suffix">
        <i
          v-if="$attrs.modelValue"
          @click="$emit('update:modelValue', '')"
          class="iconfont icon-arrow-close icon"
        ></i>
      </div>
    </template>
  </a-input>
  <a-input-password
    v-else
    class="input"
    :invisible-button="false"
    v-model:visibility="visibility"
  >
    <template v-for="(item, key) in $slots" #[key]>
      <slot :name="key"></slot>
    </template>
    <template #suffix>
      <div class="suffix">
        <!-- 输入框的后缀 -->
        <i
          v-if="$attrs.modelValue"
          class="iconfont icon-eye"
          :class="[visibility ? 'icon-eye-off' : 'icon-eye-on']"
          @click="visibility = !visibility"
        ></i>
        <i
          v-if="$attrs.modelValue"
          @click="$emit('update:modelValue', '')"
          class="iconfont icon-arrow-close icon"
        ></i>
      </div>
    </template>
  </a-input-password>
</template>

<script setup>
import { ref, reactive, h } from "vue";
const props = defineProps({
  password: {
    type: Boolean,
    default: false
  }
});
const visibility = ref(true);
</script>

<style lang="less" scoped>
.input {
  // height: 54px;
  height: 64px;
  border-radius: 10px;
  background-color: transparent;
  border-color: #bdbdbd;
  padding: 0 20px; 
  :deep(.arco-input) {
    font-size: 18px;
    padding: 0;
  }
  :deep(.arco-input::-ms-reveal) {
    display: none;
  }
  :deep(.arco-input::-ms-clear) {
    display: none;
  }
  :deep(.arco-input::-o-clear) {
    display: none;
  }
  :deep(.arco-input[type="password"]) {
    letter-spacing: 3px;
    font-size: 24px;
  }
  :deep(.arco-input[type="password"]:placeholder-shown) {
    letter-spacing: 0px;
    font-size: 18px;
  }

  :deep(.arco-input-clear-btn) {
    visibility: inherit;
    color: #fff;
    font-weight: 900;
  }
  &:not(.acco-input-focus) {
    :deep(.arco-input-icon-hover::before) {
      background-color: var(--color-fill-4);
    }
    :deep(.arco-icon-hover) {
      color: #fff;
    }
    :deep(.arco-icon-hover::before) {
      background-color: var(--color-fill-4);
    }
  }
}

.arco-input-wrapper.arco-input-focus,
.arco-input-wrapper:focus-within {
  border-color: rgb(var(--primary-6));
}
.arco-input-wrapper.arco-input-error,
.arco-input-wrapper.arco-input-error:focus-within {
  border-color: rgb(var(--danger-6));
}

.suffix {
  display: flex;
  align-items: center;
  .iconfont {
    cursor: pointer;
    color: #bdbdbd;
    font-size: 20px;
  }
  .icon-eye {
    margin-right: 12px;
    font-size: 24px;
  }
}
</style>
