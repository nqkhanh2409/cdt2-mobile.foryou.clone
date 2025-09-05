import { defineStore } from "pinia";
import { ref, computed } from "vue";
import api from "@/utils/axios";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<{} | null>(JSON.parse(localStorage.getItem("user") || "null"));

  const status = ref({ info: null, success: null, error: null });

  const isAuthenticated = computed(() => user.value !== null);

  async function login(phone: number, password: string) {
    try {
      const res = await api.post("/login", { phone, password });
      user.value = { ...res.data.user, token: res.data.token };

      localStorage.setItem("user", JSON.stringify(user.value));
      return true;
    } catch (err) {
      console.error("Login failed:", err);
      return false;
    }
  }

  function logout() {
    user.value = null;
    localStorage.removeItem("user");
  }

  return { user, status, isAuthenticated, login, logout };
});
