import { createApp } from "vue";
import { createPinia } from "pinia";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import App from "./App.vue";
import router from "./router";

const app = createApp(App); //创建Vue应用实例，传入根组件App.vue作为参数

app.use(createPinia()); //使用Pinia进行状态管理，createPinia()函数创建一个新的Pinia实例，并将其传递给app.use()方法来注册到Vue应用中
app.use(router); //使用Vue Router进行路由管理
app.use(ElementPlus); //使用Element Plus组件库
app.mount("#app"); //挂载到index.html中的<div id="app"></div>元素上
