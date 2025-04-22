<template>
  <div class="viewHover">
    <div class="ThemeConfig">
      <a-button v-for="item in config" :key="item.key" @click="handTheme(item)">
        {{ item.label }}
      </a-button>
      <a-button
        v-for="item in color"
        :type="store.themeColor == item.key ? 'primary' : 'secondary'"
        :key="item.key"
        @click="handColor(item)"
      >
        {{ item.text }}
      </a-button>
      <a-button @click="handTestPage">test_page</a-button>
      <a-button @click="$router.push('/info-message')">info message</a-button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useThemeStore } from "@/stores/modules/theme.js";
import { useRouter } from "vue-router";
const store = useThemeStore();
const router = useRouter();

const config = ref([
  {
    key: "light",
    label: "light",
    text: "明亮"
  },
  {
    key: "dark",
    label: "dark",
    text: "anhei"
  }
]);

const color = ref([
  {
    key: "",
    label: "",
    text: "常规"
  },
  {
    key: "green",
    label: "green",
    text: "绿色"
  }
]);

function handTheme({ key, label, text }) {
  store.setThemeMode(key);
}
function handColor({ key, label, text }) {
  store.setThemeColor(key);
}
// 前往测试页面
function handTestPage() {
  router.push("/test");
}
</script>

<style lang="less" scoped>
.viewHover {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  width: 40vw;
  z-index:1005;
  height: 15px;
  min-width: 386px;
  &:hover {
    .ThemeConfig {
      margin-top: -10px;
    }
  }
}
.ThemeConfig {
  background-color: var(--color-bg-5);
  padding: 10px;
  border-radius: 10px;
  margin: 0 auto;
  margin-top: -10px;
  padding-top: 20px;
  width: fit-content;
  display: flex;
  justify-content: center;
  box-shadow: 1px 1px 3px rgba(100, 100, 100, 0.2);
  margin-top: -56px;
  transition: all 0.25s;

  button {
    margin: 0 10px;
    // color: #242424;
  }
}
</style>
