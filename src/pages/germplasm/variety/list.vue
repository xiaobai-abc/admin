<template>
  <div class="page-view">
    <SimpleParams
      title="数据列表"
      :model="params"
      :pick="originColumn"
      @handler="onParamsHandler"
    >
      <template #more>
        <a-popover
          trigger="click"
          :content-style="{
            padding: '0'
          }"
          position="bottom"
        >
          <a-button
            class="-enter-x"
            :loading="loading.leading"
            style="margin-left: 16px"
          >
            <template #icon>
              <icon-download />
            </template>
            批量导出
          </a-button>
          <template #content>
            <div class="leadingOut">
              <a-button
                v-for="(item, index) in ['全部', '当前页', '选中行']"
                :key="index"
                size="large"
              >
                {{ item }}
              </a-button>
            </div>
          </template>
        </a-popover>
        <a-button
          @click="router.push('/device/list/add')"
          class="-enter-x"
          style="margin-left: 16px"
          type="primary"
        >
          新增设备
        </a-button>
      </template>
      <template #params="{ onSearch }">
        <ParamsVue :model="params" @search="onSearch"></ParamsVue>
      </template>
    </SimpleParams>
    <SimpleTable
      class="-enter-y"
      :loading="loading.table"
      :data="tableData"
      :columns="columnData"
      :pagination="pagination"
      @page-change="onPageChange"
      @page-size-change="onPageSizeChange"
      :rowSelection="{}"
      ref="tableRef"
      row-key="id"
      @optional="handOptional"
    >
      <template #device_type="{ record }">
        {{ record.device_type.name }}
      </template>
    </SimpleTable>
  </div>
</template>

<script setup>
import { ref, reactive, toRaw, computed, h } from "vue";
import { Message, Modal } from "@arco-design/web-vue";
import SimpleParams from "@/components/SimpleParams/index.vue";
import ParamsVue from "./components/ParamsVue.vue";
import {
  convertArrayToObject,
  filterFun
} from "@/components/SimpleParams/helper.js";
import SimpleTable from "@/components/SimpleTable/index.vue";
import { columnGetUp, searchParams } from "./modules/index.js";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const tableRef = ref(null);
const loading = reactive({
  table: false, //表格加载
  leading: false //导出加载
});
const originColumn = columnGetUp.map((e) => ({ ...e })); //拷贝一份
const columnData = ref(originColumn); //表格头部
const tableData = ref([]); // 表格数据
// 搜索参数
const params = reactive(
  Object.assign(searchParams, {
    page: 1,
    page_count: 10
  })
);
const total = ref(1);
// 表格分页
const pagination = computed(() => {
  const { page, page_count } = params;
  return {
    total: total.value,
    pageSize: page_count,
    current: page
  };
});

function initializeData() {
  if (loading.table) return;
  //获取页数据
  loading.table = true;
  total.value = 20;
  tableData.value = [
    {
      id: "43432541239791554",
      name: "畜牧气体传感器",
      device_type_id: "43432487452036941",
      price: "99",
      created_at: "2024/10/26",
      updated_at: "2025/01/20",
      deleted_at: null,
      remark: "",
      info: [],

      detail: "1",
      device_type: {
        id: "43432487452036941",
        name: "气体传感器"
      }
    }
  ];
  // tableRef.value && tableRef.value.selectAll(false);
  loading.table = false;
}
initializeData();

function onParamsHandler(type, formParams) {
  switch (type) {
    case "search":
      const { current, pageSize } = pagination.value;
      Object.assign(params, {
        ...formParams,
        page: current,
        page_count: pageSize
      });
      initializeData();
      break;
    case "refresh":
      initializeData();
      return;
  }
}

// 操作
function handOptional(type, record) {
  switch (type) {
    case "detail":
      router.push("/device/list/detail?id=" + record.id);
      break;
    case "edit":
      router.push("/device/list/edit?id=" + record.id);
      break;
    case "delete":
      onDeleteDevice(record);
      break;
  }
}

function onDeleteDevice(record) {
  Modal.confirm({
    title: "删除设备",
    content: h("div", null, [
      h("div", null, "是否确认删除该设备?"),
      h("div", null, h("span", null, "设备id:" + record.id)),
      h("div", null, h("span", null, "设备名称：" + record.name))
    ]),
    onBeforeOk: (done) => {
      postDelDevice(record.id).then(
        () => {
          Message.success("删除成功");
          initializeData();
          done(true);
        },
        (msg) => {
          Message.error(msg);
          return false;
        }
      );
    }
  });
}

function onPageChange(page) {
  params.page = page;
  initializeData();
}

function onPageSizeChange(pageSize) {
  params.page_count = pageSize;
  initializeData();
}
</script>

<style lang="less" scoped></style>
