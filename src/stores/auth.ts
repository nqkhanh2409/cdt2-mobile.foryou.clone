import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { Preferences } from "@capacitor/preferences";
import api from "@/utils/axios";
import router from "@/router";

export const useAuthStore = defineStore("auth", () => {
  const user = ref<Record<string, any> | null>(null);

  const isLoading = ref(false);

  const isAuthenticated = computed(() => user.value !== null);

  const status = ref<{
    info: string | null;
    success: string | null;
    error: string | null;
  }>({ info: null, success: null, error: null });

  const resetAllStatus = () => (status.value = { info: null, success: null, error: null });

  const setLoading = () => (isLoading.value = !isLoading.value);

  const loadUserFromStorage = async () => {
    const stored = await Preferences.get({ key: "user" });
    if (stored.value) user.value = JSON.parse(stored.value);
  };

  const login = async (phone: string, password: string) => {
    resetAllStatus();

    if (!phone || !password) {
      status.value.error = "Vui lòng nhập đầy đủ số điện thoại và mật khẩu.";
      return;
    }

    setLoading();

    try {
      const res = await api.post("/account/login_submit", { phone, password });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return;
      }

      user.value = { ...res.data.data.user };
      await Preferences.set({ key: "user", value: JSON.stringify(user.value) });
      router.push("/tabs");
    } catch (err) {
      console.error("Login failed:", err);
    } finally {
      setLoading();
    }
  };

  const logout = async () => {
    user.value = null;
    await Preferences.remove({ key: "user" });
    router.push("/login");
  };

  return { user, isLoading, isAuthenticated, status, loadUserFromStorage, login, logout };
});
