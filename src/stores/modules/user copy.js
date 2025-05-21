import { defineStore } from "pinia";
import { getAuthCache, setAuthCache, removeAuthCache } from "@/utils/storage";
import { getUserInfo, postLogin } from "@/api/user.js";
import { useAccessStore } from "./access.js";
import { useRouter } from "vue-router";
import { DEFAULT_HOME_PATH } from "../../config";
// import { router, resetRouter } from "@/router";
// import { usePermissionStore } from "./permission";
// import { AllPermissions } from "@/auth/permissions";

const SkipPermissions = import.meta.env.APP_SKIP_PERMISSIONS;
// 是否跳过权限验证
const isSkipPermissions = (() => {
  if (!["true", "false"].includes(SkipPermissions)) {
    return false;
  }
  return JSON.parse(SkipPermissions || "false");
})();

// const defalutRoleCode = AllPermissions; // 使用默认的权限 全部权限 仅共测试使用

export const useUserStore = defineStore("app-user", {
  state: () => ({
    roles: [],
    userInfo: null,
    isVisitor: false // 是否是游客 游客模式 和 跳过权限验证两个分开
  }),
  actions: {
    clearToken() {
      this.$reset();
      this.$patch({});
      removeAuthCache();
    },
    //存储数据
    setToken(token) {
      this.token = token;
      setAuthCache(token);
      !token && console.warn("token is " + typeof token);
    },
    setUserInfo(info) {
      this.userInfo = info || null;
      // this.lastUpdateTime = new Date().getTime();
    },
    // 更新当前用户信息 暂时用于 管理员编辑当前的用户
    updateUserInfo(data) {
      if (!this.userInfo) {
        console.warn("updateUserInfo error userInfo is null");
        return;
      }
      Object.assign(this.userInfo, {
        avatar: data.avatar,
        name: data.name,
        remark: data.remark,
        username: data.username
      });
    },
    login(data) {
      const accessStore = useAccessStore();
      const router = useRouter();
      // return postLogin(data).then((data) => {
      //   this.setToken(data.token);
      //   this.lastUpdateTime = 0;
      //   router.replace("/");
      // });
      return new Promise((resolve) => {
        accessStore.setAccessToken("visitor");
        router.push(DEFAULT_HOME_PATH);
        // TODO 之后需求可以补充 每个用户自己的默认首页地址
        // userinfo.homePath = "/";
        resolve();
      });
    },
    // 游客登录
    visitorLogin() {
      this.setToken("visitor");
      this.lastUpdateTime = 0;
      router.replace("/");
    },

    // 接口 获取用户信息
    getUserInfoAction() {
      return new Promise((resolve) => {
        resolve({
          code: 200,
          data: {
            username: "登录人",
            roleCode: ["/demo"]
          },
          message: "获取用户信息成功"
        });
      }).then((res) => {
        this.setUserInfo(res.data);
        this.roles = res.data.roleCode;
        return res.data;
      });
      // return getUserInfo().then(
      //   (data) => {
      //     this.roleCode = 1;
      //     this.setUserInfo(data);
      //   },
      //   (msg) => Promise.reject(msg || "获取用户信息失败")
      // );
      // .catch((error) => {
      //   this.logout();
      // });
    },
    // 退出登录
    async logout() {
      const store = usePermissionStore();
      this.clearToken();
      console.log("退出登录");
      try {
        setTimeout(() => {
          const replaceRe = router.replace("/login");
          resetRouter();
          store.setDynamicAddedRoute(false);
          replaceRe.then((res) => {
            console.log("out router >>>", res);
          });
        }, 600);
      } catch (error) {
        console.log("user store logout error", error);
      }
    },
    getToken() {
      if (isSkipPermissions) return "dev";
      return this.token || getAuthCache();
    }
  },
  getters: {
    getLastUpdateTime(state) {
      return state.lastUpdateTime;
    },
    // 每次获取token
    // getToken(state) {
    //   return state.token || getAuthCache();
    // },
    getRoleCode(state) {
      return typeof Array.isArray(state.roleCode)
        ? [...state.roleCode]
        : state.roleCode;
    },
    getUserInformation(state) {
      return state.userInfo || {};
    }
  }
});
