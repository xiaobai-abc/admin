<template>
  <div class="parameter" :class="{ show: showSearch }">
    <!-- 组件 检索 -->
    <div class="parHead">
      <h2 class="enter-x">{{ title || "标题" }}</h2>
      <div class="btnUse">
        <a-button
          v-if="model"
          :class="{ activeBtn: showSearch }"
          class="-enter-x"
          @click="showSearch = !showSearch"
        >
          <template #icon>
            <icon-search />
          </template>
          筛选
        </a-button>
        <slot name="more"></slot>
      </div>
    </div>

    <div class="searchView ms-params-view" v-if="model">
      <a-form
        :model="model || {}"
        auto-label-width
        ref="formRef"
        style="display: block"
      >
        <div class="form-view">
          <div class="paramsList">
            <slot name="params" :onSearch="onSearch"> </slot>
          </div>
          <div class="hr"></div>
          <div class="handler">
            <a-space direction="horizontal" :size="27">
              <a-button
                style="height: 50px; border-radius: 4px; font-size: 18px"
                @click="$refs.formRef.resetFields()"
              >
                重置
              </a-button>
              <a-button
                style="height: 50px; border-radius: 4px; font-size: 18px"
                @click="onSearch"
                class="lightYellowBtn"
              >
                确认
              </a-button>
            </a-space>
          </div>
        </div>
      </a-form>
    </div>
  </div>
</template>

<script setup>
import { ref, toRaw } from "vue";
const emits = defineEmits(["handler", "filter"]);
const props = defineProps({
  title: String,
  model: {
    type: Object,
    default: () => {}
  }
});

const formRef = ref(); //表单ref
const showSearch = ref(false); //是否展示搜索条件

function onSearch() {
  formRef.value
    .validate()
    .then((e) => {
      emits("handler", "search", toRaw(props.model));
    })
    .catch(() => {});
}
</script>

<style lang="less" scoped>
.parameter {
  --head-height: 74px;
  display: grid;
  // grid-template-rows: 52px 0fr;
  grid-template-rows: var(--head-height) 0fr;
  transition: all 0.25s;
  // row-gap: 8px;
  margin-bottom: 6px;
  &.show {
    grid-template-rows: var(--head-height) 1fr;
    .searchView {
      border-color: #e5e6eb;
    }
  }
  .parHead {
    display: flex;
    justify-content: space-between;
    align-items: center;

    h2 {
      // padding-left: 10px; //
      font-size: 18px;
    }

    .btnUse {
      height: auto;

      :deep(.arco-btn) {
        height: 50px;
        line-height: 1;
        padding: 0 20px;
        border-radius: 4px;
        font-size: 18px;
      }
      button {
        margin-left: 16px;
        &.active {
          background-color: #f1f6ff;
          color: #0054f7;
        }
      }
      .activeBtn {
        // background-color: #3bac65;
        // color: #fff;

        // &:hover {
        //   background-color: #2c834c;
        // }
        background-color: #3bac65;
        color: #fff;
      }
    }
  }

  .searchView {
    min-height: 0;
    overflow: hidden;
    border-bottom: 2px solid transparent;
    .form-view {
      display: grid;
      grid-template-columns: 1fr 48px auto;
      // padding-bottom: 10px;

      &::after,
      &::before {
        //底部空开
        content: "";
        display: block;
        margin-bottom: 10px;
        grid-column: 1 / -1;
      }
      &::after {
        margin-bottom: 6px;
      }
    }
    .handler {
      display: flex;
      align-items: center;
    }
    .paramsList {
      flex: 1;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(480px, 1fr));
      // grid-template-rows: repeat(auto-fill,28px);
      // justify-items: end;
      grid-gap: 16px 25px;
      align-content: flex-start;

      .gridItem {
        width: 100%;
        display: flex;
        justify-content: flex-end;
        align-items: center;
        align-content: center;
        white-space: nowrap;
        // overflow: hidden;

        .label {
          font-size: 16px;
          margin-right: 10px;
        }
      }
    }

    .hr {
      width: 2px;
      margin: 16px auto;
      background-color: #e5e6eb;
      min-height: 80px;
      border-radius: 2px;
    }
  }
}

.filterView {
  box-shadow: @boxShadow;
  // width: 110px;
  width: fit-content;
  // min-height: 200px;
}
</style>
