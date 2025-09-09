<template>
  <ion-page>
    <app-header title="Hóa đơn">
      <SegmentFab
        v-model="segmentValue"
        :options="[
          { value: 'Thu tiền', label: 'Thu tiền' },
          { value: 'Chi tiết', label: 'Chi tiết' },
        ]"
        @change="onSegmentChanged"
      />
    </app-header>

    <ion-content fullscreen scroll-events fixed-slot-placement="before" class="main-content" ref="contentRef">
      <ion-list class="main-list">
        <ThutienPage v-if="segmentValue === 'Thu tiền'" />
        <ChitietPage v-if="segmentValue === 'Chi tiết'" />
      </ion-list>

      <FilterFab :icon="hasFilter ? funnel : funnelOutline" color="secondary" :scrollTarget="contentRef" @click="isFilterOpen = true" />

      <!-- Bộ Lọc Modal -->
      <FilterModal
        title="Bộ lọc hóa đơn"
        v-model:isOpen="isFilterOpen"
        v-model:modelValue="filters[segmentValue]"
        :defaultFilter="defaultFilters[segmentValue]"
        @handleApply="handleApply"
      >
        <template #filters="{ tempFilter }">
          <ion-item lines="none" @click="isThoiGianModalOpen = true">
            <ion-label>Thời gian</ion-label>
            <ion-text>{{ formatDate(tempFilter.thoi_gian) }}</ion-text>
          </ion-item>

          <ion-item lines="none">
            <ion-select v-model="tempFilter.nha" label="Nhà">
              <ion-select-option value="">Tất cả</ion-select-option>
              <ion-select-option v-for="(nha, index) in allNha" :key="index" :value="nha">{{ nha }}</ion-select-option>
            </ion-select>
          </ion-item>

          <ion-item v-if="segmentValue !== 'Chi tiết'" lines="none">
            <ion-select v-model="tempFilter.trang_thai" label="Trạng thái">
              <ion-select-option value="">Tất cả</ion-select-option>
              <ion-select-option v-for="(trangthai, index) in allTrangThai" :key="index" :value="trangthai">{{ trangthai }}</ion-select-option>
            </ion-select>
          </ion-item>

          <SheetModal v-model:isOpen="isThoiGianModalOpen" :initial-breakpoint="0.5" :breakpoints="[0, 0.25, 0.5]">
            <template #content>
              <ion-datetime prefer-wheel locale="vi-VN" presentation="date" placeholder="Chọn thời gian" v-model="tempFilter.thoi_gian" />
            </template>
          </SheetModal>
        </template>
      </FilterModal>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonLabel, IonList, IonItem, IonSelect, IonSelectOption, IonDatetime, IonText } from "@ionic/vue";
import { funnel, funnelOutline } from "ionicons/icons";
import { computed, ref } from "vue";
import { formatDate } from "@/utils/helper";

import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import FilterFab from "@/components/FloatingFab/FilterFab/FilterFab.vue";
import FilterModal from "@/components/Modal/FilterModal/FilterModal.vue";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import ThutienPage from "./thutien/ThutienPage.vue";
import ChitietPage from "./chitiet/ChitietPage.vue";
import "./HoadonPage.css";

const onSegmentChanged = (value: string) => {
  // console.log("Segment changed:", dataFilter.value);
};

const handleApply = () => {
  console.log(filters.value);
};

const defaultFilters = {
  "Thu tiền": {
    nha: "",
    trang_thai: "",
    thoi_gian: new Date().toISOString(),
  },
  "Chi tiết": {
    nha: "",
    thoi_gian: new Date().toISOString(),
  },
};
const allNha = ["N1", "N2", "N3"];
const allTrangThai = ["Đã thu tiền", "Chưa thu tiền"];

const contentRef = ref<HTMLElement | null>(null);
const segmentValue = ref<keyof typeof filters.value>("Thu tiền");
const isThoiGianModalOpen = ref(false);
const isFilterOpen = ref(false);
const filters = ref({
  "Thu tiền": { ...defaultFilters["Thu tiền"] },
  "Chi tiết": { ...defaultFilters["Chi tiết"] },
});

const hasFilter = computed(() => {
  const current = filters.value[segmentValue.value];
  const def = defaultFilters[segmentValue.value];

  return (Object.keys(def) as (keyof typeof def)[]).some((key) => current[key] !== def[key]);
});
</script>
