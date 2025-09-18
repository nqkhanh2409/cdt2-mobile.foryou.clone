<template>
  <ion-page>
    <app-header title="Hóa đơn">
      <SegmentFab
        v-model="segmentValue"
        :options="[
          { value: 'thutien', label: 'Thu tiền' },
          { value: 'chitiet', label: 'Chi tiết' },
        ]"
        @change="onSegmentChanged"
      />
    </app-header>

    <ion-content fullscreen scroll-events fixed-slot-placement="before" class="main-content" ref="contentRef">
      <Loading :is-open="hoadon.isLoading.list" />

      <ion-list class="main-list">
        <ThutienPage v-if="segmentValue === 'thutien'" @handleApply="handleApply" @handleViewHoaDon="handleViewHoaDon" />
        <ChitietPage v-if="segmentValue === 'chitiet'" @handleViewHoaDon="handleViewHoaDon" />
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
            <ion-text>{{ getMonth(tempFilter.thoi_gian) + "/" + getYear(tempFilter.thoi_gian) }}</ion-text>
          </ion-item>

          <ion-item lines="none">
            <ion-select v-model="tempFilter.nha" label="Nhà">
              <ion-select-option value="">Tất cả</ion-select-option>
              <ion-select-option v-for="nha in hoadon.allNha" :key="nha.id" :value="nha.id">{{ nha.ten }}</ion-select-option>
            </ion-select>
          </ion-item>

          <ion-item v-if="segmentValue !== 'chitiet'" lines="none">
            <ion-select v-model="tempFilter.trang_thai" label="Trạng thái">
              <ion-select-option value="">Tất cả</ion-select-option>
              <ion-select-option v-for="(trangthai, index) in allTrangThai" :key="index" :value="trangthai.value">{{ trangthai.label }}</ion-select-option>
            </ion-select>
          </ion-item>

          <SheetModal v-model:isOpen="isThoiGianModalOpen" :initial-breakpoint="0.5" :breakpoints="[0, 0.25, 0.5]">
            <template #content>
              <ion-datetime prefer-wheel locale="vi-VN" presentation="month-year" placeholder="Chọn thời gian" v-model="tempFilter.thoi_gian" />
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
import { computed, onMounted, ref } from "vue";
import { getMonth, getYear } from "@/utils/helper";

import { useHoaDonStore } from "@/stores/hoadon";
import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import FilterFab from "@/components/FloatingFab/FilterFab/FilterFab.vue";
import FilterModal from "@/components/Modal/FilterModal/FilterModal.vue";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import Loading from "@/components/Loading/Loading.vue";
import ThutienPage from "./thutien/ThutienPage.vue";
import ChitietPage from "./chitiet/ChitietPage.vue";
import "./HoadonPage.css";

const onSegmentChanged = (value: string) => {
  if (value === "thutien") hoadon.getListHoaDon(value, filters.value[value].nha, filters.value[value].trang_thai, filters.value[value].thoi_gian);
  if (value === "chitiet") hoadon.getListHoaDon(value, filters.value[value].nha, filters.value[value].thoi_gian);
};

const handleApply = () => {
  if (segmentValue.value === "thutien")
    hoadon.getListHoaDon(segmentValue.value, filters.value[segmentValue.value].nha, filters.value[segmentValue.value].trang_thai, filters.value[segmentValue.value].thoi_gian);
  if (segmentValue.value === "chitiet") hoadon.getListHoaDon(segmentValue.value, filters.value[segmentValue.value].nha, "", filters.value[segmentValue.value].thoi_gian);
};

const handleViewHoaDon = (id_hoa_don: number, id_hop_dong: number) => hoadon.getHoaDon(id_hoa_don, id_hop_dong, filters.value[segmentValue.value].thoi_gian);

const defaultFilters = {
  thutien: {
    nha: "",
    trang_thai: "",
    thoi_gian: new Date().toISOString(),
  },
  chitiet: {
    nha: "",
    thoi_gian: new Date().toISOString(),
  },
};

const allTrangThai = [
  { value: "da_thu", label: "Đã thu tiền" },
  { value: "chua_thu", label: "Chưa thu tiền" },
];

const hoadon = useHoaDonStore();
const contentRef = ref<HTMLElement | null>(null);
const segmentValue = ref<keyof typeof filters.value>("thutien");
const isThoiGianModalOpen = ref(false);
const isFilterOpen = ref(false);
const filters = ref({
  thutien: { ...defaultFilters["thutien"] },
  chitiet: { ...defaultFilters["chitiet"] },
});

const hasFilter = computed(() => {
  const current = filters.value[segmentValue.value];
  const def = defaultFilters[segmentValue.value];

  return (Object.keys(def) as (keyof typeof def)[]).some((key) => current[key] !== def[key]);
});

onMounted(() => {
  hoadon.getListHoaDon(segmentValue.value);
});
</script>
