import { LAYOUT } from "../constant";
import { metaBreadcrumb } from "../util/routerMeta";

const userManagement = {
  path: "/user-management",
  name: "user-management",
  component: LAYOUT,
  meta: {
    title: "用户管理",
    icon: "user"
  },
  children: [
    {
      path: "user-list",
      name: "user-management-user-list",
      component: () => import("@/pages/user-management/user-list/index.vue"),
      meta: {
        title: "用户列表"
      },
      children: []
    },
    {
      path: "role-list",
      name: "user-management-role-list",
      component: () => import("@/pages/user-management/role-list/index.vue"),
      meta: {
        title: "角色列表"
      },
      children: []
    }
  ]
};

export default userManagement;
