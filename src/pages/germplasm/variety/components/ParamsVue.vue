<template>
    <!-- 参数列表 -->
    <FormItemInput field="name" label="设备名称"></FormItemInput>
    <FormItemSelect
      label="设备类型"
      field="type"
      :selectProps="{
        fieldNames: {
          label: 'name',
          value: 'id'
        },
        laoding: deviceType.loading,
        options: deviceType.options
      }"
    ></FormItemSelect>
  </template>
  
  <script setup>
  import { ref, reactive } from "vue";
  import { publicFormItemGenerate } from "@/components/Card/index.js"; 
  const emits = defineEmits(["search"]);
  const props = defineProps({
    model: {
      type: Object,
      default: () => {}
    }
  });
  const { FormItemInput, FormItemSelect } = publicFormItemGenerate(props.model, {
    params: true,
    inputProps: {
      onPressEnter: handerSearch,
      onClear: handerSearch,
      allowClear: true
    },
    selectProps: {
      onChange: handerSearch,
      onClear: handerSearch,
      allowClear: true
    }
  });
  
  function handerSearch() {
    emits("search");
  }
  
  // 设备类型
  const deviceType = reactive({
    loading: false,
    options: []
  });
  
  (function () {
    // deviceType.loading = true;
    // getDeviceTypeList()
    //   .then((data) => {
    //     deviceType.options = data;
    //   })
    //   .finally(() => {
    //     deviceType.loading = false;
    //   });
  })();
  </script>
  
  <style lang="less" scoped></style>
  