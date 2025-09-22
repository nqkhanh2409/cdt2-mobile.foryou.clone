import { defineStore } from "pinia";
import { ref } from "vue";
import { useAuthStore } from "./auth";
import api from "@/utils/axios";

const prefix = "thong-bao";

export const useNotificationStore = defineStore("notification", () => {
  const auth = useAuthStore();

  const notifications = ref<Record<string, any>[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  // 📌 Lấy danh sách thông báo
  const fetchNotifications = async () => {
    isLoading.value = true;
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

      const newNotifications = res.data.allHoatDong;
      // Kiểm tra và chỉ lấy những thông báo chưa có trong danh sách hiện tại
      const uniqueNotifications = newNotifications.filter((newNotification: any) => {
        return !notifications.value.some((existingNotification: any) => existingNotification.id === newNotification.id);
      });

      // Thêm các thông báo mới vào danh sách hiện tại
      if (uniqueNotifications.length > 0) notifications.value = [...uniqueNotifications, ...notifications.value];
    } catch (err: any) {
      console.error("Fetch notifications error:", err);
      error.value = "Không tải được thông báo";
    } finally {
      isLoading.value = false;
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

  const saveFcmToken = async (fcm_token: string) => {
    try {
      const res = await api.post(`${prefix}/saveFcmToken`, {
        id_user: auth.user?.id,
        fcm_token: fcm_token,
      });
      console.log(res.data);

      if (!res.data.status) {
        return false;
      }

      return true;
    } catch (err: any) {
      console.error("Save FCM Token error:", err);
    } finally {
    }
  };

  const destroyFcmToken = async () => {
    try {
      const res = await api.post(`${prefix}/destroyFcmToken`, { id_user: auth.user?.id });
      console.log(res.data);

      if (!res.data.status) {
        return false;
      }

      return true;
    } catch (err: any) {
      console.error("Destroy FCM Token error:", err);
    } finally {
    }
  };

  return {
    notifications,
    isLoading,
    error,
    fetchNotifications,
    markAsRead,
    // markAllAsRead,
    // removeNotification,
    saveFcmToken,
    destroyFcmToken,
  };
});
