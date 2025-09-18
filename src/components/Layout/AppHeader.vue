<template>
  <ion-header class="app-header">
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

    <BaseModal title="Thông báo" :scrollY="notiStore.notifications.length === 0 ? false : true" :isOpen="isNotificationModalOpen" @close="isNotificationModalOpen = false">
      <!-- <template #subToolbar>
        <SegmentFab
          v-model="segmentValue"
          :options="[
            { value: 'Hệ thống', label: 'Hệ thống' },
            { value: 'Tin tức', label: 'Tin tức' },
            { value: 'Sự kiện', label: 'Sự kiện' },
          ]"
          @change="onSegmentChanged"
        />
      </template> -->

      <template #content>
        <!-- <div class="ion-text-right">
          <ion-button mode="ios" color="danger" fill="clear" size="small" :disabled="notiStore.notifications.length > 0 ? false : true" @click="deleteAll">Xóa tất cả</ion-button>
          <ion-button mode="ios" fill="clear" size="small" :disabled="notiStore.notifications.length > 0 ? false : true" @click="markAllAsRead">Đọc tất cả</ion-button>
        </div> -->

        <ion-list v-if="notiStore.notifications.length" ref="listRef">
          <transition-group name="ios-swipe" tag="div" class="transition-wrapper">
            <div v-for="(notification, index) in notiStore.notifications" :key="notification.id" class="ios-swipe-item">
              <ion-item-sliding>
                <ion-item button :detail="false" :lines="index === notiStore.notifications.length - 1 ? 'none' : 'full'" :color="notification.da_xem ? 'light' : ''">
                  <ion-avatar class="avatar" slot="start">
                    <template v-if="notification.user">
                      <img v-if="notification.user.avatar" :src="`${AD_IMAGES_URL}/images/user/${notification.user.avatar}`" />
                      <img v-else :src="`${FORYOU_IMAGES_URL}/template/img/avatar/admin.png`" />
                    </template>
                    <img v-else :src="`${FORYOU_IMAGES_URL}/template/img/avatar/admin.png`" />
                  </ion-avatar>

                  <ion-label>
                    <ion-text :color="notification.da_xem ? 'medium' : ''">
                      <h2>{{ notification.noi_dung }}: {{ formatMoney(Number(notification.so_tien)) }}</h2>
                    </ion-text>
                    <ion-text :color="notification.da_xem ? 'medium' : ''">
                      <p>{{ formatTime(notification.created_at) + " " + formatDate(notification.created_at) }}</p>
                    </ion-text>
                  </ion-label>
                </ion-item>

                <ion-item-options slot="end">
                  <ion-item-option v-if="!notification.da_xem" color="secondary" @click="markAsRead(notification)">
                    <ion-icon slot="icon-only" :icon="checkmark" />
                  </ion-item-option>
                  <!-- <ion-item-option color="danger" @click="deleteNotification(notification)">
                    <ion-icon slot="icon-only" :icon="trash" />
                  </ion-item-option> -->
                </ion-item-options>
              </ion-item-sliding>
            </div>
          </transition-group>
        </ion-list>

        <div v-else class="no-data">
          <h4>Không có thông báo nào</h4>
        </div>
      </template>
    </BaseModal>

    <ProfilePage v-if="isProfileModalOpen" v-model:isOpen="isProfileModalOpen" />
    <ChangepasswordPage v-if="isChangePasswordModalOpen" v-model:isOpen="isChangePasswordModalOpen" />
  </ion-header>
</template>

<script setup lang="ts">
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonIcon,
  IonBadge,
  IonPopover,
  IonContent,
  IonList,
  IonItemSliding,
  IonItem,
  IonItemOptions,
  IonItemOption,
  IonLabel,
  IonText,
  IonAlert,
  IonAvatar,
} from "@ionic/vue";
import { checkmark, notifications, trash, logOut, lockClosed, person, personCircle } from "ionicons/icons";
import { computed, onMounted, ref, watch } from "vue";
import { AD_IMAGES_URL, formatDate, formatMoney, formatTime, FORYOU_IMAGES_URL } from "@/utils/helper";

import { useAuthStore } from "@/stores/auth";
import { useNotificationStore } from "@/stores/notification";
import ChangepasswordPage from "@/views/account/changepassword/ChangepasswordPage.vue";
import ProfilePage from "@/views/account/profile/ProfilePage.vue";
import BaseModal from "../Modal/BaseModal/BaseModal.vue";
import SegmentFab from "../SegmentFab/SegmentFab.vue";
import "./Layout.css";

defineProps({
  title: { type: String, default: "Tiêu đề" },
});

const date = new Date();

const notiStore = useNotificationStore();
const isProfileModalOpen = ref(false);
const isChangePasswordModalOpen = ref(false);
const segmentValue = ref("Hệ thống");
const listRef = ref<InstanceType<typeof IonList> | null>(null);
const notificationsList = ref<any>([]);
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
    handler: () => useAuthStore().logout(),
  },
];

const openPopover = (ev: MouseEvent) => {
  popoverEvent.value = ev; // gán event click
  isPopoverOpen.value = true;
};

const markAsRead = async (item: any) => {
  await listRef.value?.$el.closeSlidingItems();
  notiStore.markAsRead(item.id);
};

const markAllAsRead = async () => {
  await listRef.value?.$el.closeSlidingItems();
  notificationsList.value.forEach((n: any) => (n.read = true));
};

const deleteNotification = async (item: any) => {
  await listRef.value?.$el.closeSlidingItems();
  setTimeout(() => {
    notificationsList.value = notificationsList.value.filter((n: any) => n.id !== item.id);
  }, 120);
};

const deleteAll = async () => {
  await listRef.value?.$el.closeSlidingItems();
  setTimeout(() => {
    notificationsList.value = [];
  }, 250);
};

const generateNotifications = () => {
  notificationsList.value = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    title: `Thông báo số ${i + 1}`,
    date: `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`,
    read: false,
  }));
};

const generateOneNotification = () => {
  notificationsList.value.unshift({
    id: Math.random() * 10000,
    title: `Thông báo mới`,
    date: `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`,
    read: false,
  });
};

const onSegmentChanged = (value: string) => {
  console.log("Segment changed:", value);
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
