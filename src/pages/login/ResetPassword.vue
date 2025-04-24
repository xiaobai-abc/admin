<template>
  <div class="sign-in-view form-bg">
    <!-- 找回密码 -->
    <FormTitle title="找回密码" sub="Retrieve password"></FormTitle>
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
        <FormInput
          v-model="formData[keys.username]"
          placeholder="请输入您的账号"
        />
      </a-form-item>
      <a-form-item
        :field="keys.code"
        v-bind="formItemArres"
        :validate-status="formStatus[keys.code].status"
      >
        <FormInput v-model="formData[keys.code]" placeholder="请输入验证码">
          <template #suffix>
            <CodeButton></CodeButton>
          </template>
        </FormInput>
      </a-form-item>
      <a-form-item
        :field="keys.password"
        v-bind="formItemArres"
        :validate-status="formStatus[keys.password].status"
      >
        <FormInput
          password
          v-model="formData[keys.password]"
          placeholder="请输入您的密码"
        />
      </a-form-item>
      <a-form-item
        :field="keys.confirmPassword"
        v-bind="formItemArres"
        :validate-status="formStatus[keys.confirmPassword].status"
      >
        <FormInput
          password
          v-model="formData[keys.confirmPassword]"
          placeholder="请再次确认您的密码"
        />
      </a-form-item>
      <a-form-item no-style>
        <a-button class="submit" html-type="submit" type="primary" long>
          提交
        </a-button>
      </a-form-item>
    </a-form>
  </div>
</template>

<script setup>
import { ref, reactive, toRaw } from "vue";
import FormTitle from "./components/form-title.vue";
import CodeButton from "./components/code-button.vue";
import FormInput from "./components/form-input.vue";
import { formItemArres } from "./modules/form-item.js";

const keys = {
  username: "username",
  code: "code",
  password: "password",
  confirmPassword: "confirmPassword"
};

const formData = reactive({
  [keys.username]: "admin",
  [keys.code]: "",
  [keys.password]: "",
  [keys.confirmPassword]: ""
});
const formStatus = reactive(
  (function () {
    const result = {};
    Object.keys(formData).forEach((key) => {
      result[key] = {
        status: "",
        message: ""
      };
    });
    return result;
  })()
);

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
  [keys.code]: [{ required: true, message: "请输入密码!" }],
  [keys.password]: [{ required: true, message: "请输入您的密码!" }],
  [keys.confirmPassword]: [
    { required: true, message: "请再次确认密码!" },
    {
      validator: (value, callback) => {
        if (value !== formData[keys.password]) {
          callback("两次密码不一致");
          return;
        }
        callback();
      }
    }
  ]
};
</script>

<style lang="less" scoped>
.sign-in-view {
  .form {
    padding-top: 40px;
    .input {
      margin-bottom: 28px;
    }
    .submit {
      // height: 60px;
      height: 72px;
      border-radius: 10px;
      font-size: 18px;
      letter-spacing: 4px;
      margin-top: 10px;
      font-weight: 600;
    }
  }
}
</style>
