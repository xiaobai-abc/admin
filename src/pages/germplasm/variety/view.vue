<template>
  <div class="action-view">
    <a-form :model="params" layout="vertical" ref="formRef">
      <Card title="添加品种" style="margin-bottom: 0">
        <template #handler>
          <a-button type="text">返回列表</a-button>
        </template>
      </Card>
      <Card title="生态环境信息">
        <FormItemInput field="name" label="设备名称"> </FormItemInput>
        <FormItemInput field="name" label="设备名称"> </FormItemInput>
        <FormItemSelect
          label="设备类型"
          field="type"
          :selectProps="{
            loading: false,
            fieldNames: { label: 'name', value: 'id' },
            options: [
              {
                id: 1,
                name: '瓜果'
              }
            ]
          }"
        >
        </FormItemSelect>
        <FormItemSelect
          label="设备类型"
          field="type"
          :selectProps="{
            loading: false,
            fieldNames: { label: 'name', value: 'id' },
            options: [
              {
                id: 1,
                name: '瓜果'
              }
            ]
          }"
        >
        </FormItemSelect>
        <FormItemSelect
          label="设备类型"
          field="type"
          :selectProps="{
            loading: false,
            fieldNames: { label: 'name', value: 'id' },
            options: [
              {
                id: 1,
                name: '瓜果'
              }
            ]
          }"
        >
        </FormItemSelect>
      </Card>
    </a-form>
    <HanderBar  
      :reset-button="viewType == 'add'"
      
    ></HanderBar>
  </div>
</template>

<script setup>
import { ref, reactive, toRaw, h, computed } from "vue";
import { Card, publicFormItemGenerate } from "@/components/Card/index.js";
import HanderBar from "@/components/HanderBar/index.vue";
import { useRouter, useRoute } from "vue-router";
// import { postAddDevice, getDeviceDetail, postEditDevice } from "./api/index";
// import { getDeviceTypeList } from "./api/type";
// import { getTagsList } from "./api/tags";
import { Message } from "@arco-design/web-vue";

const params = reactive({
  name: "",
  type: "",
  price: "",
  remark: "", //备注
  detail: "", // 描述
  main_images: [
    // {
    //   sort : 1,
    //   url : ""
    // }
  ],
  tags: [], // 标签
  info: [
    // {
    //   key: "",
    //   value: "",
    //   remark: "",
    // },
  ]
});

const formRef = ref(null);
const route = useRoute();
const router = useRouter();
const submitLoading = ref(false);
const resultStatus = ref(null);
const viewType = route.params.action; // add edit detail
const isReadOnly = computed(() => viewType == "detail");

(function () {
  // 初始化获取详情数据
  //   viewType != "detail" && onGetTypeOptions();
})();

const { FormItemInput, FormItemSelect, FormItemMention } =
  publicFormItemGenerate(params, {
    inputProps: {
      readonly: isReadOnly.value
    },
    selectProps: {
      readonly: isReadOnly.value
    },
    mentionProps: {
      readonly: isReadOnly.value
    }
  });
</script>

<style lang="less" scoped></style>
