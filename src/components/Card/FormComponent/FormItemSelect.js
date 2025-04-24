import { h } from "vue";
import { FormItem, Select, Option, Input } from "@arco-design/web-vue";
import { dealWithValueByPath } from "../helper";
import { requiredRules } from "./rules";
/**
 * @Description a-form-item Select
 * @description 执行函数生成select组件 传入需要操作的form对象即可
 * @author 杨鑫
 * @date 2024-04-11 09:44:09
 * @param {Object} formModel form表单对象
 */
// 记得修改每页的 字段验证对象
export default function (formModel = {}, options = {}, itemProps = {}) {
  return (props, { slots }) => {
    const { label, field, ...prop } = props;
    const { set, get } = dealWithValueByPath(formModel, field);

    const hintLabel = (() => {
      if (options.readonly) return "未选择" + label;
      return "请选择" + label;
    })();

    return h(
      FormItem,
      {
        label,
        field,
        rules: requiredRules(hintLabel),
        class: "ms-form-item",
        ...itemProps,
        ...prop
      },
      {
        default: () => {
          if (options.readonly)
            return h(Input, {
              placeholder: hintLabel,
              class: "ms-input",
              modelValue: String(get()),
              readonly: true
            });

          return h(
            Select,
            {
              placeholder: hintLabel,
              modelValue: get(),
              class: "ms-select",
              "onUpdate:modelValue": (e) => !options.readonly && set(e),
              ...options,
              ...(prop.selectProps || {})
            },
            {
              ...slots
            }
          );
        }
      }
    );
  };
}
