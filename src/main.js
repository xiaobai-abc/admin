import { createApp } from "vue";
import App from "./App.vue";
import { setupPlugin } from "./plugin";
import { setupRouter, router } from "@/router";
import { setupRouterGuard } from "@/router/guard";
import { setupStore } from "@/stores";
// import { setUpPackages } from "../packages";

import "@/styles/theme/index.less"; //主题颜色
import "@/styles/index.less";
// import "driver.js/dist/driver.css";

console.log("mode =>", __APP_ENV__);
console.log("version =>", __APP_VERSION__);
function bootstrap() {
  const app = createApp(App);

  setupStore(app); //注册pinia

  // 配置路由
  setupRouter(app);

  // 设置路由 路由守卫
  setupRouterGuard(router);

  //   setUpPackages(app);

  setupPlugin(app); //安装插件

  app.mount("#app");
}

bootstrap();
