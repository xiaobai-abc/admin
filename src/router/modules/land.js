import { LAYOUT } from "../constant";
import { metaBreadcrumb } from "../util/routerMeta";

const land = {
  path: "/land",
  name: "land",
  component: LAYOUT,
  meta: {
    title: "地块管理",
    icon: "land"
  },
  children: [
    {
      path: "list",
      name: "land-list",
      component: () => import("@/pages/land/list/list.vue"),
      meta: {
        title: "地块列表"
      },
      children: []
    },
    {
      path: "threshold",
      name: "land-threshold",
      component: () => import("@/pages/land/threshold/list.vue"),
      meta: {
        title: "阈值列表"
      },
      children: []
    }
  ]
};

export default land;
