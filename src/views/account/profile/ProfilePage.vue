<template>
  <BaseModal title="Thông tin cá nhân" contentClass="main-content" :isOpen="isOpen" @close="closeModal">
    <template #content>
      <ion-item lines="full">
        <ion-label>
          <ion-text>
            Tên: <strong>{{ auth.user?.full_name }}</strong>
          </ion-text>
        </ion-label>
      </ion-item>

      <ion-item lines="none">
        <ion-label>
          <ion-text>
            Số điện thoại: <strong>{{ auth.user?.phone }}</strong>
          </ion-text>
        </ion-label>
      </ion-item>

      <ion-list class="main-list">
        <div class="section section-last">
          <div class="title text-grey"><h5>Danh sách nhà</h5></div>
          <ion-item v-for="(nha, key) in auth.user?.allNhaCDT" :key="key" :detail="false" :lines="key === auth.user?.allNhaCDT.length - 1 ? 'none' : 'full'">
            <ion-label>
              <div>
                <ion-text>Nhà {{ key + 1 }}</ion-text>
                <ion-badge mode="ios" color="light"> {{ nha.ten }} </ion-badge>
              </div>
            </ion-label>

            <ion-text color="medium"> {{ formatDate(nha.created_at) }} </ion-text>
          </ion-item>
        </div>
      </ion-list>

      <ion-card v-if="deviceInfo" color="medium" mode="ios">
        <ion-card-header>
          <ion-card-title>Model: {{ deviceInfo.info.model }}</ion-card-title>
          <ion-card-subtitle>Manufacturer: {{ deviceInfo.info.manufacturer }}</ion-card-subtitle>
        </ion-card-header>

        <ion-card-content>
          <ion-list>
            <ion-item>
              <ion-label>UUID</ion-label>
              <ion-note slot="end">{{ deviceInfo.id.identifier }}</ion-note>
            </ion-item>

            <ion-item>
              <ion-label>Platform</ion-label>
              <ion-note slot="end">{{ deviceInfo.info.platform }}</ion-note>
            </ion-item>

            <ion-item>
              <ion-label>OS Version</ion-label>
              <ion-note slot="end">{{ deviceInfo.info.osVersion }}</ion-note>
            </ion-item>

            <ion-item>
              <ion-label>App đang dùng bộ nhớ</ion-label>
              <ion-note slot="end">{{ formatBytes(deviceInfo.info.memUsed) }}</ion-note>
            </ion-item>

            <ion-item>
              <ion-label>Giả lập?</ion-label>
              <ion-note slot="end">{{ deviceInfo.info.isVirtual ? "Có" : "Không" }}</ion-note>
            </ion-item>

            <ion-item lines="none">
              <ion-label>WebView Version</ion-label>
              <ion-note slot="end">{{ deviceInfo.info.webViewVersion }}</ion-note>
            </ion-item>
          </ion-list>
        </ion-card-content>
      </ion-card>

      <ion-spinner v-else name="dots"></ion-spinner>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { IonLabel, IonBadge, IonList, IonItem, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonNote, IonSpinner } from "@ionic/vue";
import { Device } from "@capacitor/device";
import { formatDate } from "@/utils/helper";
import { useAuthStore } from "@/stores/auth";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import "./ProfilePage.css";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const auth = useAuthStore();
const deviceInfo = ref<any>(null);

const closeModal = () => emit("update:isOpen", false);
const formatBytes = (bytes?: number) => {
  if (!bytes) return "0 B";
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(2)} ${sizes[i]}`;
};

onMounted(async () => {
  const info = await Device.getInfo();
  const id = await Device.getId();
  deviceInfo.value = { info, id };
});
</script>
