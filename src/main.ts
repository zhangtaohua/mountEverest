import "./assets/style/normalize.css";
import "./assets/style/base.css";
import "./assets/style/flex.css";
import "./assets/style/general.css";

import { createApp } from "vue";
import { createPinia } from "pinia";
import "default-passive-events";

import App from "./App.vue";

const app = createApp(App);

app.use(createPinia());

app.mount("#app");
