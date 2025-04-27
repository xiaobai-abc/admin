import { LAYOUT } from "../constant";
import { metaBreadcrumb } from "../util/routerMeta";

const dataScreen = {
  path: "/data-screen",
  name: "data-screen",
  component: LAYOUT,
  meta: {
    title: "数据大屏",
    icon: "screen"
  },
  children: [
    {
      path: "index",
      name: "data-screen-index",
      component: () => import("@/pages/data-screen/index.vue"),
      meta: {
        title: "数据大屏"
      },
      children: []
    }
  ]
};

export default dataScreen;
