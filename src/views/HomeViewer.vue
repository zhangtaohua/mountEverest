<template>
  <LoadingProgress></LoadingProgress>
  <Cursor></Cursor>
  <StartStoryBtn></StartStoryBtn>
  <LeftBottomMenu></LeftBottomMenu>
</template>

<script setup lang="ts">
  import { ref, nextTick, provide } from "vue";
  import LoadingProgress from "@/components/common/LoadingProgress.vue";
  import Cursor from "@/components/common/Cursor.vue";
  import StartStoryBtn from "@/components/common/StartStoryBtn.vue";
  import LeftBottomMenu from "@/components/common/LeftBottomMenu.vue";
</script>

<style scoped></style>
