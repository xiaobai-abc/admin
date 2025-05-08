<template>
  <div class="action-view">
    <Form :model="params" ref="formRef">
      <TitleBar title="添加品种">
        <template #handler>
          <a-button class="ms-back" type="text">返回列表</a-button>
        </template>
      </TitleBar>
      <Grid>
        <FormInput label="种名" field="spname" v-model="params.spname">
        </FormInput>
        <FormInput label="学名" field="scname" v-model="params.scname">
        </FormInput>
        <FormSelect
          :options="optionsa"
          :fieldNames="{ label: 'name', value: 'id' }"
          v-model="params.classify"
          label="分类"
          field="classify"
        ></FormSelect>
      </Grid>
      <Grid title="生态环境信息">
        <FormInterval
          label="海拔(m)"
          field="altitude"
          v-model="params.altitude"
        ></FormInterval>
        <!--    -->
      </Grid>
    </Form>
    {{ params }}
    <HanderBar @submit="onSubmit" :reset-button="viewType == 'add'"></HanderBar>
  </div>
</template>

<script setup>
import { ref, reactive, toRaw, h, computed } from "vue";
import { Grid, TitleBar } from "@/components/Grid";
import {
  FormInput,
  Form,
  FormSelect,
  FormInterval
} from "@/components/Form/index.js";
import HanderBar from "@/components/HanderBar/index.vue";
import { useRouter, useRoute } from "vue-router";
// import { postAddDevice, getDeviceDetail, postEditDevice } from "./api/index";
// import { getDeviceTypeList } from "./api/type";
// import { getTagsList } from "./api/tags";
import { Message } from "@arco-design/web-vue";

const params = reactive({
  spname: "12",
  scname: "23",
  classify: 1,
  altitude: [1,2]
});

const formRef = ref();
const route = useRoute();
const router = useRouter();
const submitLoading = ref(false);
const resultStatus = ref(null);
const viewType = route.params.action; // add edit detail
const isReadOnly = computed(() => viewType == "detail");
const optionsa = [
  {
    id: 1,
    name: "asd"
  }
];

(function () {
  // 初始化获取详情数据
  //   viewType != "detail" && onGetTypeOptions();
})();

// 点击提交
function onSubmit() {
  formRef.value.validate().then((e) => {});
}
</script>

<style lang="less" scoped></style>
