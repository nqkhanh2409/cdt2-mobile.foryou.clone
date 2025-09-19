<template>
  <ion-app>
    <ion-router-outlet />
  </ion-app>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { IonApp, IonRouterOutlet } from "@ionic/vue";
import { useAuthStore } from "./stores/auth";

import { PushNotifications } from "@capacitor/push-notifications";

document.addEventListener("deviceready", async () => {
  // Yêu cầu quyền thông báo
  const permission = await PushNotifications.requestPermissions();
  if (permission.receive === "granted") {
    PushNotifications.register(); // Đăng ký FCM
  }

  // Lắng nghe token
  PushNotifications.addListener("registration", (token) => {
    console.log("FCM Token:", token.value);
    // Gửi token này về server Laravel để lưu trữ
  });

  // Lỗi đăng ký
  PushNotifications.addListener("registrationError", (err) => {
    console.error("Registration error:", err);
  });

  // Nhận thông báo khi app foreground
  PushNotifications.addListener("pushNotificationReceived", (notification) => {
    console.log("Notification received:", notification);
    // Có thể hiển thị custom toast tại đây
  });

  // Click vào notification khi app background
  PushNotifications.addListener("pushNotificationActionPerformed", (result) => {
    console.log("Notification click:", result.notification);
    // Điều hướng hoặc xử lý logic khác
  });
});

const auth = useAuthStore();

onMounted(async () => {
  await auth.loadUserFromStorage();
});
</script>
