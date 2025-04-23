<template>
  <div class="handler-view">
    <!-- 切换登录 验证码 注册 -->
    <span class="tt" @click="onHnalder(key)" v-for="key in map[active]">
      {{ info[key] }}
    </span>
  </div>
</template>

<script setup>
import { ref, reactive, inject } from "vue";
const active = inject("active");
const handler = inject("handler");
const info = {
  signIn: "账号密码登录",
  signInCode: "验证码登录",
  signUp: "注册",
  resetPassword: "忘记密码"
};
const map = {
  signIn: ["signInCode", "resetPassword"],
  signInCode: ["signIn"]
};

function onHnalder(key) {
  console.log(key);
  switch (key) {
    case "signInCode":
      handler.toSignInCode();
      break;
    case "resetPassword":
      handler.toResetPassword();
      break;
    case "signIn":
      handler.toSignIn();
      break;
  }
}
</script>

<style lang="less" scoped>
.handler-view {
  padding: 26px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  .tt {
    cursor: pointer;
    color: #828282;
    font-size: 18px;
  }
}
</style>
