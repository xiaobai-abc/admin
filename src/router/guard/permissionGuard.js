import { BASEHOE } from "@/config.js";
import { useUserStore } from "@/stores/modules/user.js";
import { usePermissionStore } from "@/stores/modules/permission.js";
import { NOTFOUND_NAME } from "@/router/constant.js";
import { PAGE_NOT_FOUND_ROUTE } from "@/router/routes/basic.js";

const whiteRoute = ["/login", "/test", "/test/1", "/test/other"];

// 设置路由
export async function createPermissionGuard(router) {
  const permissionStore = usePermissionStore();

  router.beforeEach(async (to, from, next) => {
    // debugger;
    const userStore = useUserStore();
    const token = userStore.getToken();

    console.log(typeof token, to.path, userStore.lastUpdateTime);

    if (whiteRoute.includes(to.path)) {
      if (to.path === "/login" && token) {
        try {
          await userStore.getUserInfoAction();
          next({ path: BASEHOE, replace: true });
        } catch (error) {}
        return;
      }

      // else {
      userStore.lastUpdateTime = new Date().getTime();
      next();
      return;
      // }

      // if (!token && to.path !== "/login") {
      //   next({ path: "/login", replace: true });
      //   return;
      //   //  这里如果需要 在登录页面跳转到 指定页
      // }
    }
    // debugger;
    if (!token) {
      if (to.meta.ignore) {
        next();
        return;
      }
      next({ path: "/login", replace: true, query: { ...to.query } });
      return;
    }

    // Jump to the 404 page after processing the login
    if (
      from.path === "/login" &&
      to.name === NOTFOUND_NAME &&
      to.fullPath !== BASEHOE
    ) {
      console.log("base");
      next(BASEHOE);
      return;
    }

    // get userinfo while last fetch time is empty
    if (userStore.getLastUpdateTime === 0) {
      try {
        await userStore.getUserInfoAction();
      } catch (error) {
        console.log("awite error >>>> ", error);
        // // userStore.clearToken();
        userStore.setUserInfo(null);
        next({ path: "/login", replace: true });
        return;
      }
    }

    if (permissionStore.getDynamicAddedRoute) {
      next();
      return;
    }

    const routes = permissionStore.buildRoutesAction();

    routes.forEach((route) => {
      router.addRoute(route);
    });

    router.addRoute(PAGE_NOT_FOUND_ROUTE);

    permissionStore.setDynamicAddedRoute(true);

    if (to.name === NOTFOUND_NAME) {
      // 动态添加路由后，此处应当重定向到fullPath，否则会加载404页面内容
      console.log("重定向", to.fullPath);
      next({ path: to.fullPath, replace: true, query: to.query });
    } else {
      next({
        path: to.fullPath,
        replace: true,
        meta: to.meta,
        query: to.query
      });
    }
  });
}
