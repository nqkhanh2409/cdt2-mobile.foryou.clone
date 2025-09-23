<template>
  <ion-page>
    <app-header title="Quản lý nhà"> </app-header>

    <ion-content fullscreen fixed-slot-placement="before" class="main-content">
      <Loading :is-open="nha.isLoading.list" />

      <ion-list class="main-list">
        <!-- STATS -->
        <div v-for="(stat, index) in stats" :key="index" class="section section-last">
          <div class="title text-grey">
            <h5>{{ stat.name }}</h5>

            <div :class="stat.name === 'Tình trạng' ? 'scroll-container' : 'stat-container'">
              <ion-card v-for="(item, index) in stat.data" :key="index" :class="['ion-text-center stat-card', stat.name === 'Tình trạng' ? 'stat-card-20' : '', item.classCard]">
                <ion-card-content>
                  <span>{{ item.label }}</span>
                  <p :class="item.classValue">{{ item.value }}</p>
                </ion-card-content>
              </ion-card>
            </div>
          </div>
        </div>

        <!-- Danh sách nhà -->
        <div class="section section-last">
          <div class="title text-grey"><h5>Danh sách nhà</h5></div>

          <ion-item
            v-for="(item, key) in nha.nhaList"
            button
            :key="key"
            :detail="false"
            :lines="key === nha.nhaList.length - 1 ? 'none' : 'full'"
            @click="(isDetailModalOpen = true), (nha.selectedNha = item)"
          >
            <ion-label>
              <div class="sub-title">
                <ion-badge mode="ios" color="medium"> {{ item.ten }} </ion-badge>
                <ion-badge mode="ios" color="secondary"> {{ item.nhom }} </ion-badge>
              </div>
              <ion-note>{{ item.dia_chi }}</ion-note>
            </ion-label>

            <div class="action-icons">
              <ion-button mode="ios" size="small" fill="outline" @click.stop="openLocation(item.vi_tri)">
                <ion-icon slot="icon-only" :icon="location" />
              </ion-button>
            </div>
          </ion-item>
        </div>
      </ion-list>

      <Home_ChiTiet v-if="isDetailModalOpen" v-model:isOpen="isDetailModalOpen" />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonCard, IonCardContent, IonList, IonItem, IonLabel, IonBadge, IonNote, IonButton, IonIcon } from "@ionic/vue";
import { computed, onMounted, ref, watch } from "vue";
import { location } from "ionicons/icons";
import { useNhaStore } from "@/stores/nha";
import Loading from "@/components/Loading/Loading.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import Home_ChiTiet from "./chitiet/Home_ChiTiet.vue";
import "./HomePage.css";

const nha = useNhaStore();
const isDetailModalOpen = ref(false);
const stats = computed(() => [
  {
    name: "Sơ lược",
    data: [
      { label: "Tổng nhà", value: nha.statsList.countNha ?? 0, classCard: "boxtq", classValue: "" },
      { label: "Sản phẩm", value: nha.statsList.countPhong ?? 0, classCard: "boxtq", classValue: "" },
      { label: "Khách", value: nha.statsList.countKhach ?? 0, classCard: "boxtq", classValue: "" },
    ],
  },
  {
    name: "Tình trạng",
    data: [
      { label: "Cho thuê", value: nha.statsList.countChoThue ?? 0, classCard: "boxtq", classValue: "text-success" },
      { label: "Hết HĐ", value: nha.statsList.countHetHD ?? 0, classCard: "boxtq", classValue: "text-warning" },
      { label: "Trống", value: nha.statsList.countTrong ?? 0, classCard: "boxtq", classValue: "text-danger" },
      { label: "Báo trả", value: nha.statsList.countBaoTra ?? 0, classCard: "boxtq", classValue: "text-pink" },
      { label: "Giữ chỗ", value: nha.statsList.countGiuCho ?? 0, classCard: "boxtq", classValue: "text-blue" },
    ],
  },
]);

const openLocation = (url: string) => {
  if (!url) return;
  window.open(url, "_system"); // mở ngoài app
};

onMounted(() => {
  nha.getListNha();
});

watch(isDetailModalOpen, (isOpenModal) => {
  if (!isOpenModal) {
    nha.selectedNha = {};
    nha.nhaDetail = {};
    nha.statsDetail = {};
  }
});
</script>
