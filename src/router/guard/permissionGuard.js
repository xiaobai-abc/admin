import { BASEHOE } from "@/config.js";
import { useUserStore } from "@/stores/modules/user.js";
import { usePermissionStore } from "@/stores/modules/permission.js";
import { NOTFOUND_NAME } from "@/router/constant.js";
import { PAGE_NOT_FOUND_ROUTE } from "@/router/routes/basic.js";

// 白名单路由 - 不需要登录即可访问
const whiteRoutes = ["/login", "/test", "/test/1", "/test/other"];

/**
 * 创建权限守卫
 * @param {Object} router - Vue Router 实例
 */
// TODO 重写
export async function createPermissionGuard(router) {
  const permissionStore = usePermissionStore();
  
  router.beforeEach(async (to, from, next) => {
    const userStore = useUserStore();
    const token = userStore.getToken();
      console.log(router);
    // 处理白名单路由
    if (whiteRoutes.includes(to.path)) {
      // 已登录用户访问登录页，重定向到首页
      if (to.path === "/login" && token) {
        try {
          await userStore.getUserInfoAction();
          return next({ path: BASEHOE, replace: true });
        } catch (error) {
          console.error("获取用户信息失败", error);
          // 获取用户信息失败时继续访问登录页
        }
      }
      
      // 更新最后活动时间并允许访问白名单页面
      userStore.lastUpdateTime = new Date().getTime();
      return next();
    }
    
    // 处理未登录状态
    if (!token) {
      // 允许访问被标记为忽略权限检查的页面
      if (to.meta.ignore) {
        return next();
      }
      // 重定向到登录页并保留查询参数
      return next({ path: "/login", replace: true, query: { ...to.query } });
    }
    
    // 处理从登录页跳转到404页面的情况
    if (from.path === "/login" && to.name === NOTFOUND_NAME && to.fullPath !== BASEHOE) {
      return next(BASEHOE);
    }
    
    // 获取用户信息（如果尚未获取）
    if (userStore.getLastUpdateTime === 0) {
      try {
        await userStore.getUserInfoAction();
      } catch (error) {
        console.error("获取用户信息失败", error);
        userStore.setUserInfo(null);
        return next({ path: "/login", replace: true });
      }
    }
    
    // 如果已经添加了动态路由，直接通过
    if (permissionStore.getDynamicAddedRoute) {
      return next();
    }
    
    // 构建并添加动态路由
    const routes = permissionStore.buildRoutesAction();
    routes.forEach(route => router.addRoute(route));
    router.addRoute(PAGE_NOT_FOUND_ROUTE);
    permissionStore.setDynamicAddedRoute(true);
    
    // 处理重定向
    if (to.name === NOTFOUND_NAME) {
      // 动态添加路由后重定向到完整路径
      return next({ path: to.fullPath, replace: true, query: to.query });
    } else {
      return next({
        path: to.fullPath,
        replace: true,
        meta: to.meta,
        query: to.query
      });
    }
  });
}
