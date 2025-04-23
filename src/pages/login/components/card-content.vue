<template>
  <div class="login-card">
    <img class="logo" src="@/assets/logo-info.svg" alt="觅视科技" />
    <h1 class="title">
      欢迎登录
      <br />
      淫羊藿育种育苗信息化管理系统
    </h1>
    <p class="info">
      在数字农业人工智能管理系统的支持下，将物联网采集的中药材育种生长监测要素进行综合判研，提取并数字化监测影响育种品质和产量的核心要素。
    </p>
    <div class="bar-view">
      <div class="head-view">
        <img
          class="head-img"
          v-for="path in userHead"
          :key="path"
          :src="path"
        />
      </div>
      <span class="tt">3k+用户的选择,期待您的加入</span>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";

const userHead = (function () {
  const modules = import.meta.glob("/public/user-head/*.{png,jpg,jpeg}");
  const filePaths = Object.keys(modules)
    .map((e) => e.replace("/public", ""))
    .sort((a, b) => getFileNameWithoutExt(b) - getFileNameWithoutExt(a));
  return filePaths;
})();
function getFileNameWithoutExt(path) {
  return (
    path
      .split("/")
      .pop()
      ?.replace(/\.(png|jpe?g)$/i, "") || ""
  );
}
</script>

<style lang="less" scoped>
.login-card {
  margin-right: 160px;
  width: 690px;
  .bar-view {
    display: flex;
    align-items: center;
    .head-view {
      flex: 0 1 auto;
      display: flex;
      align-items: center;
      overflow: hidden;
      margin-right: 10px;
      .head-img {
        flex: 0 0 auto;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 2px solid #f4f6f6;
        &:not(:first-child) {
          margin-left: -10px;
        }
      }
    }

    .tt {
      color: #4f4f4f;
      font-size: 18px;
      font-style: normal;
      font-weight: 400;
      line-height: 1.5;
      white-space: nowrap;
      font-family: "jinbuti";
    }
  }
  .title {
    color: #333;
    font-size: 38px;
    font-style: normal;
    font-weight: 900;
    line-height: 1.2;
    margin-top: 40px;
    margin-bottom: 24px;
    font-family: "jinbuti";
    font-weight: 400;
  }
  .info {
    color: #4f4f4f;
    font-size: 18px;
    font-style: normal;
    font-weight: 400;
    line-height: 1.5;
    margin-bottom: 50px;
    font-family: "jinbuti";
  }
}
</style>
