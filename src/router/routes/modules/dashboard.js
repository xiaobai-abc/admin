// import { metaBreadcrumb } from "../../util/routerMeta";

const dashboard = [
  {
    path: "/dashboard",
    name: "Dashboard",
    meta: {
      title: "数据看板",
      icon: "dashboard"
    },
    children: [
      {
        path: "/workspace",
        name: "Workspace",
        component: () => import("@/pages/dashboard/index.vue"),
        meta: {
          title: "工作台"
        },
        children: []
      }
    ]
  }
];

export default dashboard;
