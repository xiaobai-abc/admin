import { LAYOUT } from "../constant";
import { metaBreadcrumb } from "../util/routerMeta";

const information = {
  path: "/information",
  name: "information",
  component: LAYOUT,
  meta: {
    title: "信息化",
    icon: "information"
  },
  children: [
    {
      path: "list",
      name: "information-list",
      component: () => import("@/pages/information/list.vue"),
      children: [
        {
          path: ":action",
          name: "information-action",
          component: () => import("@/pages/information/view.vue"),
          props: true,
          meta: {
            breadcrumb: metaBreadcrumb("设备列表")
          }
        }
      ]
    }
  ]
};

export default information;
