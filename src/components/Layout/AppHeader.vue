<template>
  <ion-header class="app-header">
    <Loading :is-open="auth.isLoading" />

    <ion-toolbar class="main-toolbar header-page">
      <ion-title class="text-white">{{ title }}</ion-title>
      <ion-buttons slot="end">
        <ion-button class="button-badge-wrapper" @click="isNotificationModalOpen = true">
          <ion-icon :icon="notifications" slot="icon-only" class="text-white" />
          <ion-badge mode="ios" color="danger">{{ countUnreadNotifications > 99 ? "99+" : countUnreadNotifications }}</ion-badge>
        </ion-button>

        <ion-button @click="openPopover($event)">
          <ion-icon :icon="personCircle" slot="icon-only" class="text-white" />
        </ion-button>

        <ion-popover mode="ios" :is-open="isPopoverOpen" :event="popoverEvent" :dismiss-on-select="true" @didDismiss="isPopoverOpen = false">
          <ion-content>
            <ion-list>
              <ion-item button lines="full" :detail="false" @click="isProfileModalOpen = true">
                <ion-icon slot="start" :icon="person" />
                <ion-label>Hồ sơ</ion-label>
              </ion-item>
              <ion-item button lines="full" :detail="false" @click="isChangePasswordModalOpen = true">
                <ion-icon slot="start" :icon="lockClosed" />
                <ion-label>Đổi mật khẩu</ion-label>
              </ion-item>
              <ion-item button id="logoutBtn" lines="none" :detail="false">
                <ion-icon slot="start" color="danger" :icon="logOut" />
                <ion-label color="danger">Đăng xuất</ion-label>
              </ion-item>

              <ion-alert trigger="logoutBtn" header="Xác nhận đăng xuất?" :buttons="alertButtons" class="alert-logout"></ion-alert>
            </ion-list>
          </ion-content>
        </ion-popover>
      </ion-buttons>
    </ion-toolbar>

    <ion-toolbar mode="md" class="sub-toolbar" v-if="$slots.default">
      <slot></slot>
    </ion-toolbar>

    <NotificationPage v-if="isNotificationModalOpen" v-model:isOpen="isNotificationModalOpen" />
    <ProfilePage v-if="isProfileModalOpen" v-model:isOpen="isProfileModalOpen" />
    <ChangepasswordPage v-if="isChangePasswordModalOpen" v-model:isOpen="isChangePasswordModalOpen" />
  </ion-header>
</template>

<script setup lang="ts">
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon, IonBadge, IonPopover, IonContent, IonList, IonItem, IonLabel, IonAlert } from "@ionic/vue";
import { notifications, logOut, lockClosed, person, personCircle } from "ionicons/icons";
import { computed, onMounted, ref } from "vue";

import { useAuthStore } from "@/stores/auth";
import { useNotificationStore } from "@/stores/notification";
import ChangepasswordPage from "@/views/account/changepassword/ChangepasswordPage.vue";
import NotificationPage from "@/views/account/notification/NotificationPage.vue";
import ProfilePage from "@/views/account/profile/ProfilePage.vue";
import Loading from "../Loading/Loading.vue";
import "./Layout.css";

defineProps({
  title: { type: String, default: "Tiêu đề" },
});

const auth = useAuthStore();
const notiStore = useNotificationStore();
const isProfileModalOpen = ref(false);
const isChangePasswordModalOpen = ref(false);
const isNotificationModalOpen = ref(false);
const isPopoverOpen = ref(false);
const popoverEvent = ref<MouseEvent | null>(null);
const alertButtons = [
  {
    text: "Huỷ",
    cssClass: "alert-btn-cancel",
    handler: () => {},
  },
  {
    text: "OK",
    cssClass: "alert-btn-ok",
    handler: () => auth.logout(),
  },
];

const openPopover = (ev: MouseEvent) => {
  popoverEvent.value = ev; // gán event click
  isPopoverOpen.value = true;
};

const countUnreadNotifications = computed(() => {
  let count = 0;
  notiStore.notifications.forEach((n: any) => (!n.da_xem ? count++ : null));
  return count;
});

onMounted(() => {
  notiStore.fetchNotifications();
});
</script>
