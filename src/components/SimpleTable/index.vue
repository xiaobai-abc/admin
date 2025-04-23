<template>
  <a-table
    style="height: 100%; margin-bottom: 10px"
    ref="tableRef"
    :row-selection="rowSelection"
    hover
    noData
    :bordered="false"
    :pagination="pagination"
    :scroll="{
      x: '100%',
      y: '100%'
    }"
    @select-all="onSelectAll"
    @select="(...args) => emits('select', ...args)"
    v-bind="attr"
  >
    <!-- <template v-slot:[slot]="slotData" v-for="slot in slotData">
      <slot :name="slot" :item="slotData"></slot>
    </template> -->

    <template
      v-slot:[key]="{ record }"
      v-for="(item, key, index) in $slots"
      :key="index"
    >
      <slot :name="key" :record="record"></slot>
    </template>
    <template #optional="{ record }">
      <template v-if="record.optional != 'none'">
        <a-popover
          position="bottom"
          trigger="click"
          :content-style="{
            width: 'fit-content',
            padding: '0'
          }"
        >
          <icon-more-vertical size="16" style="cursor: pointer" />
          <template #content>
            <slot name="trigger" :record="record">
              <div style="width: 80px">
                <slot name="expand_begin" :record="record"></slot>
                <a-button
                  v-if="handler.includes('edit')"
                  type="text"
                  style="color: var(--color-neutral-8)"
                  @click="emits('optional', 'edit', record)"
                >
                  <div slot="icon" style="margin-right: 5px">
                    <icon-edit />
                  </div>
                  编辑
                </a-button>
                <a-button
                  v-if="handler.includes('delete')"
                  type="text"
                  style="color: #f53f3f"
                  @click="emits('optional', 'delete', record)"
                >
                  <div slot="icon" style="margin-right: 5px">
                    <icon-delete />
                  </div>
                  删除
                </a-button>
                <a-button
                  v-if="handler.includes('detail')"
                  type="text"
                  @click="emits('optional', 'detail', record)"
                >
                  <div slot="icon" style="margin-right: 5px">
                    <icon-eye />
                  </div>
                  查看
                </a-button>
                <slot name="expand_end" :record="record"></slot>
              </div>
            </slot>
          </template>
        </a-popover>
      </template>
    </template>
  </a-table>
  <!-- <div class="table"></div> -->
</template>

<script setup>
import { ref, computed, useAttrs, toRaw, nextTick } from "vue";
// const slots = useSlots();
const attr = useAttrs();
const tableRef = ref();

defineExpose({
  selectAll(boo) {
    nextTick(() => {
      tableRef.value?.selectAll(boo);
    });
  }
});

/**
 * Event
 * selectAll 全选触发 true 代表 全部选择
 * select 选择单个触发
 * optional 点击操作触发 @param {type,TableData}
 */
// const emit = defineEmits(['selectAll', 'select', 'optional', 'pageChange'])
const emits = defineEmits(["optional", "select"]);

const props = defineProps({
  rowSelection: {
    type: Object,
    default: () => {}
  },
  pagination: {
    type: Object,
    default: () => {}
  },

  handler: {
    type: Array,
    default: () => ["edit", "delete", "detail"]
  }
});

// 配置分页
// const pagination = reactive<PaginationProps>({ total: 1, pageSize: 20 })
const pagination = computed(() =>
  Object.assign(
    { total: 1, pageSize: 10, current: 1, "show-page-size": true },
    props.pagination
  )
);
const rowSelection = computed(() => {
  const defaultConfig = {
    type: "checkbox", //行选择器的类型
    showCheckedAll: true, //是否显示全选选择器
    onlyCurrent: false //是否仅展示当前页的 keys（切换分页时清空 keys）
  };

  if (props.rowSelection) {
    return {
      ...defaultConfig,
      ...(props.rowSelection || {})
    };
  }
  return void 0;
});

// 优化全选
function onSelectAll(checked) {
  const key = attr["row-key"] || "id";
  const data = toRaw(attr.data) || [];
  if (!data.length) {
    console.warn("查询失败 没有data数据");
    return;
  }
  if (checked) {
    emits(
      "select",
      data.filter((item) => !item.disabled).map((item) => item[key])
    );
  } else {
    emits("select", []);
  }
}
</script>

<style lang="less" scoped>
::v-deep(.minStatue) {
  --color: #242424;
  color: var(--color);
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  &::before {
    content: "";
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: var(--color);
    margin-right: 6px;
    flex-shrink: 0;
  }
  &::after {
    content: attr(data-text);
  }

  &.blue {
    --color: #0054f7;
  }
  &.red {
    --color: #f53f3f;
  }
  &.yellow {
    --color: #f9b300;
  }
  &.grey {
    --color: #bec7d6;
  }
}
</style>
