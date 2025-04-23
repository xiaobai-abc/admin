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
      <a-form-item field="username" v-bind="formItemArres">
        <FormItemLabel>账号</FormItemLabel>
        <a-input
          class="input"
          v-model="formData.username"
          placeholder="请输入账号"
        />
      </a-form-item>
      <a-form-item field="password" v-bind="formItemArres">
        <FormItemLabel>密码</FormItemLabel>
        <a-input
          class="input"
          v-model="formData.password"
          placeholder="请输入密码"
        />
      </a-form-item>
      <a-form-item no-style> <HandlerToggle></HandlerToggle> </a-form-item>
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
import { formItemArres } from "./modules/form-item.js";
const formData = reactive({
  username: "",
  password: ""
});

function handleSubmit({ values, errors }) {
  console.log(values, errors);
}

const rules = {
  username: [{ required: true, message: "请输入账号" }],
  password: [{ required: true, message: "请输入密码" }]
};
</script>

<style lang="less" scoped>
.sign-in-view {
  .form {
    margin-top: 16px;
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
    }
    .arco-input-wrapper.arco-input-focus,
    .arco-input-wrapper:focus-within {
      border-color: rgb(var(--primary-6));
    }
    .submit {
      // height: 60px;
      height: 72px;
      border-radius: 10px;
      font-size: 16px;
      letter-spacing: 4px;
    }
  }
}
</style>
