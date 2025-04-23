<template>
  <div class="parameter" :class="{ show: showSearch }">
    <!-- 组件 检索 -->
    <div class="parHead">
      <h2 class="enter-x">{{ title || "标题" }}</h2>
      <div class="btnUse">
        <template v-if="pick.length">
          <a-trigger trigger="click" show-arrow :unmount-on-close="false">
            <a-button class="-enter-x">
              <template #icon>
                <icon-filter />
              </template>
              筛选
            </a-button>
            <template #content>
              <div class="filterView">
                <Pick
                  @change-value="emits('filter', $event)"
                  :pickData="pick"
                  v-bind="pickProps"
                ></Pick>
              </div>
            </template>
          </a-trigger>
        </template>
        <a-button
          v-if="model"
          :class="{ lightBlueBtn: showSearch }"
          class="-enter-x"
          @click="showSearch = !showSearch"
        >
          <template #icon>
            <icon-search />
          </template>
          检索
        </a-button>
        <slot name="more"></slot>
      </div>
    </div>

    <div class="searchView" v-if="model">
      <div class="paramsList">
        <a-form class="form" :model="model || {}" ref="formRef">
          <slot name="params" :onSearch="onSearch"> </slot>
        </a-form>
      </div>
      <div class="hr"></div>
      <div class="handler">
        <a-space direction="vertical" fill>
          <a-button class="lightYellowBtn" @click="onSearch">
            <template #icon>
              <icon-search />
            </template>
            检索
          </a-button>

          <a-button @click="emits('handler', 'refresh')">
            <template #icon>
              <icon-refresh />
            </template>
            刷新
          </a-button>
        </a-space>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, toRaw } from "vue";
import Pick from "./Pick.vue";
const emits = defineEmits(["handler", "filter"]);
const props = defineProps({
  title: String,
  model: {
    type: Object,
    default: () => {}
  },
  pick: {
    type: Array,
    default: () => []
  },
  pickProps: {
    //pick 透传
    type: Object,
    default: () => {}
  }
});

const formRef = ref(null); //表单ref
const showSearch = ref(false); //是否展示搜索条件

function onSearch() {
  formRef.value
    .validate()
    .then(() => {
      emits("handler", "search", toRaw(props.model));
      // emits("handler", "search", toRaw(props.model));
    })
    .catch(() => {});
}
</script>

<style lang="less" scoped>
.parameter {
  display: grid;
  grid-template-rows: 52px 0fr;
  transition: all 0.25s;
  // row-gap: 8px;
  margin-bottom: 6px;
  &.show {
    grid-template-rows: 52px 1fr;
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
      font-size: 16px;
    }

    .btnUse {
      button {
        margin-left: 16px;
        &.active {
          background-color: #f1f6ff;
          color: #0054f7;
        }
      }
    }
  }

  .searchView {
    display: grid;
    grid-template-columns: 1fr 30px auto;
    min-height: 0;
    overflow: hidden;
    // padding-bottom: 10px;
    border-bottom: 2px solid transparent;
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
    .paramsList {
      flex: 1;

      .form {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(315px, 1fr));
        // grid-template-rows: repeat(auto-fill,28px);
        // justify-items: end;
        grid-gap: 16px 25px;
        align-content: flex-start;
      }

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
      margin: 16px 15px;
      background-color: #e5e6eb;
      min-height: 50px;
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
