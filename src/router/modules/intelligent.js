import { LAYOUT } from "../constant";
import { metaBreadcrumb } from "../util/routerMeta";

const intelligent = {
  path: "/intelligent",
  name: "intelligent",
  component: LAYOUT,
  meta: {
    title: "智能化管理",
    icon: "intelligent"
  },
  children: [
    {
      path: "analyze",
      name: "intelligent-analyze",
      component: () => import("@/pages/intelligent/analyze/index.vue"),
      meta: {
        title: "环境分析",
        breadcrumb: metaBreadcrumb("环境分析")
      },
      children: []
    }
  ]
};

export default intelligent;
