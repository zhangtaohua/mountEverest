<template>
  <div v-if="cursor.isEnter" class="row_nw_fs_ce cursor_box" :style="cursor.style">
    <div class="row_nw_ce_ce cursor_img">
      <img class="cursor_img_show" :style="cursor.imgStyle" src="@/assets/images/icons/cursor.jpg" alt="cursor" />
      <div
        v-if="!cursor.isDiscovering"
        class="row_nw_ce_ce cursor_title_rbox"
        :class="{ cursor_title_lbox: cursor.isLeft, cursor_title_box_dec: !cursor.isAnimation }"
      >
        <div class="cursor_title_dec" :style="cursor.decStyle"></div>
        <span class="cursor_title_tipshow" :class="{ cursor_title_tiphidden: !cursor.isShowTips }">
          CLICK TO DISCOVER
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ref, nextTick, provide, reactive } from "vue";
  import { useWindowResize } from "@/hooks/useWindowSize";
  const { windowSize, pxToRem } = useWindowResize();

  const refRem = 12;

  const cursor = reactive({
    isLoaded: false,
    isEnter: true,
    isAnimation: false,
    isShowTips: false,
    isLeft: false,
    isDiscovering: false,
    style: {
      top: "0px",
      left: "0px",
    },
    imgStyle: {
      transform: "rotate(0deg)",
    },
    decStyle: {
      width: "0px",
    },
  });

  let aniTimer = null;
  const clearTimer = () => {
    if (aniTimer) {
      clearInterval(aniTimer);
    }
    aniTimer = null;
  };

  const mouseenterHd = () => {
    cursor.isEnter = true;
    cursor.isAnimation = true;

    clearTimer();
    let width = 0;
    aniTimer = setInterval(() => {
      width = width + 1;

      cursor.decStyle.width = width + "%";
      cursor.imgStyle.transform = `rotate(${0.9 * width}deg)`;
      if (width >= 50) {
        cursor.isShowTips = true;
      }
      if (width >= 100) {
        cursor.isAnimation = false;
        cursor.decStyle.width = "0%";
        clearTimer();
      }
    }, 10);
  };

  const mouseleaveHd = () => {
    cursor.isAnimation = true;

    clearTimer();
    let width = 100;
    cursor.isShowTips = false;
    aniTimer = setInterval(() => {
      width = width - 1;

      cursor.decStyle.width = width + "%";
      cursor.imgStyle.transform = `rotate(${0.9 * width}deg)`;
      if (width <= 0) {
        cursor.isAnimation = false;
        cursor.isEnter = false;
        clearTimer();
      }
    }, 10);
  };

  const mouseHoverHd = (event: any) => {
    cursor.isEnter = true;
    const { x, y } = event;
    cursor.style.top = y + "px";
    cursor.style.left = x + "px";
    const offPx = Math.abs(windowSize.width - x);
    const offRem = pxToRem(offPx);
    if (offRem < refRem) {
      cursor.isLeft = true;
    } else {
      cursor.isLeft = false;
    }
  };

  const mouseClickHd = (event: any) => {
    cursor.isDiscovering = true;
    // TODO
    // 还需要进入下一步
    document.removeEventListener("click", mouseClickHd);
  };

  document.body.addEventListener("mouseenter", mouseenterHd);
  document.body.addEventListener("mouseleave", mouseleaveHd);
  document.body.addEventListener("mousemove", mouseHoverHd);
  document.body.addEventListener("click", mouseClickHd);
</script>

<style scoped>
  .cursor_box {
    position: fixed;
    width: 2rem;
    height: 2rem;
    z-index: 99999;
  }

  .cursor_img {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }

  .cursor_img_show {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    transform: rotate();
  }

  .cursor_title_rbox {
    position: absolute;
    width: 11.25rem;
    height: 1.5rem;
    left: 2.75rem;
    font-size: 1rem;
    color: rgba(33, 33, 33, 1);
  }

  .cursor_title_lbox {
    position: absolute;
    width: 11.25rem;
    height: 1.5rem;
    left: -12rem;
    font-size: 1rem;
    color: rgba(33, 33, 33, 1);
  }

  .cursor_title_box_dec {
    background-color: rgba(200, 200, 200, 1);
  }

  .cursor_title_dec {
    position: absolute;
    width: 100%;
    height: 1.5rem;
    left: 0;
    top: 0;
    background: linear-gradient(90deg, rgb(255, 228, 84) 0%, rgba(205, 184, 84, 0.8) 44%, rgb(124, 132, 1) 100%);
    z-index: 1;
    opacity: 1;
  }

  .cursor_title_dec_hidden {
    opacity: 0;
  }

  .cursor_title_tipshow {
    opacity: 1;
    transition: all 0.5s;
    z-index: 2;
  }

  .cursor_title_tiphidden {
    opacity: 0;
    transition: all 0.5s;
  }
</style>
