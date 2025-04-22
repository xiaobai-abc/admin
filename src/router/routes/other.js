export const TestPage = {
  path: "/test",
  name: "TestPage",
  component: () => import("@/test/index.vue"),
  meta: {
    title: "测试页面",
    ignore: true
  },
  children: [
    // {
    //   path: "1",
    //   name: "Test1",
    //   component: () => import("@/test/1.vue"),
    //   meta: {
    //     title: "测试页面1",
    //     ignore: true
    //   }
    // },
    // {
    //   path: "other",
    //   name: "Test2",
    //   component: () => import("@/test/other.vue"),
    //   meta: {
    //     title: "测试页面2",
    //     ignore: true
    //   }
    // }
  ]
};

// export const InfoPage = {
//   path: "/info-message",
//   name: "InfoMessagePage",
//   component: () => import("@/information/index.vue"),
//   meta: {
//     title: "控制添加消息",
//     ignore: true
//   }
// };
