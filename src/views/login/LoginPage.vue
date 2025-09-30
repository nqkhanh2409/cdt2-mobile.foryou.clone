<template>
  <ion-page>
    <ion-content fullscreen class="login-content">
      <Loading :is-open="auth.isLoading" />

      <div class="center-wrapper">
        <div class="header-wrapper">
          <div class="header-wave">
            <div class="text-title ion-text-center">
              <img src="/src/assets/images/logo.png" width="80" />
              <ion-text color="light">
                <h5>QUẢN LÝ NHÀ TRỌ TỪ A-Z</h5>
              </ion-text>
            </div>
          </div>
          <img src="/src/assets/images/waves.svg" width="100%" />
        </div>

        <form class="login-form" @submit.prevent="handleSubmit">
          <ion-item lines="full">
            <ion-icon :icon="callOutline" slot="start" />
            <ion-input v-model="phone" placeholder="Số điện thoại" type="number" clear-input />
          </ion-item>

          <ion-item lines="full">
            <ion-icon :icon="lockClosedOutline" slot="start" />
            <ion-input v-model="password" placeholder="Mật khẩu" type="password" clear-input />
          </ion-item>

          <ion-text v-if="auth.status.error" color="danger" class="error-text">
            <p>{{ auth.status.error }}</p>
          </ion-text>

          <ion-button mode="ios" expand="block" type="submit">Đăng nhập</ion-button>
          <!-- <ion-text class="forgot-password">Quên mật khẩu?</ion-text> -->
        </form>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { IonPage, IonContent, IonItem, IonInput, IonButton, IonText, IonIcon } from "@ionic/vue";
import { callOutline, lockClosedOutline } from "ionicons/icons";
import { Capacitor } from "@capacitor/core";
import { Keyboard } from "@capacitor/keyboard";
import { useAuthStore } from "@/stores/auth";
import Loading from "@/components/Loading/Loading.vue";
import "./LoginPage.css";

const auth = useAuthStore();
const phone = ref("");
const password = ref("");

const handleSubmit = async () => {
  const result = await auth.login(phone.value, password.value);
  if (result) {
    phone.value = "";
    password.value = "";
  }
};

onMounted(() => {
  if (Capacitor.isNativePlatform()) {
    Keyboard.addListener("keyboardWillShow", (info) => {
      const offset = Math.min(info.keyboardHeight, 100);
      document.body.style.setProperty("--keyboard-offset", offset + "px");
      document.body.classList.add("keyboard-open");
    });

    Keyboard.addListener("keyboardWillHide", () => {
      document.body.style.removeProperty("--keyboard-offset");
      document.body.classList.remove("keyboard-open");
    });
  }
});

onBeforeUnmount(() => {
  if (Capacitor.isNativePlatform()) Keyboard.removeAllListeners();
});
</script>
