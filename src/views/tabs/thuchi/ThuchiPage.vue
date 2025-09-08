<template>
  <ion-page>
    <app-header title="Thu chi"> </app-header>

    <ion-content fullscreen fixed-slot-placement="before" class="main-content">
      <ion-list class="main-list">
        <!-- Hàng ngang cuộn -->
        <div class="scroll-container">
          <!-- TỔNG THU -->
          <ion-card class="stat-card bg-success-25">
            <ion-card-content>
              <h3 class="font-bold">
                Tổng Thu:
                <span class="text-green-600">{{ formatMoney(income.total) }}</span>
              </h3>
              <p>
                - Chủ đầu tư thu: <span>{{ formatMoney(income.investor) }}</span>
              </p>
              <p>
                - ForYou (4U) thu:
                <span class="text-green-600 font-bold">{{ formatMoney(income.foryou) }}</span>
              </p>
            </ion-card-content>
          </ion-card>

          <!-- TỔNG CHI -->
          <ion-card class="stat-card bg-danger-25">
            <ion-card-content>
              <h3 class="font-bold">
                Tổng Chi:
                <span class="text-red-600">{{ formatMoney(expense.total) }}</span>
              </h3>
              <p>
                - Chủ đầu tư chi: <span>{{ formatMoney(expense.investor) }}</span>
              </p>
              <p>
                - ForYou (4U) chi:
                <span class="text-red-600 font-bold">{{ formatMoney(expense.foryou) }}</span>
              </p>
            </ion-card-content>
          </ion-card>

          <!-- ĐIỆN NƯỚC -->
          <ion-card class="stat-card bg-primary-25">
            <ion-card-content>
              <p>
                Tổng thu tiền điện:
                <span class="font-bold">{{ formatMoney(utility.electric.total) }}</span>
                <br />
                Đóng tiền điện:
                <span class="text-green-600 font-bold">{{ formatMoney(utility.electric.paid) }}</span>
              </p>
              <p class="mt-2">
                Tổng thu tiền nước:
                <span class="font-bold">{{ formatMoney(utility.water.total) }}</span>
                <br />
                Đóng tiền nước:
                <span class="text-green-600 font-bold">{{ formatMoney(utility.water.paid) }}</span>
              </p>
            </ion-card-content>
          </ion-card>
        </div>

        <ion-text color="success">
          <h5 class="text-lg font-bold mb-2 mt-4">CHI TIẾT KHOẢN THU</h5>
        </ion-text>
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

        <ion-text color="danger">
          <h5 class="text-lg font-bold mb-2 mt-4">CHI TIẾT KHOẢN CHI</h5>
        </ion-text>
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
      </ion-list>

      <ion-fab v-if="segmentValue !== 'Mới'" horizontal="end" vertical="bottom" slot="fixed" class="action-buttons">
        <ion-fab-button color="secondary" class="ion-margin-bottom" @click="isFilterOpen = true">
          <ion-icon :icon="hasFilter ? funnel : funnelOutline" />
        </ion-fab-button>
      </ion-fab>

      <FilterModal title="Bộ lọc thu chi" v-model:isOpen="isFilterOpen" v-model:modelValue="filters" :defaultFilter="defaultFilter">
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
  IonFab,
  IonFabButton,
  IonIcon,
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

import FilterModal from "@/components/Modal/FilterModal/FilterModal.vue";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import "./ThuchiPage.css";

const formatMoney = (num: number) => num.toLocaleString("vi-VN");
const formatDate = (iso?: string) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const date = new Date();
const defaultFilter = { nha: "", thoi_gian: date.toISOString() };
const allNha = ["N1", "N2", "N3"];

const isThoiGianModalOpen = ref(false);
const segmentValue = ref("Thu tiền");
const dataFilter = ref({});
const filters = ref({ ...defaultFilter });
const isFilterOpen = ref(false);
const hasFilter = computed(() => Object.values(filters.value).some((v) => v !== ""));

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
