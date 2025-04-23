import { h } from "vue";
import { FormItem, InputNumber } from "@arco-design/web-vue";
import { dealWithValueByPath } from "../helper";
import { requiredRules } from "./rules";
/**
 * @Description a-form-item Input
 * @description 执行函数生成input组件 传入需要操作的form对象即可
 * @author 杨鑫
 * @date 2024-04-11 09:44:09
 * @param {Object} formModel form表单对象
 */

export default function (formModel = {}, options = {}, itemProps = {}) {
  return (props, context) => {
    const { label, field, ...prop } = props;

    const { set, get } = dealWithValueByPath(formModel, field);
    const hintLabel = (() => {
      if (options.readonly) return "未填写" + label;
      return "请输入" + label;
    })();
   
    return h(
      FormItem,
      { label, field, rules: requiredRules(hintLabel), ...itemProps, ...prop },
      {
        default: () =>
          h(InputNumber, {
            placeholder: hintLabel,
            class: "input",
            modelValue: get(),
            "onUpdate:modelValue": (e) => !options.readonly && set(e),
            "hide-button": true, //隐藏按钮
            ...options,
            ...(prop.inputNumberProps || {})
          }),
        ...context.slots
      }
    );
  };
}
