<template>
  <ion-app>
    <ion-router-outlet />
    <ion-toast
      mode="ios"
      position="top"
      swipe-gesture="vertical"
      class="main-toast"
      icon=""
      :is-open="isToastOpen"
      :header="header"
      :message="message"
      :duration="5000"
      @didDismiss="setOpen(false)"
    />
  </ion-app>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { IonApp, IonRouterOutlet, IonToast } from "@ionic/vue";
import { Capacitor } from "@capacitor/core";
import { Preferences } from "@capacitor/preferences";
import { PushNotifications } from "@capacitor/push-notifications";
import { useNotificationStore } from "./stores/notification";

const isToastOpen = ref(false);
const header = ref("");
const message = ref("");
const setOpen = (state: boolean, title: string = "", body: string = "") => {
  if (!state) {
    header.value = "";
    message.value = "";
  } else {
    header.value = title;
    message.value = body;
  }
  isToastOpen.value = state;
};

onMounted(async () => {
  const notiStore = useNotificationStore();

  if (Capacitor.isNativePlatform()) {
    /** Yêu cầu quyền thông báo **/
    const permission = await PushNotifications.requestPermissions();
    if (permission.receive === "granted") PushNotifications.register(); // Đăng ký FCM

    /** Lắng nghe token **/
    PushNotifications.addListener("registration", async (token) => {
      console.log("FCM Token:", token.value);
      // Gửi token này về server để lưu trữ
      await Preferences.set({ key: "fcm_token", value: token.value });
    });

    /** Lỗi đăng ký **/
    PushNotifications.addListener("registrationError", (err) => {
      console.error("Registration error:", err);
    });

    /** Nhận thông báo khi app foreground **/
    PushNotifications.addListener("pushNotificationReceived", async (notification) => {
      console.log("Notification received:", notification);
      // Có thể hiển thị custom toast tại đây
      await notiStore.fetchNotifications();
      setOpen(true, notification.title, notification.body);
    });

    /** Click vào notification khi app background **/
    PushNotifications.addListener("pushNotificationActionPerformed", (result) => {
      console.log("Notification click:", result.notification);
      // Có thể điều hướng hoặc xử lý logic khác tại đây
      window.focus();
    });
  }
});
</script>
