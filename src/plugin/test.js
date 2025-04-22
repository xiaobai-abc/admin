//  添加vue 全局测试对象
// 使用 $test.test() 调用

function test(e) {
  console.log("$test :", e);
  console.log("<><><><><><><><>>><>><><><>");
}

export function setupTest(app) {
  app.config.globalProperties.$test = {
    test
  };
}
