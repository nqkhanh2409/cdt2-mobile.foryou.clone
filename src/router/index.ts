import { createRouter, createWebHistory } from "@ionic/vue-router";
import { RouteRecordRaw } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const routes: Array<RouteRecordRaw> = [
  {
    path: "/",
    redirect: "/login",
  },
  {
    path: "/login",
    component: () => import("@/views/login/LoginPage.vue"),
  },
  {
    path: "/tabs/",
    component: () => import("@/components/Layout/Layout.vue"),
    children: [
      {
        path: "",
        redirect: "/tabs/tab3",
      },
      {
        path: "tab1",
        component: () => import("@/views/tabs/suco/SucoPage.vue"),
      },
      {
        path: "tab2",
        component: () => import("@/views/tabs/hoadon/HoadonPage.vue"),
      },
      {
        path: "tab3",
        component: () => import("@/views/tabs/home/HomePage.vue"),
      },
      {
        path: "tab4",
        component: () => import("@/views/tabs/thuchi/ThuchiPage.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// Navigation guard
router.beforeEach(async (to) => {
  const auth = useAuthStore();

  // Load user nếu chưa có (khi reload app)
  if (auth.user === null) await auth.loadUserFromStorage();

  if (to.path !== "/login" && !auth.isAuthenticated) return "/login";
  if (to.path === "/login" && auth.isAuthenticated) return "/tabs";
});

export default router;
