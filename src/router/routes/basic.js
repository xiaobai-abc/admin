import { LAYOUT, NOTFOUND_NAME, REDIRECT_NAME } from "../constant";
import NotFoundPage from "@/pages/exception/not-found.vue";
import ErrorPage from "@/pages/exception/err.vue";

// 404 on a page
export const PAGE_NOT_FOUND_ROUTE = {
  path: "/:path(.*)*",
  name: "PageNotFoundLayout",
  component: LAYOUT,
  meta: {
    title: "PageNotFound",
    ignore: true
  },
  children: [
    {
      path: "/:path(.*)*",
      name: NOTFOUND_NAME,
      component: NotFoundPage,
      meta: {
        title: "PageNotFound",
        ignore: true
      }
    }
  ]
};

export const ERROR_LOG_ROUTE = {
  path: "/error",
  name: "Error",
  component: LAYOUT,
  meta: {
    title: "ErrorLog",
    ignore: true
  },
  children: [
    {
      path: "/:path(.*)*",
      name: "PageErrorComponent",
      component: ErrorPage,
      meta: {
        title: "PageError",
        ignore: true
      }
    }
  ]
};

// 重定向 加载
export const REDIRECT_MAIN = {
  path: "/redirect",
  name: "RedirectWrapper",
  component: LAYOUT,
  meta: {
    ignore: true
  },
  children: [
    {
      path: "/redirect/:path",
      name: REDIRECT_NAME,
      component: () => import("@/pages/redirect/index.vue"),
      meta: {
        title: "Redirect",
        ignore: true
      }
    }
  ]
};
