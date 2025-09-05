<template>
  <ion-page>
    <app-header title="Quản lý nhà"> </app-header>

    <ion-content fullscreen fixed-slot-placement="before" class="main-content">
      <ion-list class="sucoList">
        <!-- SƠ LƯỢC -->
        <ion-text color="medium">
          <h5 class="text-lg font-bold mb-2">SƠ LƯỢC</h5>
        </ion-text>
        <ion-grid>
          <ion-row>
            <ion-col size="4">
              <ion-card color="light" class="ion-text-center">
                <ion-card-content>
                  <h2 class="text-xl font-bold">{{ summary.houses }}</h2>
                  <p class="text-sm text-gray-500">Tổng nhà</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="4">
              <ion-card color="light" class="ion-text-center">
                <ion-card-content>
                  <h2 class="text-xl font-bold">{{ summary.products }}</h2>
                  <p class="text-sm text-gray-500">Sản phẩm</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="4">
              <ion-card color="light" class="ion-text-center">
                <ion-card-content>
                  <h2 class="text-xl font-bold">{{ summary.customers }}</h2>
                  <p class="text-sm text-gray-500">Khách</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <!-- TÌNH TRẠNG -->
        <ion-text color="medium">
          <h5 class="text-lg font-bold mb-2 mt-4">TÌNH TRẠNG</h5>
        </ion-text>
        <ion-grid>
          <ion-row>
            <ion-col size="4" v-for="(item, index) in status" :key="index">
              <ion-card color="light" class="ion-text-center">
                <ion-card-content>
                  <h2 :style="{ color: item.color }" class="text-xl font-bold">
                    {{ item.value }}
                  </h2>
                  <p class="text-sm text-gray-500">{{ item.label }}</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
        </ion-grid>

        <ion-text color="medium">
          <h5 class="text-lg font-bold mb-2 mt-4">DANH SÁCH NHÀ</h5>
        </ion-text>

        <ion-item v-for="key in 100" button :key="key" :detail="false" :lines="key === 101 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
          <ion-label>
            <ion-badge mode="ios" color="medium"> A{{ key }} </ion-badge>
            <ion-note>123 ABC, Phường XYZ, Gò Vấp, Hồ Chí Minh</ion-note>
          </ion-label>

          <ion-icon :icon="location" />
        </ion-item>
      </ion-list>

      <Home_ChiTiet v-if="isDetailModalOpen" v-model:isOpen="isDetailModalOpen" />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonText, IonList, IonItem, IonLabel, IonBadge, IonNote, IonIcon } from "@ionic/vue";
import { location } from "ionicons/icons";
import { ref } from "vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import Home_ChiTiet from "./chitiet/Home_ChiTiet.vue";
import "./HomePage.css";

const isDetailModalOpen = ref(false);

const summary = {
  houses: 8,
  products: 55,
  customers: 74,
};

const status = [
  { label: "Cho thuê", value: 48, color: "green" },
  { label: "Hết HĐ", value: 23, color: "orange" },
  { label: "Trống", value: 6, color: "red" },
  { label: "Báo trả", value: 0, color: "magenta" },
  { label: "Giữ chỗ", value: 1, color: "blue" },
];
</script>
