<template>
  <div class="page-view page-auth">
    <a-tree :data="menu" :fieldNames="fieldNames"> </a-tree>
  </div>
</template>

<script setup>
import { ref, reactive, h, computed, toRaw } from "vue";
// import { usePermissionStore } from "@/stores/modules/permission.js";
import Icon from "@/components/Icon.vue";
// const permissionStore = usePermissionStore();
const fieldNames = {};

const menu = computed(() => {
  // const list = toRaw(permissionStore.frontMenuList);
  const list = [];
  console.log(list);
  const deep = function (arr, callback, parent = {}) {
    const result = [];
    arr.forEach((element) => {
      const newParent = callback({ ...element }, parent) || element;
      result.push(newParent);
      if (Array.isArray(element.children) && element.children.length) {
        newParent.children = deep(element.children, callback, newParent);
      }
    });
    return result;
  };
  console.log(
    deep(list, (e) => {
      return Object.assign(
        {},
        {
          title: e.label,
          key: e.path,
          children: e.children,
          icon: e.icon
        }
      );
    })
  );
  return deep(list, (e) => {
    return Object.assign(
      {},
      {
        title: e.label,
        key: e.path,
        children: e.children,
        icon: () => h(Icon, { name: e.icon })
      }
    );
  });
});
</script>

<style lang="less" scoped>
.page-auth {
  padding: 10px 10px;
}
</style>
