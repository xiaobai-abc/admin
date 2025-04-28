import { PAGE_NOT_FOUND_ROUTE, ERROR_LOG_ROUTE, REDIRECT_MAIN } from "./basic";
import { LAYOUT } from "../constant";
import { TestPage } from "./other";
import { BASEHOE, BASEHOME_NAME, BASEHOME_TITLE } from "@/config.js";

// import.meta.glob() 直接引入所有的模块 Vite 独有的功能
const modules = import.meta.glob("../modules/**/*.js", { eager: true });
const routeModuleList = [];

// 加入到路由集合中
Object.keys(modules).forEach((key) => {
  const mod = modules[key]?.default || {};
  const modList = Array.isArray(mod) ? [...mod] : [mod];
  routeModuleList.push(...modList);
});

export const asyncRoutes = [...routeModuleList];

export const LoginRoute = {
  path: "/login",
  name: "Login",
  component: () => import("@/pages/login/index.vue"),
  meta: {
    title: "登录",
    ignore: true
  }
};

// 默认路由
export const DefaultRoute = {
  path: "/home",
  name: BASEHOME_NAME,
  // redirect: "/dashboard/index",
  component: LAYOUT,
  meta: {
    title: BASEHOME_TITLE,
    icon: "home",
    type : "alone", // 代表当前路由不需要展开
  },
  redirect: "/home/index",
  children: [
    {
      path: "index",
      name: "HomeIndex",
      meta: {},
      component: () => import("@/pages/home/index.vue")
    }
  ]
};

// 管理权限路由
export const AuthRoute = {
  path: "/auth",
  name: "Auth",
  component: LAYOUT,
  redirect: "/auth/index",
  meta: {
    title: "权限管理",
    icon: "IconUser",
    type : "alone", // 代表当前路由不需要展开
  },
  children: [
    {
      path: "index",
      name: "AuthIndex",
      meta: {},
      component: () => import("@/pages/auth/index.vue")
    }
  ]
}

// 根路由
export const RootRoute = {
  path: "/",
  name: "Root",
  redirect: BASEHOE,
  meta: {
    title: "Root"
  }
};

export const basicRoutes = [
  LoginRoute,
  RootRoute,
  DefaultRoute,
  AuthRoute,
  TestPage,
  // ERROR_LOG_ROUTE,
  REDIRECT_MAIN,
  PAGE_NOT_FOUND_ROUTE
];

// 路由排序 菜单列表的排序
export const menuOrderConfig = [
  "/dashboard",
  "/germplasm",
  "/land",
  "/information",
  "/intelligent",
  "/life-cycle",
  "/customer",
  "/user-management",
  "/data-screen"
];
