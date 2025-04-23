export { default as Card } from "./Card.vue";

// 简化form表单组件
import FormItemInputGenerate from "./FormComponent/FormItemInput.js";
export { default as FormItemInputGenerate } from "./FormComponent/FormItemInput.js";

import FormItemInputNumberGenerate from "./FormComponent/FormItemInputNumber.js";
export { default as FormItemInputNumberGenerate } from "./FormComponent/FormItemInputNumber.js";

import FormItemSelectGenerate from "./FormComponent/FormItemSelect.js";
export { default as FormItemSelectGenerate } from "./FormComponent/FormItemSelect.js";

import FormItemMentionGenerate from "./FormComponent/FormItemMention.js";
export { default as FormItemMentionGenerate } from "./FormComponent/FormItemMention.js";

// 定义使用为搜索参数的时候 formitem属性
export const formItemPropsUseParams = {
  rules: void 0,
  contentFlex: false,
  showColon: true,
  style: {
    flexWrap: "nowrap",
    margin: "0"
  },
  labelColStyle: {
    padding: "0",
    marginRight: "10px",
    flex: "none",
    width: "fit-content"
  }
};

/**
 * @Description 附加第二个参数 可传入其他属性 会同意传入到子组件中
 *  第二个参数内包含   inputProps  selectProps  mentionProps
 *  formitem 配置 ==> itemProps
 * @author yx
 * @date 2024-07-02 16:46:12
 */
export function publicFormItemGenerate(formModel = {}, options = {}) {
  const formItemProps = {};
  // 如果params 为 true  使用在 列表页面的搜索部分
  options.params && Object.assign(formItemProps, formItemPropsUseParams);
  // 其他的 formItem 配置
  Object.assign(formItemProps, options.itemProps || {});
  // allProps 统一传入所有属性
  if (options.allProps) {
    options.inputProps = { ...options.allProps, ...(options.inputProps || {}) };
    options.inputNumberProps = {
      ...options.allProps,
      ...(options.inputNumberProps || {})
    };
    options.selectProps = {
      ...options.allProps,
      ...(options.selectProps || {})
    };
    options.mentionProps = {
      ...options.allProps,
      ...(options.mentionProps || {})
    };
  }
  const FormItemInput = FormItemInputGenerate(
    formModel,
    options.inputProps || {},
    formItemProps
  );
  const FormItemInputNumber = FormItemInputNumberGenerate(
    formModel,
    options.inputNumberProps || {},
    formItemProps
  );
  const FormItemSelect = FormItemSelectGenerate(
    formModel,
    options.selectProps || {},
    formItemProps
  );
  const FormItemMention = FormItemMentionGenerate(
    formModel,
    options.mentionProps || {},
    formItemProps
  );

  return {
    FormItemInput,
    FormItemInputNumber,
    FormItemSelect,
    FormItemMention
  };
}

// 简化 布局组件
export { Descriptions } from "./LayoutComponent/Descriptions.js";

// 表单校验 必输入
export { requiredRules, rulesNumber } from "./FormComponent/rules.js";
