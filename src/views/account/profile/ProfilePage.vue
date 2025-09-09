<template>
  <BaseModal title="Thông tin cá nhân" contentClass="main-content" :isOpen="isOpen" @close="closeModal">
    <template #content>
      <ion-item lines="full">
        <ion-label>
          <ion-text>Tên: <strong>Đỗ Hoàng Nam</strong></ion-text>
        </ion-label>
      </ion-item>

      <ion-item lines="none">
        <ion-label>
          <ion-text>Số điện thoại: <strong>0976257246</strong></ion-text>
        </ion-label>
      </ion-item>

      <ion-list class="main-list">
        <ion-text color="medium"><h5>Danh sách nhà</h5></ion-text>
        <ion-item v-for="key in 4" button :key="key" :detail="false" :lines="key === 5 - 1 ? 'none' : 'full'">
          <ion-label>
            <div>
              <ion-text>Nhà {{ key }}</ion-text>
              <ion-badge mode="ios" color="light"> EH02 </ion-badge>
            </div>
          </ion-label>

          <ion-text color="medium"> 19/08/2025 </ion-text>
        </ion-item>
      </ion-list>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonLabel, IonBadge, IonList, IonItem, IonText } from "@ionic/vue";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import "./ProfilePage.css";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const closeModal = () => emit("update:isOpen", false);
</script>
