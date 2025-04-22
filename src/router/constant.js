export const LAYOUT = () => import("@/layouts/default.vue");

export const getParentLayout = (_name) => {
  return () =>
    new Promise((resolve) => {
      resolve({
        name: _name || "ParentLayout"
      });
    });
};

// 404 页面 name
export const NOTFOUND_NAME = "PageNotFound";

// test name
export const TEST_NAME = "TestPage";

// infomessage name
// export const INFO_NAME = "InfoMessagePage";

export const DASHBOARD_NAME = "Dashboard";

export const REDIRECT_NAME = "Redirect";
