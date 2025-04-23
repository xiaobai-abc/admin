<template>
  <div class="login-page">
    <CardContent></CardContent>
    <div class="content">
      <transition name="scale" appear>
        <component :is="formMap[active]"></component>
      </transition>
    </div>
    <div class="visitor">
      <!-- 游客 -->
      <a-button @click="onGuest">游客登录</a-button>
    </div>
  </div>
</template>

<script setup>
import { provide, ref } from "vue";
import CardContent from "./components/card-content.vue";
import SignIn from "./SignIn.vue";
import SignUp from "./SignUp.vue";
import ResetPassword from "./ResetPassword.vue";
import SignInCode from "./SignInCode.vue";
import { useUserStore } from "../../stores/modules/user";

const userStore = useUserStore();

const formMap = {
  signIn: SignIn, // 登录
  signInCode: SignInCode, // 验证码
  signUp: SignUp, // 注册
  resetPassword: ResetPassword, // 重置密码
  signUpResult: () => import("./SignUpResult.vue")
};
const active = ref("signIn");

provide("handler", {
  toSignIn: () => {
    active.value = "signIn";
  },
  toSignInCode: () => {
    active.value = "signInCode";
  },
  toSignUp: () => {
    active.value = "signUp";
  },
  toResetPassword: () => {
    active.value = "resetPassword";
  }
});
provide("active", active);
provide("typeMap", {
  signIn: "登录",
  signInCode: "验证码登录",
  signUp: "注册",
  resetPassword: "忘记密码"
});

function onGuest() {
  userStore.visitorLogin();
}
</script>

<style lang="less" scoped>
.visitor {
  position: fixed;
  right: 32px;
  bottom: 32px;
}
.login-page {
  background-color: #f4f6f6;
  height: 100vh;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;
  .content {
    width: 550px;
    height: 100%;

    .form-bg {
      width: 550px;
      border-radius: 20px;
      background: #fff;
      box-shadow: 0px 4px 40px 20px rgba(0, 0, 0, 0.04);
      padding: 44px 40px;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      &.scale-enter-from,
      &.scale-leave-to {
        transform: translateY(-50%) scale(0.9);
      }
    }
  }
}
</style>
