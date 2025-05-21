import { defineStore } from "pinia";
import { deepClone } from "@/utils/lib.js";
import { isRouteIncluded } from "@/router/utils/route-match.js";
// import {
//   asyncRoutes,
//   menuOrderConfig,
//   DefaultRoute,
//   AuthRoute
// } from "@/router/routes";
import { useUserStore } from "./user";

// 存储 路由 权限 菜单列表
export const usePermissionStore = defineStore("app-permission", {
  state: () => ({
    routeList: [], //所有的路由列表 包含父子级  用来区别当前路由是否包含子路由 ps: 好像根本没用
    frontMenuList: [], // 菜单列表
    hasDynamicAddedRoute: false //路由追加完成
  }),
  getters: {
    getDynamicAddedRoute(state) {
      return state.hasDynamicAddedRoute;
    }
  },
  actions: {
    setDynamicAddedRoute(boo) {
      this.hasDynamicAddedRoute = boo;
    },
    transformRouteToMenu(routes) {
      // 存储路由列表
      this.routeList = routes; // 好像根本没用
      if (!Array.isArray(routes)) {
        console.warn("路由不是数组");
        return;
      }
      const result = [];
      const routeList = [DefaultRoute, ...routes, AuthRoute];
      // 遍历路由树

      // const block = {
      //   label: routeMeta.title,
      //   path: route.path,
      //   name: route.name,
      //   icon: routeMeta.icon
      // };
      // 处理路由
      const filterIgnoreMenu = (arr) =>
        arr.filter((el) => !el.meta?.ignoreMenu);
      function handlerRoute(routeArr) {
        return routeArr.map((element) => {
          const { meta = {}, children } = element;
          const route = {
            label: meta.title,
            path: element.path,
            name: element.name,
            icon: meta.icon
          };

          if (Array.isArray(children)) {
            const tempList = filterIgnoreMenu(children);
            // 此路由为单独菜单 默认显示为第一项
            if (meta.type !== "alone" && tempList.length) {
              route.children = handlerRoute(tempList, route.fullPath);
            }
          }
          return route;
        });
      }
      // console.log();

      // TODO 修改为递归 多级菜单列表 去除 action
      // [DefaultRoute, ...routes, AuthRoute].forEach((route) => {
      //   // const root = route.path.slice(0);

      //   const { meta: routeMeta = {}, children: routeChildren } = route;
      //   if (routeMeta.ignoreMenu) return;
      //   const block = {
      //     label: routeMeta.title,
      //     path: route.path,
      //     name: route.name,
      //     icon: routeMeta.icon
      //   };
      //   const children = [];
      //   // 添加单独菜单 没有展开
      //   if (routeMeta.type === "alone") {
      //     const firstChildren = routeChildren[0] || {};
      //     block.path = `${route.path}/${firstChildren.path}`;
      //   } else {
      //     routeChildren.forEach((item) => {
      //       children.push({
      //         label: item.meta?.title,
      //         name: item.name,
      //         path: `${route.path}/${item.path}`,
      //         full: item.path
      //       });
      //     });
      //     block.children = children;
      //   }
      //   // if (Array.isArray(routeChildren) && routeChildren.length) {
      //   //   console.log(routeChildren);
      //   //   if (routeChildren.length > 1) {

      //   //   } else {
      //   //     const firstChildren = routeChildren[0] || {};
      //   //     block.path = `${route.path}/${firstChildren.path}`;
      //   //   }
      //   // }
      //   result.push(block);
      // });

      this.frontMenuList = handlerRoute(routeList);
      // this.frontMenuList = result;
    },
    // 根据路由权限生成对应路由
    buildRoutesAction() {
      const userStore = useUserStore();
      const roleCode = userStore.getRoleCode;
      const routesList = deepClone(asyncRoutes);
      if (roleCode == -1) return [];
      // 根据权限生成对应路由
      const permRoutesList = routesList.filter((route) => {
        const cleanPath = route.path?.split("/").join("");
        return roleCode.includes(cleanPath);
        // const permChunk = PermissionsMap[cleanPath];
        // const hasIntersection =
        //   permChunk && permChunk.some((item) => roleCode.includes(item));
        // return Array.isArray(permChunk) && hasIntersection;
      });

      // 根据顺序进行排序
      const resultList = [];
      if (Array.isArray(menuOrderConfig)) {
        menuOrderConfig.forEach((key) => {
          const findRoute = permRoutesList.find((e) =>
            isRouteIncluded(e.path, key)
          );
          if (findRoute) {
            resultList.push(findRoute);
          }
        });
      } else {
        console.error("permission line:101", "menuOrderConfig is not Array");
      }
      this.transformRouteToMenu(deepClone(resultList));

      return resultList;
    }
  }
});
