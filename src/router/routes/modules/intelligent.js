 
import { metaBreadcrumb } from "../../utils/router-meta.js";

const intelligent = {
  path: "/intelligent",
  name: "Intelligent", 
  meta: {
    title: "智能化管理",
    icon: "intelligent"
  },
  children: [
    {
      path: "/intelligent/analyze",
      name: "IntelligentAnalyze",
      component: () => import("@/pages/intelligent/analyze/index.vue"),
      meta: {
        title: "环境分析"
      },
      children: []
    }
  ]
};

export default intelligent;
