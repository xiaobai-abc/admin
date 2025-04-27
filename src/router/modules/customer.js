import { LAYOUT } from "../constant";
import { metaBreadcrumb } from "../util/routerMeta";

const customer = {
  path: "/customer",
  name: "customer",
  component: LAYOUT,
  meta: {
    title: "客户管理",
    icon: "customer"
  },
  children: [
    {
      path: "list",
      name: "customer-list",
      component: () => import("@/pages/customer/list/index.vue"),
      meta: {
        title: "客户列表"
      },
      children: []
    },
    {
      path: "project",
      name: "user-management-project",
      component: () => import("@/pages/customer/project/index.vue"),
      meta: {
        title: "项目管理"
      },
      children: []
    }
  ]
};

export default customer;
