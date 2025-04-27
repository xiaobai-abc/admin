import { LAYOUT } from "../constant";
import { metaBreadcrumb } from "../util/routerMeta";

const dashboard = {
  path: "/dashboard",
  name: "dashboard",
  component: LAYOUT,
  meta: {
    title: "数据看板",
    icon: "dashboard"
  },
  children: [
    {
      path: "index",
      name: "dashboard-index",
      component: () => import("@/pages/dashboard/index.vue"),
      meta: {
        title: "看板"
      },
      children: []
    }
  ]
};

export default dashboard;
