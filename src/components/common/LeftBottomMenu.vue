<template>
  <div class="row_nw_fs_ce menu_container">
    <div class="row_nw_fs_ce menu_inbox">
      <div class="row_nw_fs_ce menu_one">
        <div class="row_nw_ce_ce menu_one_icon">
          <svg xmlns="http://www.w3.org/2000/svg" class="menu_one_icon_show" viewBox="0 0 24 24">
            <path
              d="M3.504 10.61c-.022-.53.04-.721.223-.83.654-.427 1.346-.8 2.067-1.114.09-.03.28-.086.277.004.055 1.023-.106 3.232-.082 3.873l.026 4.43c.002.875-.085 1.364-.053 1.706a.573.573 0 0 1-.062.286.537.537 0 0 1-.194.21c-.6.469-.87.343-1.826.329-.079.063-.207.16-.27.129-.064-.032-.072-.195-.073-.306-.022-1.415.124-3.125.015-4.559-.11-1.434.025-2.627-.048-4.159Z">
            </path>
            <path
              d="M8.015 12.91c-.022-.53.04-.72.223-.829.654-.427 1.346-.8 2.067-1.114.09-.03.28-.086.277.004.054 1.023-.186 1.74-.163 2.381l-.013 3.684c.002.875-.125.617-.094.96a.572.572 0 0 1-.062.285.537.537 0 0 1-.194.21c-.599.47-.869.344-1.825.33-.08.063-.208.16-.272.128-.063-.032-.07-.195-.072-.306-.022-1.414.205-1.632.096-3.066-.11-1.434.105-1.135.032-2.667Z">
            </path>
            <path
              d="M13.149 6.869c-.01-.53.055-.72.241-.824a14.069 14.069 0 0 1 2.093-1.065c.091-.028.282-.08.277.01.03 1.024-.114 5.47-.106 6.111l-.078 4.43c-.018.874-.072 2.854-.048 3.197a.573.573 0 0 1-.07.284.537.537 0 0 1-.198.206c-.61.455-.877.323-1.833.286-.08.061-.211.155-.274.122-.063-.033-.066-.197-.065-.308.011-1.414.153-4.614.078-6.05-.076-1.436.02-4.866-.017-6.4Z">
            </path>
            <path
              d="M17.701 10.61c-.023-.53.039-.721.222-.83.655-.427 1.346-.8 2.068-1.114.09-.03.28-.086.276.004.055 1.023-.105 3.232-.082 3.873l.027 4.43c.002.875-.085 1.364-.054 1.706a.572.572 0 0 1-.062.286.537.537 0 0 1-.194.21c-.599.469-.869.343-1.825.329-.079.063-.208.16-.271.129-.064-.032-.071-.195-.073-.306-.022-1.415.125-3.125.015-4.559-.109-1.434.026-2.627-.047-4.159Z">
            </path>
          </svg>
        </div>
        <div class="row_nw_ce_ce menu_one_label">ON</div>
      </div>

      <div class="row_nw_fs_ce menu_two">
        <div class="row_nw_ce_ce menu_two_label">ABOUT</div>
      </div>

      <div class="row_nw_fs_ce menu_two">
        <div class="row_nw_ce_ce menu_two_label">CREDITS</div>
      </div>

      <div class="row_nw_fs_ce menu_two">
        <div class="row_nw_ce_ce menu_two_label">PRIVACY POLICY</div>
      </div>

      <div class="row_nw_fs_ce menu_share">
        <div class="row_nw_ce_ce menu_share_label">SHARE</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
.menu_container {
  position: fixed;
  width: max-content;
  height: 3rem;
  bottom: 2rem;
  left: 2rem;
  z-index: 9999;
}

.menu_inbox {
  width: max-content;
  height: 100%;
  background: transparent;
}

.menu_one {
  width: max-content;
  height: 100%;
  cursor: pointer;
  margin-right: 2rem;
}

.menu_one_icon {
  width: 2rem;
  height: 2rem;
  margin-right: 0.5rem;
}

.menu_one_icon_show {
  width: 100%;
  height: 100%;
  fill: rgba(255, 255, 255, 1);
}

.menu_one_label {
  width: max-content;
  height: 100%;
  font-size: 1rem;
  color: rgba(255, 255, 255, 1);
  font-weight: 500;
}

.menu_two {
  width: max-content;
  height: 100%;
  cursor: pointer;
  margin-right: 1.5rem;
}

.menu_two_label {
  width: max-content;
  height: 100%;
  font-size: 1rem;
  color: rgba(255, 255, 255, 1);
  font-weight: 500;
}

.menu_share {
  width: max-content;
  height: 100%;
  cursor: pointer;
}

.menu_share_label {
  width: max-content;
  height: 100%;
  font-size: 1rem;
  color: rgba(255, 255, 255, 1);
  font-weight: 500;
}
</style>
