<template>
  <div class="Breadcrumb">
    <a-breadcrumb>
      <a-breadcrumb-item>
        <icon-unordered-list />
      </a-breadcrumb-item>

      <a-breadcrumb-item v-for="item in matched">
        {{ item.name }}
      </a-breadcrumb-item>
    </a-breadcrumb>
  </div>
</template>

<script setup>
import { computed, toRaw, unref } from "vue";
import { useRoute } from "vue-router";
import { NOTFOUND_NAME } from "../../router/constant";

const route = useRoute();

const matched = computed(() => {
  const name = route.name;
  if (name === NOTFOUND_NAME) return [{ name: "not-found" }];
  return route.matched
    .map((e) => {
      const meta = e.meta || {};
      if (meta.title) {
        return {
          path: e.path,
          name: meta.title
        };
      }
      if (meta.breadcrumb) {
        return { path: e.path, name: meta.breadcrumb(route) };
      }
    })
    .filter((e) => e);
});
// console.log(unref(matched), JSON.parse(JSON.stringify(route)));
</script>

<style lang="less" scoped>
.Breadcrumb {
  padding: 14px 0;
}
</style>
