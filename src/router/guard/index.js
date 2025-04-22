import { createPermissionGuard } from "./permissionGuard";
import nProgress from "nprogress";
import { useThemeStore } from "@/stores/modules/theme.js";
import { useTabBarStore } from "@/stores/modules/tab-bar";

export function setupRouterGuard(router) {
  // 动态添加路由
  createPermissionGuard(router);
  createPageGuard(router); //注册路由守卫
}

function createPageGuard(router) {
  // const loadedPageMap = new Map();

  router.beforeEach(async (to) => {
    const store = useThemeStore();
    const tabBarStore = useTabBarStore();
    if (store.nProgressShow) {
      nProgress.start();
    }
    tabBarStore.updateTabList(to);
    return true;
  });

  router.afterEach((to) => {
    nProgress.done();
  });
}
