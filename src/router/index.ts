import { createRouter, createWebHashHistory, RouteRecordRaw } from "vue-router";
import Home from "@/views/home.vue";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/kksoSearch",
    name: "KksoSearch",
    component: () => import("@/views/kksoSearch.vue"), // 懒加载组件
  },
  {
    path: "/zresoSearch",
    name: "ZresoSearch",
    component: () => import("@/views/zresoSearch.vue"), // 懒加载组件
  },
  {
    path: "/daohang",
    name: "Daohang",
    component: () => import("@/views/daohang.vue"), // 懒加载组件
  },
  {
    path: "/emperor",
    name: "Emperor",
    component: () => import("@/views/emperor.vue"), // 懒加载组件
  },
  {
    path: "/cultivator",
    name: "Cultivator",
    component: () => import("@/views/cultivator.vue"), // 懒加载组件
  },
  {
    path: "/xiyang",
    name: "Xiyang",
    component: () => import("@/views/xiyang.vue"), // 懒加载组件
  },
  {
    path: "/nezha",
    name: "Nezha",
    component: () => import("@/views/nezha.vue"), // 懒加载组件
  },
  {
    path: "/birthday",
    name: "Birthday",
    component: () => import("@/views/birthdayList.vue"), // 懒加载组件
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
