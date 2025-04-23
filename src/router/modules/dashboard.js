import { LAYOUT } from "../constant";
import { metaBreadcrumb } from "../util/routerMeta";

const dashboard = {
  path: "/dashboard",
  name: "Product",
  component: LAYOUT,
  meta: {
    title: "数据看板",
    icon: "dashboard"
  },
  children: [
    {
      path: "index",
      name: "ProductIndex",
      component: () => import("@/pages/dashboard/index.vue"),
      children: []
    }
  ]
};

export default dashboard;
