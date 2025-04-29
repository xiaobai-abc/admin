<template>
  <div class="page-view page-auth">
    <a-tree :data="treeData" :fieldNames="fieldNames" />
  </div>
</template>

<script setup>
import { ref, reactive, h, computed, toRaw } from "vue";
import { usePermissionStore } from "@/stores/modules/permission.js";
const permissionStore = usePermissionStore();
const fieldNames = {};
const treeData = [
  { 
    title: "Trunk 0-0",
    key: "0-0",
    children: [
      {
        title: "Branch 0-0-0",
        key: "0-0-0",
        disabled: true,
        children: [
          {
            title: "Leaf",
            key: "0-0-0-0"
          },
          {
            title: "Leaf",
            key: "0-0-0-1"
          }
        ]
      },
      {
        title: "Branch 0-0-1",
        key: "0-0-1",
        children: [
          {
            title: "Leaf",
            key: "0-0-1-0"
          }
        ]
      }
    ]
  }
];
const menu = computed(() => {
  const list = toRaw(permissionStore.frontMenuList);
  console.log(list);
  return [];
});
</script>

<style lang="less" scoped>
.page-auth {
  padding: 10px 10px;
}
</style>
