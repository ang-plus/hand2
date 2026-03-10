import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL), // 创建一个路由实例，import.meta.env.BASE_URL是一个环境变量，表示应用的基础路径
  routes: [
    {
      path: "/",
      name: "login",
      component: () => import("../views/Login/MyLogin.vue"),
    },
    {
      path: "/home",
      name: "home",
      component: () => import("../views/Home/MyHome.vue"), //路由懒加载，当访问该路由时才会加载对应的组件
      children: [
        {
          path: "page1",
          name: "Page1",
          component: () => import("../views/Page1.vue"),
        },
        {
          path: "page2",
          name: "Page2",
          component: () => import("../views/Page2.vue"),
        },
        {
          path: "page3",
          name: "Page3",
          component: () => import("../views/Page3.vue"),
        },
        {
          path: "page4",
          name: "Page4",
          component: () => import("../views/Page4.vue"),
        },
        {
          path: "page5",
          name: "Page5",
          component: () => import("../views/Page5.vue"),
        },
        {
          path: "page6",
          name: "Page6",
          component: () => import("../views/Page6.vue"),
        },
      ],
    },
  ],
});

export default router;
