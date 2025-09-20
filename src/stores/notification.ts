import { defineStore } from "pinia";
import { ref } from "vue";
import { useAuthStore } from "./auth";
import api from "@/utils/axios";

const prefix = "thong-bao";

export const useNotificationStore = defineStore("notification", () => {
  const auth = useAuthStore();

  const notifications = ref<Record<string, any>[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  // 📌 Lấy danh sách thông báo
  const fetchNotifications = async () => {
    loading.value = true;
    error.value = null;
    try {
      const res = await api.post(`${prefix}/getListHoatDong`, {
        id_user: auth.user?.id,
        da_xem: null,
      });
      console.log(res.data);

      if (!res.data.status) {
        error.value = res.data.message;
        return;
      }

      notifications.value = res.data.allHoatDong;
    } catch (err: any) {
      console.error("Fetch notifications error:", err);
      error.value = "Không tải được thông báo";
    } finally {
      loading.value = false;
    }
  };

  // 📌 Đánh dấu 1 thông báo là đã đọc
  const markAsRead = async (id: number | string) => {
    const noti = notifications.value.find((n: any) => n.id === id);
    if (noti) noti.da_xem = true;

    try {
      await api.post(`${prefix}/updateHoatDong`, {
        id_hoat_dong: id,
        filed: "da_xem",
        data: 1,
      });
    } catch (err) {
      console.error("Mark read failed:", err);
    }
  };

  // // 📌 Đánh dấu tất cả là đã đọc
  // const markAllAsRead = async () => {
  //   notifications.value.forEach((n: any) => (n.read = true));
  //   try {
  //     await api.post(`/notifications/read-all`);
  //   } catch (err) {
  //     console.error("Mark all read failed:", err);
  //   }
  // };

  // // 📌 Xoá 1 thông báo
  // const removeNotification = async (id: number | string) => {
  //   notifications.value = notifications.value.filter((n: any) => n.id !== id);
  //   try {
  //     await api.delete(`/notifications/${id}`);
  //   } catch (err) {
  //     console.error("Remove notification failed:", err);
  //   }
  // };

  // Lưu FCM token
  const saveFcmToken = async (fcm_token: string) => {
    try {
      const res = await api.post(`${prefix}/saveFcmToken`, {
        id_user: auth.user?.id,
        fcm_token: fcm_token,
      });
      console.log(res.data);

      if (!res.data.status) {
        return;
      }

      console.log("Saved FCM Token successfully");
    } catch (err: any) {
      console.error("Fetch notifications error:", err);
    } finally {
    }
  };

  return {
    notifications,
    loading,
    error,
    fetchNotifications,
    markAsRead,
    // markAllAsRead,
    // removeNotification,
    saveFcmToken,
  };
});
