import { metaBreadcrumb } from "../../utils/router-meta.js";

const customer = [
  {
    path: "/customer",
    name: "Customer",
    meta: {
      title: "客户管理",
      icon: "customer"
    },
    children: [
      {
        path: "/customer/list",
        name: "CustomerList",
        component: () => import("@/pages/customer/list/index.vue"),
        meta: {
          title: "客户列表"
        },
        children: []
      },
      {
        path: "project",
        name: "UserManagementProject",
        component: () => import("@/pages/customer/project/index.vue"),
        meta: {
          title: "项目管理"
        },
        children: [
          {
            path: "list",
            name: "UserManagementProjectList",
            component: () => import("@/pages/customer/project/list/index.vue"),
            meta: {
              title: "项目列表"
            }
          }
        ]
      }
    ]
  }
];

export default customer;
