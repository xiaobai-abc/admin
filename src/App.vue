<script setup>
import CustomLoading from "@/components/PageLoading/CustomLoading.vue";
import ThemeConfig from "@/components/ThemeConfig/index.vue";
import { useUserStore } from "@/stores/modules/user.js";
import { useRoute } from "vue-router";
const userStore = useUserStore();
const route = useRoute();
</script>

<template>
  <!-- <CustomLoading
    :loading="!userStore.lastUpdateTime && route.path !== '/login'"
  ></CustomLoading> -->
  <ThemeConfig></ThemeConfig>
  <a-config-provider size="large">
    <RouterView />
  </a-config-provider>
  <Teleport to="body">
    <div class="hiddenDiv">
      <!-- 用于复制 -->
      <input id="copyInput" type="text" />
    </div>
  </Teleport>
</template>

<style scoped lang="less">
// @import url("https://at.alicdn.com/t/c/font_4902806_3vnkimnsabq.css?spm=a313x.manage_type_myprojects.i1.11.7ff53a81rQXoWO&file=font_4902806_3vnkimnsabq.css");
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
