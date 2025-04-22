// 进度条插件
import { setupNProgress } from "./nProgress";

// 图片懒加载插件
import { setupVueLazyLoad } from "./vueLazy";

// 测试插件
import { setupTest } from "./test";

export function setupPlugin(app) {
  setupNProgress();

  setupVueLazyLoad(app);

  setupTest(app);
}
