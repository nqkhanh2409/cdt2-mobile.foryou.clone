<template>
  <ion-page>
    <app-header title="Quản lý nhà"> </app-header>

    <ion-content fullscreen fixed-slot-placement="before" class="main-content">
      <ion-list class="main-list">
        <!-- STATS -->
        <template v-for="(stat, index) in stats" :key="index">
          <ion-text color="medium">
            <h5>{{ stat.name }}</h5>
          </ion-text>
          <ion-grid>
            <ion-row>
              <ion-col size="4" v-for="(item, index) in stat.data" :key="index">
                <ion-card :class="['ion-text-center stat-card', item.classCard]">
                  <ion-card-content>
                    <span>{{ item.label }}</span>
                    <p :class="item.classValue">{{ item.value }}</p>
                  </ion-card-content>
                </ion-card>
              </ion-col>
            </ion-row>
          </ion-grid>
        </template>

        <!-- Danh sách nhà -->
        <ion-text color="medium"><h5>Danh sách nhà</h5></ion-text>
        <ion-item v-for="key in 10" button :key="key" :detail="false" :lines="key === 11 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
          <ion-label>
            <ion-badge mode="ios" color="medium"> A{{ key }} </ion-badge>
            <ion-note>123 ABC, Phường XYZ, Gò Vấp, Hồ Chí Minh</ion-note>
          </ion-label>

          <ion-icon color="warning" :icon="location" />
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

const stats = {
  summaryList: {
    name: "Sơ lược",
    data: [
      { label: "Tổng nhà", value: 8, classCard: "boxtq", classValue: "" },
      { label: "Sản phẩm", value: 55, classCard: "boxtq", classValue: "" },
      { label: "Khách", value: 74, classCard: "boxtq", classValue: "" },
    ],
  },

  statusList: {
    name: "Tình trạng",
    data: [
      { label: "Cho thuê", value: 48, classCard: "boxtq", classValue: "text-success" },
      { label: "Hết HĐ", value: 23, classCard: "boxtq", classValue: "text-warning" },
      { label: "Trống", value: 6, classCard: "boxtq", classValue: "text-danger" },
      { label: "Báo trả", value: 0, classCard: "boxtq", classValue: "text-pink" },
      { label: "Giữ chỗ", value: 1, classCard: "boxtq", classValue: "text-blue" },
    ],
  },
};
</script>
