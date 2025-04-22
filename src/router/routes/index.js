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
export const DashboardRoute = {
  path: "/dashboard",
  name: BASEHOME_NAME,
  // redirect: "/dashboard/index",
  component: LAYOUT,
  meta: {
    title: BASEHOME_TITLE,
    icon: "home"
  },
  redirect: "/dashboard/index",
  children: [
    {
      path: "index",
      name: "DashboardDetail",
      meta: {},
      component: () => import("@/pages/dashboard/index.vue")
    }
  ]
};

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
  DashboardRoute,
  TestPage,
  // ERROR_LOG_ROUTE,
  REDIRECT_MAIN,
  PAGE_NOT_FOUND_ROUTE
];

// 路由排序 菜单列表的排序
export const menuOrderConfig = [
  "/dashboard",
  "/device", // 设备
  "/product", // 产品
  "/inventory", // 库存
  "/customer", // 客户
  "/communication", // 通讯
  "/interface", // 接口
  "/administrators", // 管理员
  "/oplog", // 操作日志

  "/traceability", //溯源管理 未定

  "/map"
];
