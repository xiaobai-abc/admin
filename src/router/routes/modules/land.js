 
import { metaBreadcrumb } from "../../utils/router-meta.js";

const land = {
  path: "/land",
  name: "land", 
  meta: {
    title: "地块管理",
    icon: "land"
  },
  children: [
    {
      path: "/land/list",
      name: "LandList",
      component: () => import("@/pages/land/list/list.vue"),
      meta: {
        title: "地块列表"
      },
      children: []
    },
    {
      path: "/land/threshold",
      name: "LandThreshold",
      component: () => import("@/pages/land/threshold/list.vue"),
      meta: {
        title: "阈值列表"
      },
      children: []
    }
  ]
};

export default land;
