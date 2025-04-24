<template>
  <div class="sign-in-code-view form-bg">
    <!-- 验证码登录 -->
    <FormTitle title="登录" sub="Sign in and getting started"></FormTitle>
    <a-form
      :model="formData"
      layout="vertical"
      class="form"
      :rules="rules"
      @submit="handleSubmit"
    >
      <a-form-item
        :field="keys.phone"
        v-bind="formItemArres"
        :validate-status="formStatus[keys.phone].status"
      >
        <FormItemLabel :error="formStatus[keys.phone].message">
          账号
        </FormItemLabel>
        <FormInput
          allow-clear
          v-model="formData[keys.phone]"
          placeholder="请输入账号"
        />
      </a-form-item>
      <a-form-item
        :field="keys.code"
        v-bind="formItemArres"
        :validate-status="formStatus[keys.code].status"
      >
        <FormItemLabel :error="formStatus[keys.code].message">
          验证码
        </FormItemLabel>
        <FormInput
          allow-clear
          v-model="formData[keys.code]"
          placeholder="请输入验证码"
        >
          <template #suffix>
            <CodeButton></CodeButton>
          </template>
        </FormInput>
      </a-form-item>
      <HandlerToggle></HandlerToggle>
      <a-form-item no-style>
        <a-button class="submit" html-type="submit" type="primary" long>
          登录
        </a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import FormTitle from "./components/form-title.vue";
import FormItemLabel from "./components/form-item-label.vue";
import HandlerToggle from "./components/handler-toggle.vue";
import FormInput from "./components/form-input.vue";
import CodeButton from "./components/code-button.vue";
import { formItemArres } from "./modules/form-item.js";
const keys = {
  phone: "username",
  code: "password"
};

const formData = reactive({
  [keys.phone]: "",
  [keys.code]: ""
});
const formStatus = reactive({
  [keys.phone]: {
    status: "",
    message: ""
  },
  [keys.code]: {
    status: "",
    message: ""
  }
});

function handleSubmit({ values, errors }) {
  Object.keys(formStatus).forEach((key) =>
    Object.assign(formStatus[key], { status: "", message: "" })
  );
  if (errors) {
    Object.keys(errors).forEach((key) => {
      const item = formStatus[key];
      item.status = "error";
      item.message = errors[key].message;
    });
    return;
  }

  const params = toRaw(values);
  console.log(params);
}

const rules = {
  [keys.phone]: [{ required: true, message: "请输入账号" }],
  [keys.code]: [{ required: true, message: "请输入验证码" }]
};
</script>

<style lang="less" scoped>
.sign-in-code-view {
  .form {
    margin-top: 16px;

    .submit {
      // height: 60px;
      height: 72px;
      border-radius: 10px;
      font-size: 18px;
      letter-spacing: 4px;
      font-weight: 600;
    }
  }
}
</style>
