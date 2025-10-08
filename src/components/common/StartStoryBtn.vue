<template>
  <div  ref="ssbRef" class="row_nw_ce_ce ssb_box">
    <div class="ssb_bigcircle" :style="bigCircleStyle"></div>
    <div class="ssb_smallcircle" :style="smallCircleStyle"></div>
    <div class="row_nw_ce_ce ssb_text_box">
      <svg class="ssb_text_show" :style="storyStyle" viewBox="0 0 112 112" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <path id="startStoryPath" fill="none" stroke="none" stroke-width="2"
            d="M56,56m54,0a54,54 0 1,1 -108,0a54,54 0 1,1 108,0">
          </path>
        </defs>
        <text transform="rotate(0 56 56)">
          <textPath href="#startStoryPath" startOffset="50%" text-anchor="middle">
            <tspan dy="0.75em">
              <tspan>&#160;</tspan>
              <tspan>Start the story</tspan>
              <tspan>&#160;</tspan>
            </tspan>
          </textPath>
        </text>
        <text transform="rotate(180 56 56)">
          <textPath href="#startStoryPath" startOffset="50%" text-anchor="middle">
            <tspan dy="0.75em">
              <tspan>&#160;</tspan>
              <tspan>Start the story</tspan>
              <tspan>&#160;</tspan>
            </tspan>
          </textPath>
        </text>
      </svg>
    </div>
    <div v-if="!isAlreadySetStyle" class="row_nw_ce_ce ssb_dash_circle">
      <svg class="ssb_dash_circle_show" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80">
        <circle data-v-338ffcbd="" cx="40" cy="40" r="32" fill="none" stroke-dasharray="4 8">
        </circle>
      </svg>
    </div>

    <div class="row_nw_ce_ce ssb_spark">
      <svg class="ssb_spark_show" :style="sparkStyle" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
        <path fill-rule="evenodd"
          d="M15.193 9.424c-.197.13-.264.34-.243.907.029.704.04 1.784.05 2.91l-.68-.688c-1.147-1.162-2.551-2.585-3.04-3.029-.065-.07-.156.126-.197.222-.162.497-.176.878-.192 1.29-.01.272-.02.558-.075.9-.047.232.053.427.469.813.48.441 1.176 1.122 1.913 1.846-.912.009-1.96 0-2.901-.01-.773-.006-1.474-.013-1.97-.008-.119 0-.293.008-.322.076-.03.067.085.206.16.29.268.272.51.468.742.656.297.241.58.47.89.832a.647.647 0 00.551.277c.334-.029 1.196-.026 2.06-.023l.236.001h.727c-.697.722-1.583 1.593-2.367 2.362-.551.542-1.051 1.033-1.398 1.386-.084.085-.203.213-.175.282.027.068.206.086.319.093.382.002.69-.03.989-.062.38-.04.742-.078 1.216-.04a.648.648 0 00.587-.195c.216-.257.827-.863 1.44-1.472l.167-.166.975-.975c.032 1.063.019 2.531.007 3.804a118.49 118.49 0 00-.008 1.97c0 .119.007.293.075.322.068.03.207-.085.291-.16.272-.268.467-.51.656-.742.24-.297.47-.58.831-.89a.647.647 0 00.278-.551c-.03-.335-.026-1.196-.023-2.06V18.43c.694.674 1.503 1.499 2.224 2.233a126.24 126.24 0 001.386 1.398c.085.084.213.202.282.175.068-.028.086-.206.093-.319.002-.382-.03-.69-.062-.989-.04-.38-.078-.742-.04-1.216a.647.647 0 00-.195-.587c-.257-.216-.864-.827-1.473-1.44l-.166-.167-.835-.836 1.216.008c1.633.01 3.632.023 4.292-.009.096.005.021-.199-.018-.296-.237-.466-.496-.745-.776-1.047-.185-.2-.38-.41-.583-.69-.13-.198-.34-.265-.907-.244-.704.03-1.785.04-2.91.05l-.194.002.549-.542c1.162-1.148 2.585-2.552 3.029-3.04.07-.066-.126-.157-.222-.197-.498-.162-.878-.177-1.29-.192a7.145 7.145 0 01-.9-.076c-.232-.047-.427.053-.814.47a86.358 86.358 0 01-1.684 1.748l.002-.288c.01-1.633.024-3.632-.008-4.292.004-.096-.2-.021-.296.018-.466.237-.746.496-1.048.776-.2.185-.41.38-.69.583z"
          clip-rule="evenodd"></path>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { fill } from "es-toolkit";
import { ref, nextTick, provide, reactive, onMounted, onUnmounted } from "vue";

const isAlreadySetStyle = ref(false);
const ssbRef = ref(null);

const bigCircleStyle = reactive({
  width: "5rem",
  height: "5rem",
  left: "1.25rem",
  top: "1.25rem",
})


const smallCircleStyle = reactive({
  width: "0.125rem",
  height: "0.125rem",
})

const storyStyle = reactive({
  fill: "rgba(255, 228, 84, 1)",
});

const sparkStyle = reactive({
  fill: "rgba(0, 0, 0, 1)",
  transform: "rotate(0deg)",
});

let startAniTimer = null;
const  changeStylesHd = () => {
  if (isAlreadySetStyle.value) {
    return
  };
  isAlreadySetStyle.value = true;
  storyStyle.fill = "rgba(0, 0, 0, 1)";
  sparkStyle.fill = "rgba(255, 228, 84, 1)";

  bigCircleStyle.width = "8.5rem";
  bigCircleStyle.height = "8.5rem";
  bigCircleStyle.top = "-0.5rem";
  bigCircleStyle.left = "-0.5rem";

  smallCircleStyle.width = "5rem";
  smallCircleStyle.height = "5rem";

  if (startAniTimer) {
    clearTimeout(startAniTimer);
  }

  startAniTimer = setTimeout(() => {
    sparkStyle.transform = "rotate(180deg)";
  }, 350);
}

let aniTimer = null;
 const resetStylesHd = () => {
  if (!isAlreadySetStyle.value) {
    return
  };
  isAlreadySetStyle.value = false;

  bigCircleStyle.width = "5rem";
  bigCircleStyle.height = "5rem";
  bigCircleStyle.top = "1.25rem";
  bigCircleStyle.left = "1.25rem";

  smallCircleStyle.width = "0.125rem";
  smallCircleStyle.height = "0.125rem";

  if (aniTimer) {
    clearTimeout(aniTimer);
  }

  aniTimer = setTimeout(() => {
    storyStyle.fill = "rgba(255, 228, 84, 1)";
    sparkStyle.fill = "rgba(0, 0, 0, 1)";
    sparkStyle.transform = "rotate(0deg)";
  }, 350);
}


const stylesHd = (event) => {
  if(!ssbRef.value) {
    return
  };
  const { left, top, width, height } = ssbRef.value.getBoundingClientRect();
  const x = event.clientX;
  const y = event.clientY;
  if (x >= left && x <= left + width && y >= top && y <= top + height) {
    changeStylesHd();
  } else {
    resetStylesHd();
  }
};

onMounted(() => {
  document.body.addEventListener("mousemove", stylesHd);
});

onUnmounted(() => {
  document.body.removeEventListener("mousemove", stylesHd);
});


</script>

<style scoped>
.ssb_box_mask {
  position: fixed;
  z-index: 9998;
  width: 100vw;
  height: 100vh;
  left: 0rem;
  top: 0rem;
  background: rgba(255, 0, 0, 1);
}

.ssb_box {
  position: fixed;
  width: 7.5rem;
  height: 7.5rem;
  z-index: 9999;
  bottom: 2rem;
  right: 2rem;
}

.ssb_bigcircle {
  position: absolute;
  width: 5rem;
  height: 5rem;
  border-radius: 50%;
  background: rgba(255, 228, 84, 1);
  top: 1.25rem;
  left: 1.25rem;
  z-index: 1;
  transition: all 1s ease;
}

.ssb_smallcircle {
  width: 0.125rem;
  height: 0.125rem;
  border-radius: 50%;
  background: rgba(22, 22, 22, 1);
  z-index: 2;
  transition: all 1s ease;
}

.ssb_text_box {
  position: absolute;
  width: 7.5rem;
  height: 7.5rem;
  left: 0rem;
  top: 0rem;
  overflow: hidden;
  z-index: 3;
}

.ssb_text_show {
  width: 100%;
  height: 100%;
  fill: rgba(255, 228, 84, 1);
  animation: spin 5s linear infinite;
}

.ssb_dash_circle {
  position: absolute;
  width: 5rem;
  height: 5rem;
  top: 1.25rem;
  left: 1.25rem;
  z-index: 4;
}

.ssb_dash_circle_show {
  width: 100%;
  height: 100%;
  stroke: rgba(0, 0, 0, 1);
  transform-origin: center;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

.ssb_spark {
  position: absolute;
  width: 2.5rem;
  height: 2.5rem;
  top: 2.5rem;
  left: 2.5rem;
  z-index: 4;
}

.ssb_spark_show {
  width: 100%;
  height: 100%;
  fill: rgba(0, 0, 0, 1);
  transform: rotate(0deg);
  transition: all 1s ease;
  transform-origin: center;
}
</style>
