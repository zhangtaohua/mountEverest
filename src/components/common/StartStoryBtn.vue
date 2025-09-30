<template>
  <div class="row_nw_ce_ce ssb_box">
    <div class="row_nw_ce_ce"></div>
  </div>
</template>

<script setup lang="ts">
  import { ref, nextTick, provide, reactive } from "vue";
</script>

<style scoped>
  .ssb_box {
    position: fixed;
    width: 7.5rem;
    height: 7.5rem;
    z-index: 9999;
    bottom: 2rem;
    right: 2rem;
  }
</style>
