import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { Preferences } from "@capacitor/preferences";
import api from "@/utils/axios";
import router from "@/router";
import { useNotificationStore } from "./notification";

const prefix = "account";

export const useAuthStore = defineStore("auth", () => {
  const notiStore = useNotificationStore();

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
      const res = await api.post(`${prefix}/login_submit`, { phone, password });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return false;
      }

      user.value = { ...res.data.data.user };
      await Preferences.set({ key: "user", value: JSON.stringify(user.value) });

      // Thông báo
      const fcm_token = await Preferences.get({ key: "fcm_token" });
      if (fcm_token.value) notiStore.saveFcmToken(fcm_token.value);

      router.push("/tabs");
      return true;
    } catch (err) {
      console.error("Login failed:", err);
      return false;
    } finally {
      setLoading();
    }
  };

  const logout = async () => {
    setLoading();
    await Preferences.remove({ key: "user" });
    await notiStore.destroyFcmToken();
    user.value = null;
    setLoading();
    router.push("/login");
  };

  const reset_password = async (password_old: string, password: string, password_confirm: string) => {
    resetAllStatus();

    if (!password_old || !password || !password_confirm) {
      status.value.error = "Vui lòng nhập đầy đủ thông tin";
      return;
    }

    if (password_old.length < 6 || password.length < 6 || password_confirm.length < 6) {
      status.value.error = "Mật khẩu phải trên 6 ký tự ";
      return;
    }

    setLoading();

    try {
      const res = await api.post(`${prefix}/reset_password`, { password_old, password, password_confirm, user_token: user.value?.user_token });
      console.log(res.data);

      if (!res.data.original.status) {
        status.value.error = res.data.original.message;
        return false;
      }

      status.value.success = res.data.original.message;
      return true;
    } catch (err) {
      console.error("Change Password failed:", err);
    } finally {
      setLoading();
    }
  };

  return { user, isLoading, isAuthenticated, status, loadUserFromStorage, login, logout, reset_password };
});
