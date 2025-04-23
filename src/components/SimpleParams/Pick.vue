<template>
  <div class="PickView">
    <div class="selectAll">
      <a-checkbox
        class="checkboxAll"
        :model-value="checkedAll"
        :indeterminate="indeterminate"
        @change="handleChangeAll"
      >
        全选
      </a-checkbox>
    </div>

    <a-checkbox-group
      :model-value="checkboGroupData"
      class="checkboGroup"
      @change="handleChange"
    >
      <a-checkbox
        class="checkbox"
        v-for="item in checkboxData"
        :key="item.key"
        :value="item.key"
      >
        {{ item.name }}
      </a-checkbox>
    </a-checkbox-group>
  </div>
</template>

<script setup>
import { ref, reactive, watchEffect, readonly } from "vue";

const indeterminate = ref(false); //是否是半角状态
const checkedAll = ref(false);
const checkboGroupData = ref([]); //用户选择的数据
const checkboxData = ref([]); //展示多选数据

const emit = defineEmits(["changeValue"]);

const props = defineProps({
  pickData: {
    type: Array,
    default: () => []
  },
  filterKey: {
    //需要过滤的字段
    type: Array,
    default: () => ["optional"]
  }
});

//处理完成的数据

const handleData = props.pickData
  .map((item, index) => {
    const key = item.dataIndex || item.slotName;
    if (key && !props.filterKey.includes(key)) {
      return {
        key,
        name: item.title,
        index
      };
    }
  })
  .filter((e) => e);

// 保存每个字段的索引 Partial
const handleIndexData = {};
handleData.forEach((item) => {
  handleIndexData[item.key] = item.index;
});

watchEffect(() => {
  const toRawData = readonly(checkboGroupData);
  const tempArr = [];
  toRawData.value.forEach((key) => {
    tempArr.splice(handleIndexData[key], 0, key);
  });
  emit(
    "changeValue",
    tempArr.filter((e) => e)
  ); //向外触发数据
});

function setPickData() {
  //处理选中数据  //选中所有数据
  checkboGroupData.value = getPickData();
  checkedAll.value = true;
}

checkboxData.value = handleData;
setPickData();

function getPickData() {
  //返回每个字段的数组
  return handleData.map((item) => {
    return item.key;
  });
}

const handleChangeAll = (value) => {
  // 选中所有数据
  checkboGroupData.value = [];
  const boo = indeterminate.value;
  checkedAll.value = value;
  switch (true) {
    case !value && boo:
    case value && boo:
      setPickData(); //设置所有数据为全选
      indeterminate.value = false;
      break;
    case !value:
      indeterminate.value = false;
      break;
    case value:
      setPickData(); //设置所有数据为全选
      indeterminate.value = false;
      break;
  }
};

const handleChange = (values) => {
  // 选择单个数据

  checkboGroupData.value = [...values];
  const vlen = values.length;
  if (vlen == handleData.length) {
    checkedAll.value = true;
    indeterminate.value = false;
  } else if (vlen == 0) {
    checkedAll.value = false;
    indeterminate.value = false;
  } else {
    checkedAll.value = true;
    indeterminate.value = true;
  }
};
</script>

<style lang="less" scoped>
.PickView {
  width: 150px;
  min-height: 120px;
  background-color: #fff;
  text-align: center;
  padding: 5px 0;
  .selectAll {
    padding-bottom: 5px;
    border-bottom: 1px solid #ebebeb;
    font-size: 20px;
    white-space: nowrap;
    .checkboxAll {
      width: 100%;
      padding: 6px 12px;
      box-sizing: border-box;
      font-size: 14px;
    }
  }
  .checkboGroup {
    margin-top: 5px;
    .checkbox {
      width: 100%;
      padding: 6px 12px;
      white-space: nowrap;
      margin: 0;
    }
  }
}
</style>
