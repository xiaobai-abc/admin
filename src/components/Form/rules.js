// 生成form校验规则

export const requiredRules = (message) => [
  { required: true, message: message || "请输入" }
];

// 验证必须是数字
export const rulesNumber = (message) => [
  {
    require: true,
    validator: (value, cb) => {
      if (!value) {
        cb(message || "请输入");
        return;
      }
      if (Number(value)) {
        cb();
      } else {
        cb("请输入数字");
      }
    }
  }
];
