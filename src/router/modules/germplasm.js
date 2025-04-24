import { LAYOUT } from "../constant";
import { metaBreadcrumb } from "../util/routerMeta";

const germplasm = {
  path: "/germplasm",
  name: "germplasm",
  component: LAYOUT,
  meta: {
    title: "种质库",
    icon: "germplasm"
  },
  children: [
    {
      path: "variety",
      name: "germplasm-variety",
      component: () => import("@/pages/germplasm/variety/list.vue"),
      meta: {
        title: "品种库"
      },
      children: [
        {
          path: ":action",
          name: "germplasm-variety-view",
          component: () => import("@/pages/germplasm/variety/view.vue"),
          props: true,
          meta: {
            breadcrumb: metaBreadcrumb("品种")
          }
        }
      ]
    },
    {
      path: "breeding",
      name: "germplasm-breeding",
      component: () => import("@/pages/germplasm/breeding/list.vue"),
      meta: {
        title: "育种库"
      },
      children: []
    },
    {
      path: "knowledge",
      name: "germplasm-knowledge",
      component: () => import("@/pages/germplasm/knowledge/list.vue"),
      meta: {
        title: "知识库"
      },
      children: []
    }
  ]
};

export default germplasm;
