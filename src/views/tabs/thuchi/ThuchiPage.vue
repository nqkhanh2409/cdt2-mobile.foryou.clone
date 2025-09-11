<template>
  <ion-page>
    <app-header title="Thu chi"> </app-header>

    <ion-content fullscreen scroll-events fixed-slot-placement="before" class="main-content" ref="contentRef">
      <ion-list class="main-list">
        <div class="section section-last">
          <div class="title">
            <div class="scroll-container">
              <!-- TỔNG THU -->
              <ion-card class="stat-card stat-card-80 bg-chothue">
                <ion-card-content>
                  <div class="ion-display-flex ion-justify-content-between">
                    <div class="font-bold font16">Tổng Thu:</div>
                    <div class="font-bold text-green font16">{{ formatMoney(income.total) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>- Chủ đầu tư thu:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(income.investor) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>- ForYou (4U) thu:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(income.foryou) }}</div>
                  </div>
                </ion-card-content>
              </ion-card>

              <!-- TỔNG CHI -->
              <ion-card class="stat-card stat-card-80 bg-do">
                <ion-card-content>
                  <div class="ion-display-flex ion-justify-content-between">
                    <div class="font-bold font16">Tổng Chi:</div>
                    <div class="font-bold text-red font16">{{ formatMoney(expense.total) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>- Chủ đầu tư chi:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(expense.investor) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>- ForYou (4U) chi:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(expense.foryou) }}</div>
                  </div>
                </ion-card-content>
              </ion-card>

              <!-- ĐIỆN NƯỚC -->
              <ion-card class="stat-card stat-card-80 bg-giucho">
                <ion-card-content>
                  <div class="ion-display-flex ion-justify-content-between">
                    <div>Tổng thu tiền điện:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(utility.electric.total) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>Đóng tiền điện:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(utility.electric.paid) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between ion-padding-top">
                    <div>Tổng thu tiền nước:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(utility.water.total) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>Đóng tiền nước:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(utility.water.paid) }}</div>
                  </div>
                </ion-card-content>
              </ion-card>
            </div>
          </div>
        </div>

        <!-- Chi tiết khoản thu -->
        <div class="section">
          <div class="title text-green"><h5>Chi tiết khoản thu</h5></div>
          <ion-item v-for="key in 3" :key="key" :detail="false" :lines="key === 4 - 1 ? 'none' : 'full'">
            <ion-thumbnail slot="start">
              <img src="https://placehold.co/400" />
            </ion-thumbnail>

            <ion-label>
              <ion-badge mode="ios" color="light"> EH02 </ion-badge>
              <strong>Tiền nhà auto</strong>
              <ion-note>12/05/2025</ion-note>
            </ion-label>

            <ion-text>2.914.000</ion-text>
          </ion-item>
        </div>

        <!-- Chi tiết khoản chi -->
        <div class="section section-last">
          <div class="title text-red"><h5>Chi tiết khoản chi</h5></div>
          <ion-item v-for="key in 5" :key="key" :detail="false" :lines="key === 6 - 1 ? 'none' : 'full'">
            <ion-thumbnail slot="start">
              <img src="https://placehold.co/400" />
            </ion-thumbnail>

            <ion-label>
              <ion-badge mode="ios" color="light"> EH02 </ion-badge>
              <strong>Tiền nước EH auto</strong>
              <ion-note>12/05/2025</ion-note>
            </ion-label>

            <ion-text>294.586</ion-text>
          </ion-item>
        </div>
      </ion-list>

      <FilterFab :icon="hasFilter ? funnel : funnelOutline" color="secondary" :scrollTarget="contentRef" @click="isFilterOpen = true" />

      <FilterModal
        title="Bộ lọc thu chi"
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
import {
  IonPage,
  IonContent,
  IonLabel,
  IonList,
  IonItem,
  IonBadge,
  IonNote,
  IonSelect,
  IonSelectOption,
  IonDatetime,
  IonText,
  IonCard,
  IonCardContent,
  IonThumbnail,
} from "@ionic/vue";
import { funnelOutline, funnel } from "ionicons/icons";
import { computed, ref } from "vue";
import { formatDate, formatMoney } from "@/utils/helper";

import FilterFab from "@/components/FloatingFab/FilterFab/FilterFab.vue";
import FilterModal from "@/components/Modal/FilterModal/FilterModal.vue";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import "./ThuchiPage.css";

const handleApply = () => {
  console.log(filters.value);
};

const defaultFilters = {
  Mới: {
    nha: "",
    thoi_gian: new Date().toISOString(),
  },
};
const allNha = ["N1", "N2", "N3"];

const contentRef = ref<HTMLElement | null>(null);
const segmentValue = ref<keyof typeof filters.value>("Mới");
const isThoiGianModalOpen = ref(false);
const isFilterOpen = ref(false);
const filters = ref({
  Mới: { ...defaultFilters["Mới"] },
});

const hasFilter = computed(() => {
  const current = filters.value[segmentValue.value];
  const def = defaultFilters[segmentValue.value];

  return (Object.keys(def) as (keyof typeof def)[]).some((key) => current[key] !== def[key]);
});

const income = {
  total: 18713000,
  investor: 0,
  foryou: 18713000,
};

const expense = {
  total: 21844641,
  investor: 0,
  foryou: 21844641,
};

const utility = {
  electric: { total: 840000, paid: 993055 },
  water: { total: 686000, paid: 294586 },
};
</script>
