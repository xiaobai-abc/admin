<!-- 登录页面 -->
<template>
  <div class="login">
    <div class="left">
      <div class="contain">
        <img
          class="img -enter-x"
          src="@/assets/logo.png"
          alt="后台管理系统"
          title="觅视科技"
        />
        <p class="title -enter-x" style="margin-bottom: 40px">
          欢迎回到觅视科技后台管理系统
        </p>
        <!-- <p class="enTitle -enter-x">Sign up and get started</p> -->

        <a-form :model="loginForm" class="form" @submit="handleSubmit">
          <a-form-item
            class="formItem -enter-x"
            field="username"
            :rules="rules.username"
            :validate-trigger="['change', 'input']"
            hide-label
          >
            <a-input
              class="input"
              v-model="loginForm.username"
              size="large"
              placeholder="请输入您的账号"
              allow-clear
            >
              <template #prefix>
                <icon-user size="20" />
              </template>
            </a-input>
          </a-form-item>
          <a-form-item
            class="formItem -enter-x"
            field="password"
            :rules="rules.password"
            :validate-trigger="['change', 'input']"
            hide-label
          >
            <a-input-password
              class="input"
              v-model="loginForm.password"
              size="large"
              placeholder="请输入您的账号密码"
              allow-clear
            >
              <template #prefix>
                <icon-lock size="20" />
              </template>
            </a-input-password>
          </a-form-item>
          <!-- <a-form-item hide-label class="-enter-x">
            <p class="miniText">忘记账号/密码？</p>
          </a-form-item> -->
          <a-form-item hide-label class="-enter-x">
            <a-button
              class="submit"
              html-type="submit"
              type="primary"
              :loading="loginLoading"
              long
            >
              登录
            </a-button>
          </a-form-item>
        </a-form>
      </div>
      <p class="copyRight">&copy; 觅 视 科 技（大 连）有 限 公 司</p>
    </div>

    <div class="right">
      <CardContent></CardContent>
    </div>
  </div>
</template>

<script setup>
import { reactive, toRaw, ref } from "vue";
import { useRouter } from "vue-router";
import CardContent from "./CardContent.vue";
import { useUserStore } from "@/stores/modules/user.js"; 
const router = useRouter();
const store = useUserStore();
const loginLoading = ref(false); //登录加载
//表单
const loginForm = reactive({
  username: "admin",
  password: "123456"
});

const rules = {
  username: { required: true, message: "请输入账号" },
  password: { required: true, message: "请输入密码" }
};

//登录
const handleSubmit = (values, error) => {
  // console.log(values, error);
  if (!values.errors) {
    loginLoading.value = true;
    store.login(toRaw(loginForm)).finally((err) => {
      loginLoading.value = false;
    });

    // login(toRaw(loginForm))
    //   .then((data) => {
    //     userStore.setToken(data.token);
    //     userStore.lastUpdateTime = 0;
    //     router.replace("/");
    //   })
    //   .catch((err) => {
    //     Message("忘记账号密码请联系管理员找回!");
    //   })
    //   .finally(() => {
    //     loginLoading.value = false;
    //   });
  }
};

// 找回密码
function findpass() {}
</script>

<style lang="less" scoped>
.input {
  border-color: #bdbdbd;
  &.arco-input-error {
    border-color: #bdbdbd;
  }
}

.login {
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  display: flex;

  .left {
    flex: 1.25;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    align-items: center;
    background-color: var(--color-bg-1);
    .contain {
      .form {
        width: 500px;
      }
      .img {
        width: 158px;
      }
      .title {
        color: @textBoldColor;
        font-size: 16px;
        font-weight: 600;
        padding-top: 50px;
      }
      .enTitle {
        color: @textGrayColor;
        font-size: 14px;
        padding: 20px 0 40px 0;
      }
      .input {
        width: 540px;
        height: 50px;
        border-radius: 6px;
        background-color: transparent;
      }
      .miniText {
        color: @textBlueColor;
        margin-bottom: 20px;
        font-size: 14px;
      }
      .submit {
        height: 58px;
        border-radius: 12px;
        // background-color: #bdbdbd;
        color: #fff;
        font-size: 16px;
      }
    }
    .copyRight {
      color: #bdbdbd;
      font-size: 14px;
    }
  }
  .right {
    flex: 1;
    background: url("@/assets/login_bg.png") no-repeat;
    background-position: 0 0;
    background-color: #f8fbff;
    background-size: cover;
    position: relative;
  }
}
</style>
