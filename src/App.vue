<template>
  <ion-app>
    <ion-router-outlet />
  </ion-app>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { IonApp, IonRouterOutlet } from "@ionic/vue";
import { Preferences } from "@capacitor/preferences";
import { PushNotifications } from "@capacitor/push-notifications";

onMounted(async () => {
  // Yêu cầu quyền thông báo
  const permission = await PushNotifications.requestPermissions();
  if (permission.receive === "granted") {
    PushNotifications.register(); // Đăng ký FCM
  }

  // Lắng nghe token
  PushNotifications.addListener("registration", async (token) => {
    console.log("FCM Token:", token.value);

    // Gửi token này về server Laravel để lưu trữ
    await Preferences.set({ key: "fcm_token", value: token.value });
  });

  // Lỗi đăng ký
  PushNotifications.addListener("registrationError", (err) => {
    console.error("Registration error:", err);
  });

  // Nhận thông báo khi app foreground
  PushNotifications.addListener("pushNotificationReceived", (notification) => {
    console.log("Notification received:", notification);
    alert("Notification received: " + notification.title + " - " + notification.body);
    // Có thể hiển thị custom toast tại đây
  });

  // Click vào notification khi app background
  PushNotifications.addListener("pushNotificationActionPerformed", (result) => {
    console.log("Notification click:", result.notification);
    // Có thể điều hướng hoặc xử lý logic khác tại đây
    window.focus();
  });
});
</script>
