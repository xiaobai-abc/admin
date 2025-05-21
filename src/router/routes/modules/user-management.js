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
      path: "/user-management/user-list",
      name: "UserManagementUserList",
      component: () => import("@/pages/user-management/user-list/index.vue"),
      meta: {
        title: "用户列表"
      },
      children: []
    },
    {
      path: "/user-management/role-list",
      name: "UserManagementRoleList",
      component: () => import("@/pages/user-management/role-list/index.vue"),
      meta: {
        title: "角色列表"
      },
      children: []
    }
  ]
};

export default userManagement;
