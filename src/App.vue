<template>
  <div class="app_container">
  </div>
</template>

<script setup lang="ts">
  import { ref, nextTick, provide } from "vue";
  import { useWindowResize } from "@/hooks/useWindowSize";
  useWindowResize();

  const reloadApp = async () => {
    await nextTick();
    window.location.reload();
  };

  provide("reloadApp", reloadApp);
</script>

<style scoped>
  .app_container {
    width: 100vw;
    height: 100vh;
    margin: 0;
    padding: 0;
    overflow: scroll;
  }

  .app_container::-webkit-scrollbar {
    display: none;
  }
</style>
