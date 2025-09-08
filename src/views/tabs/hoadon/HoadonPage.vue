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

    <ion-content fullscreen fixed-slot-placement="before" class="main-content">
      <ion-list class="main-list">
        <template v-if="segmentValue === 'Thu tiền'">
          <!-- Tổng thu chi -->
          <ion-card color="light" class="stat-card">
            <ion-card-content class="ion-text-center">
              <ion-icon :icon="cashOutline" size="large" color="success" />

              <div class="ion-margin-bottom">
                <span class="font-bold"> Đã thu: {{ formatMoney(total.collected) }} </span> <br />
                <span class="font-bold text-red-600"> Chưa thu: {{ formatMoney(total.pending) }} </span>
              </div>

              <ion-progress-bar :value="progress" color="success" class="mt-2"></ion-progress-bar>

              <div class="ion-margin-top">
                <p>
                  Chủ đầu tư thu:
                  <span class="font-bold">{{ formatMoney(total.investor) }}</span>
                </p>
                <p>
                  ForYou (4U) thu:
                  <span class="font-bold text-blue-600">{{ formatMoney(total.foryou) }}</span>
                </p>
              </div>
            </ion-card-content>
          </ion-card>

          <!-- Chi tiết theo đợt -->
          <ion-text color="medium"><h5>Chi tiết theo đợt</h5></ion-text>
          <div class="scroll-container">
            <ion-card v-for="(batch, index) in batches" :key="index" color="light" class="stat-card">
              <ion-card-content>
                <h2 class="font-bold">Đợt {{ index + 1 }}: {{ batch.invoices }} Hóa đơn</h2>
                <p>
                  Tổng tiền:
                  <span class="font-bold">{{ formatMoney(batch.total) }}</span>
                </p>
                <p>
                  Tổng tiền đã thu:
                  <span class="font-bold">{{ formatMoney(batch.collected) }}</span>
                </p>
              </ion-card-content>
            </ion-card>
          </div>

          <!-- Danh sách nhà -->
          <template v-for="(item, index) in 5" :key="index">
            <ion-text color="medium">
              <h5>Danh sách nhà {{ index + 1 }}</h5>
            </ion-text>
            <ion-item v-for="key in 3" button :key="key" :detail="false" :lines="key === 4 - 1 ? 'none' : 'full'">
              <ion-badge mode="ios" color="light"> EH02 </ion-badge>

              <ion-label>
                <strong>3.734.000</strong>
              </ion-label>

              <ion-button mode="ios" size="small" color="danger" @click="isThanhToanModalOpen = true"> THANH TOÁN </ion-button>
              <!-- <ion-chip color="success">
                <ion-avatar>
                  <img src="https://ionicframework.com/docs/img/demos/avatar.svg" />
                </ion-avatar>
                <ion-label color="success">3.734.000</ion-label>
              </ion-chip> -->
            </ion-item>
          </template>
        </template>

        <template v-if="segmentValue === 'Chi tiết'" v-for="(item, index) in 5" :key="index">
          <ion-text color="medium">
            <h5>Danh sách nhà {{ index + 1 }}</h5>
          </ion-text>
          <ion-item v-for="key in 3" button :key="key" :detail="false" :lines="key === 4 - 1 ? 'none' : 'full'" @click="isChiTietHoaDonModalOpen = true">
            <ion-label>
              <strong>EH02</strong>
              <ion-note>Đợt 2 </ion-note>
            </ion-label>

            <ion-text> 3.734.000 </ion-text>
          </ion-item>
        </template>
      </ion-list>

      <ion-fab horizontal="end" vertical="bottom" slot="fixed" class="action-buttons">
        <ion-fab-button color="secondary" class="ion-margin-bottom" @click="isFilterOpen = true">
          <ion-icon :icon="hasFilter ? funnel : funnelOutline" />
        </ion-fab-button>
      </ion-fab>

      <!-- Bộ Lọc Modal -->
      <FilterModal title="Bộ lọc hóa đơn" v-model:isOpen="isFilterOpen" v-model:modelValue="filters" :defaultFilter="defaultFilter" @handleApply="handleApply">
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

      <!-- Chi Tiết Hóa Đơn Modal -->
      <SheetModal v-model:isOpen="isChiTietHoaDonModalOpen" :initial-breakpoint="0.75" :breakpoints="[0, 0.75, 1]">
        <template #content>
          <!-- THỜI GIAN & ĐỢT -->
          <div class="ion-text-center mb-3">
            <p class="text-blue-600 font-bold">01/09/2025 - 30/09/2025</p>
            <p class="text-sm text-gray-600">Đợt thanh toán: <span class="text-blue-500">1 (từ ngày 1-3)</span></p>
          </div>

          <!-- BẢNG HÓA ĐƠN -->
          <ion-grid class="invoice-table">
            <!-- Header -->
            <ion-row class="table-header">
              <ion-col size="4">Nội dung</ion-col>
              <ion-col size="1" class="ion-text-center">SL</ion-col>
              <ion-col size="3" class="ion-text-right">x Đơn giá</ion-col>
              <ion-col size="4" class="ion-text-right">= Thành tiền</ion-col>
            </ion-row>

            <!-- Nội dung -->
            <ion-row v-for="(item, i) in items" :key="i" class="table-row">
              <ion-col size="4">{{ item.name }}</ion-col>
              <ion-col size="1" class="ion-text-center">{{ item.qty }}</ion-col>
              <ion-col size="3" class="ion-text-right">{{ formatMoney(item.price) }}</ion-col>
              <ion-col size="4" class="font-bold ion-text-right" :class="{ 'text-red-600': item.amount === 0 }">
                {{ formatMoney(item.amount) }}
              </ion-col>
            </ion-row>

            <ion-row class="bg-yellow-300">
              <ion-col size="4">Tổng Tiền</ion-col>
              <ion-col size="1"></ion-col>
              <ion-col size="2"></ion-col>
              <ion-col size="5" class="font-bold ion-text-right">{{ formatMoney(2700000) }} </ion-col>
            </ion-row>
          </ion-grid>
        </template>
      </SheetModal>

      <!-- Thanh Toán Modal -->
      <SheetModal v-model:isOpen="isThanhToanModalOpen" :initial-breakpoint="1" :breakpoints="[0, 1]">
        <template #content>
          <!-- Thông tin sản phẩm -->
          <ion-card color="secondary" class="thong-tin-card">
            <ion-card-content>
              <p><b>Mã sản phẩm:</b> Phòng JA32</p>
              <p><b>Tiền cần thu:</b> 3.379.000</p>
            </ion-card-content>
          </ion-card>

          <!-- Nhập số tiền -->
          <ion-item mode="ios" lines="none" class="amount-box">
            <ion-label position="stacked">Nhập số tiền thu được:</ion-label>
            <ion-input class="amount-input" v-model="amount" />
          </ion-item>

          <!-- Ghi chú -->
          <ion-item lines="none">
            <ion-label position="stacked">Ghi chú:</ion-label>
            <ion-textarea v-model="note" placeholder="Nhập ghi chú..."></ion-textarea>
          </ion-item>

          <!-- Upload hình ảnh -->
          <div class="upload-box">
            <ion-icon :icon="cameraOutline" size="large" />
            <p>Thêm hình ảnh sao kê hoặc thu tiền</p>
          </div>

          <!-- Thông báo lưu ý -->
          <ion-text color="danger" class="warning-box"> Lưu ý: nếu nhập sai không thể tự sửa. Phải liên hệ admin để cập nhật lại. </ion-text>
        </template>

        <template #footer>
          <ion-footer class="ion-padding">
            <ion-button mode="ios" expand="block" color="success">
              <ion-icon slot="start" :icon="cashOutline" />
              Thanh toán
            </ion-button>
          </ion-footer>
        </template>
      </SheetModal>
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
  IonProgressBar,
  IonGrid,
  IonRow,
  IonCol,
  IonButton,
  IonTextarea,
  IonFooter,
  IonInput,
  IonChip,
  IonAvatar,
} from "@ionic/vue";
import { funnel, funnelOutline, cashOutline, cameraOutline } from "ionicons/icons";
import { computed, ref } from "vue";

import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import FilterModal from "@/components/Modal/FilterModal/FilterModal.vue";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import "./HoadonPage.css";

const formatMoney = (num: number) => num.toLocaleString("vi-VN");
const formatDate = (iso?: string) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const onSegmentChanged = (value: string) => {
  if (value === "Thu tiền") dataFilter.value = { ...filters.value };
  if (value === "Chi tiết") dataFilter.value = { nha: filters.value.nha, thoi_gian: filters.value.thoi_gian };

  console.log("Segment changed:", dataFilter.value);
};

const handleApply = () => {
  console.log(filters.value);
};

const defaultFilter = { nha: "", trang_thai: "", thoi_gian: new Date().toISOString() };
const allNha = ["N1", "N2", "N3"];
const allTrangThai = ["Đã thu tiền", "Chưa thu tiền"];

const note = ref("");
const amount = ref(formatMoney(3379000));
const isThoiGianModalOpen = ref(false);
const isThanhToanModalOpen = ref(false);
const isChiTietHoaDonModalOpen = ref(false);
const segmentValue = ref("Thu tiền");

const dataFilter = ref({});
const filters = ref({ ...defaultFilter });
const isFilterOpen = ref(false);
const hasFilter = computed(() => Object.values(filters.value).some((v) => v !== ""));

const total = {
  collected: 10250000,
  pending: 110249400,
  investor: 0,
  foryou: 10250000,
};

const batches = [
  { invoices: 28, total: 92414400, collected: 7000000 },
  { invoices: 11, total: 19885000, collected: 0 },
  { invoices: 11, total: 6900000, collected: 3250000 },
];

const items = [
  { name: "Thuê", qty: 1, price: 2500000, amount: 2500000 },
  { name: "Điện", qty: 2, price: 4000, amount: 0 },
  { name: "Nước", qty: 2, price: 100000, amount: 200000 },
  { name: "Net", qty: 1, price: 0, amount: 0 },
  { name: "Xe", qty: "", price: 0, amount: 0 },
  { name: "Rác", qty: "", price: 0, amount: 0 },
  { name: "Khác", qty: "", price: 0, amount: 0 },
  { name: "Phạt", qty: "", price: 0, amount: 0 },
  { name: "Khuyến mãi", qty: "", price: 0, amount: 0 },
  { name: "Dư nợ", qty: "", price: 0, amount: 0 },
];

const progress = total.collected / (total.collected + total.pending);
</script>
