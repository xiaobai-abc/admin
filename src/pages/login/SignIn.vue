<template>
  <div class="sign-in-view form-bg">
    <!-- 登录 -->
    <FormTitle title="登录" sub="Sign in and getting started"></FormTitle>
    <a-form
      :model="formData"
      layout="vertical"
      class="form"
      :rules="rules"
      @submit="handleSubmit"
    >
      <a-form-item
        :field="keys.username"
        v-bind="formItemArres"
        :validate-status="formStatus[keys.username].status"
      >
        <FormItemLabel :error="formStatus[keys.username].message">
          账号
        </FormItemLabel>
        <FormInput
          allow-clear
          v-model="formData[keys.username]"
          placeholder="请输入账号"
        ></FormInput>
      </a-form-item>
      <a-form-item
        :field="keys.password"
        v-bind="formItemArres"
        :validate-status="formStatus[keys.password].status"
      >
        <FormItemLabel :error="formStatus[keys.password].message">
          密码
        </FormItemLabel>
        <FormInput
          password
          v-model="formData[keys.password]"
          v-model:visibility="visibility"
          placeholder="请输入密码"
          :invisible-button="false"
        >
          <template #suffix>
            <InputSuffix :visibility="visibility"></InputSuffix>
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
import { ref, reactive, toRaw } from "vue";
import FormTitle from "./components/form-title.vue";
import FormItemLabel from "./components/form-item-label.vue";
import HandlerToggle from "./components/handler-toggle.vue";
import FormInput from "./components/form-input.vue";
import InputSuffix from "./components/input-suffix.vue";
import { formItemArres } from "./modules/form-item.js";

const keys = {
  username: "username",
  password: "password"
};

const formData = reactive({
  [keys.username]: "admin",
  [keys.password]: "123456"
});
const visibility = ref(false);
const formStatus = reactive({
  [keys.username]: {
    status: "",
    message: ""
  },
  [keys.password]: {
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
  [keys.username]: [{ required: true, message: "请先输入账号!" }],
  [keys.password]: [{ required: true, message: "请输入密码!" }]
};
</script>

<style lang="less" scoped>
.sign-in-view {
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
