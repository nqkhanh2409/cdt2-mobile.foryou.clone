<template>
  <ion-page>
    <app-header title="Đ.xuất t.toán">
      <SegmentFab
        v-model="segmentValue"
        :options="[
          { value: 'Khách tạo', label: 'Khách tạo' },
          { value: 'Nhân viên', label: 'Nhân viên' },
          { value: 'Lịch sử', label: 'Lịch sử' },
          { value: 'Test 1', label: 'Test 1' },
          { value: 'Test 2', label: 'Test 2' },
          { value: 'Test 3', label: 'Test 3' },
          { value: 'Test 4', label: 'Test 4' },
          { value: 'Test 5', label: 'Test 5' },
        ]"
        @change="onSegmentChanged"
      />

      <p class="summary-text">Tổng tiền: <span>1.234.567</span> | Nhân viên ABC nhận: <span>0</span></p>
    </app-header>

    <ion-content fullscreen fixed-slot-placement="before" class="main-content">
      <ion-list class="dexuatthanhtoanList">
        <ion-item v-for="key in 100" :key="key" :lines="key === 101 - 1 ? 'none' : 'full'">
          <ion-thumbnail slot="start">
            <img src="https://placehold.co/400" />
          </ion-thumbnail>

          <ion-label>
            <div class="line1">
              <strong>Tiêu đề {{ key }}</strong>
            </div>
            <div class="line2">Phụ đề {{ key }}</div>
            <div class="line3">Mô tả chi tiết {{ key }}</div>
          </ion-label>

          <ion-badge mode="ios" :color="statusColor">
            {{ filter.tinhtrang }}
          </ion-badge>
        </ion-item>
      </ion-list>

      <ion-fab horizontal="end" vertical="bottom" slot="fixed" class="action-buttons">
        <ion-fab-button color="secondary" class="ion-margin-bottom" @click="isFilterOpen = true">
          <ion-icon :icon="hasFilter ? funnel : funnelOutline" />
        </ion-fab-button>

        <ion-fab-button color="danger" @click="isAddModalOpen = true">
          <ion-icon :icon="add" />
        </ion-fab-button>
      </ion-fab>

      <FilterModal title="Bộ lọc đ.xuất t.toán" v-model:isOpen="isFilterOpen" v-model="filter" :defaultFilter="defaultFilter" :selects="selectConfigs" />

      <ThongTinPhieuChi_Them v-model:isOpen="isAddModalOpen" />
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonLabel, IonList, IonItem, IonThumbnail, IonIcon, IonFab, IonFabButton, IonBadge } from "@ionic/vue";
import { funnelOutline, funnel, add } from "ionicons/icons";
import { computed, ref } from "vue";

import FilterModal from "@/components/Modal/FilterModal/FilterModal.vue";
import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import ThongTinPhieuChi_Them from "./thongtinphieuchi/ThongTinPhieuChi_Them.vue";
import "./HoadonPage.css";

const defaultFilter = {
  tinhtrang: "Mới",
};

const selectConfigs = [{ key: "tinhtrang", label: "Tình trạng", options: ["Mới", "Chờ duyệt", "Dự chi", "Hoàn thành"] }];

const segmentValue = ref("Khách tạo");
const isAddModalOpen = ref(false);
const filter = ref({ ...defaultFilter });
const isFilterOpen = ref(false);

const hasFilter = computed(() => Object.values(filter.value).some((v) => v !== "Mới"));
const statusColor = computed(() => {
  if (filter.value.tinhtrang === "Mới") return "primary";
  if (filter.value.tinhtrang === "Chờ duyệt") return "warning";
  if (filter.value.tinhtrang === "Dự chi") return "tertiary";
  if (filter.value.tinhtrang === "Hoàn thành") return "success";
});

const onSegmentChanged = (value: string) => {
  console.log("Segment changed:", value);
};
</script>
