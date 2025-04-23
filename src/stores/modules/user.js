import { defineStore } from "pinia";
import { getAuthCache, setAuthCache, removeAuthCache } from "@/utils/storage";
import { getUserInfo, postLogin } from "@/api/user.js";
import { store } from "@/stores";
import { router, resetRouter } from "@/router";
import { usePermissionStore } from "./permission";
import { AllPermissions } from "@/auth/permissions";

const SkipPermissions = import.meta.env.APP_SKIP_PERMISSIONS;
// 是否跳过权限验证
const isSkipPermissions = (() => {
  if (!["true", "false"].includes(SkipPermissions)) {
    return false;
  }
  return JSON.parse(SkipPermissions || "false");
})();

const defalutRoleCode = AllPermissions; // 使用默认的权限 全部权限 仅共测试使用

export const useUserStore = defineStore("app-user", {
  state: () => ({
    token: "",
    userInfo: null,
    lastUpdateTime: 0,
    roleCode: -1, //权限列表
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
      this.lastUpdateTime = new Date().getTime();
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
      return postLogin(data).then((data) => {
        this.setToken(data.token);
        this.lastUpdateTime = 0;
        router.replace("/");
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
      if (isSkipPermissions) {
        this.roleCode = 1;
        this.setUserInfo({});
        return Promise.resolve({});
      }
      // debugger
      // 触发游客模式
      const token = this.getToken();
      if (token == "visitor") {
        this.isVisitor = true;
        this.roleCode = defalutRoleCode;
        this.setUserInfo({});
        return Promise.resolve({});
      }

      return getUserInfo().then(
        (data) => {
          this.roleCode = 1;
          this.setUserInfo(data);
        },
        (msg) => Promise.reject(msg || "获取用户信息失败")
      );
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

export function useUserStoreWithOut() {
  return useUserStore(store);
}
