import { LAYOUT } from "../constant";
import { metaBreadcrumb } from "../util/routerMeta";

const lifeCycle = {
  path: "/life-cycle",
  name: "LifeCycle",
  component: LAYOUT,
  meta: {
    title: "全生命周期管理",
    icon: "life-cycle"
  },
  children: [
    {
      path: "/life-cycle",
      name: "LifeCycleIndex",
      component: () => import("@/pages/life-cycle/data-dashboard/index.vue"),
      meta: {
        title: "数据看板"
      },
      children: []
    }
  ]
};

export default lifeCycle;
