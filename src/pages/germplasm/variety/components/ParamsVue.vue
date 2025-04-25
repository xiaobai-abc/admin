<template>
  <SearchInput
    label="种名"
    field="spname"
    v-model="model.spname"
    @pressEnter="handerSearch"
  ></SearchInput>
  <SearchInput
    label="学名"
    field="scname"
    v-model="model.scname"
    @pressEnter="handerSearch"
  ></SearchInput>
  <SearchSelect
    label="产地"
    field="where"
    v-model="model.where"
    :options="[
      {
        label: '中国',
        value: '1'
      }
    ]"
    @change="handerSearch"
  ></SearchSelect>
  <SearchSelect
    label="采集时间"
    field="where"
    v-model="model.where"
    :options="[
      {
        label: '中国',
        value: '1'
      }
    ]"
    @change="handerSearch"
  ></SearchSelect>
</template>

<script setup>
import { ref, reactive } from "vue";
import { SearchInput, SearchSelect } from "@/components/SearchBar";

const emits = defineEmits(["search"]);
const props = defineProps({
  model: {
    type: Object,
    default: () => {}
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
