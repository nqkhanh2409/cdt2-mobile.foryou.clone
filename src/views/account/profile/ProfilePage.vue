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
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonLabel, IonBadge, IonList, IonItem, IonText } from "@ionic/vue";
import { useAuthStore } from "@/stores/auth";
import { formatDate } from "@/utils/helper";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import "./ProfilePage.css";

const props = defineProps<{
  isOpen: boolean;
}>();

const auth = useAuthStore();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const closeModal = () => emit("update:isOpen", false);
</script>
