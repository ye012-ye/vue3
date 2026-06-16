import { createApp } from "vue";
//引入跟组件
import App from "./App.vue";
//引入pinia
import { createPinia } from "pinia";
//引入路由器
// import router from "./router";
//创建应用
const app = createApp(App)

//创建pinia
const pinia = createPinia()
app.use(pinia)
//使用路由
// app.use(router)
app.mount('#app')