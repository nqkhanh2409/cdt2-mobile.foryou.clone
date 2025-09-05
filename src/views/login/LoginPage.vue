<template>
  <ion-page>
    <ion-content fullscreen class="login-content">
      <div class="center-wrapper">
        <div class="header-wrapper">
          <div class="header-wave">
            <div class="text-title ion-text-center">
              <img src="/src/assets/images/logo.png" width="80" />
              <ion-text color="light">
                <h5>PHẦN MỀM QUẢN LÝ <br />NHÀ TRỌ</h5>
              </ion-text>
            </div>
          </div>
          <img src="/src/assets/images/waves.svg" width="100%" />
        </div>

        <form class="login-form" @submit.prevent="handleLogin">
          <ion-item lines="full">
            <ion-icon :icon="mailOutline" slot="start" />
            <ion-input v-model="email" placeholder="Email" type="email" clear-input />
          </ion-item>

          <ion-item lines="full">
            <ion-icon :icon="lockClosedOutline" slot="start" />
            <ion-input v-model="password" placeholder="Mật khẩu" type="password" clear-input />
          </ion-item>

          <ion-text v-if="errorMessage" color="danger" class="error-text">
            <p>{{ errorMessage }}</p>
          </ion-text>

          <ion-button mode="ios" expand="block" type="submit">Đăng nhập</ion-button>

          <ion-text class="forgot-password">Forgot Password</ion-text>
        </form>
      </div>
    </ion-content>
  </ion-page>
</template>

<script setup>
import { IonPage, IonContent, IonItem, IonInput, IonButton, IonText, IonIcon } from "@ionic/vue";
import { mailOutline, lockClosedOutline } from "ionicons/icons";
import { ref } from "vue";
import { useRouter } from "vue-router";
import "./LoginPage.css";

const router = useRouter();
const email = ref("admin@example.com");
const password = ref("");
const errorMessage = ref("");

const handleLogin = () => {
  if (!email.value || !password.value) {
    errorMessage.value = "Vui lòng nhập đầy đủ email và mật khẩu.";
    return;
  }

  if (email.value === "admin@example.com" && password.value === "123456") {
    alert("Đăng nhập thành công!");
    email.value = "";
    password.value = "";
    errorMessage.value = "";
    router.push("/tabs");
  } else {
    errorMessage.value = "Email hoặc mật khẩu không đúng.";
  }
};
</script>
