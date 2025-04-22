<script setup>
import CustomLoading from "@/components/PageLoading/CustomLoading.vue";
import ThemeConfig from "@/components/ThemeConfig/index.vue";
import { useUserStore } from "@/stores/modules/user.js";
import { useRoute } from "vue-router";
const userStore = useUserStore();
const route = useRoute(); 
</script>

<template>
  <CustomLoading
    :loading="!userStore.lastUpdateTime && route.path !== '/login'"
  ></CustomLoading>
  <ThemeConfig></ThemeConfig>
  <RouterView />
  <Teleport to="body">
    <div class="hiddenDiv">
      <!-- 用于复制 -->
      <input id="copyInput" type="text" />
    </div>
  </Teleport>
</template>

<style scoped lang="less">
#app {
  min-width: 1200px;
}

.hiddenDiv {
  overflow: hidden;
  position: absolute;
  left: 110%;
  top: 100%;
  height: 0;
  width: 0;
}
</style>
