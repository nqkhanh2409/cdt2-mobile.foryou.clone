<template>
  <!-- Tổng thu chi -->
  <div class="section section-last">
    <div class="title text-grey">
      <ion-card class="bg-chothue stat-card">
        <ion-card-content class="ion-text-center">
          <ion-icon :icon="logoUsd" size="large" class="text-green font45" />

          <div class="ion-display-flex ion-justify-content-between">
            <div>
              Đã thu: <span class="font-bold text-green font18">{{ formatMoney(total.collected) }}</span>
            </div>
            <div>
              Chưa thu: <span class="font-bold text-red font18">{{ formatMoney(total.pending) }}</span>
            </div>
          </div>

          <ion-progress-bar mode="ios" :value="progress" class="progress-bar" />

          <div class="ion-display-flex ion-justify-content-between">
            <div>Chủ đầu tư thu:</div>
            <div class="font-bold text-green font16">{{ formatMoney(total.investor) }}</div>
          </div>

          <div class="ion-display-flex ion-justify-content-between">
            <div>ForYou (4U) thu:</div>
            <div class="font-bold text-blue font16">{{ formatMoney(total.foryou) }}</div>
          </div>
        </ion-card-content>
      </ion-card>
    </div>
  </div>

  <!-- Chi tiết theo đợt -->
  <div class="section section-last">
    <div class="title text-grey">
      <h5>Chi tiết theo đợt</h5>

      <div class="scroll-container">
        <ion-card v-for="(batch, index) in batches" :key="index" color="light" class="stat-card">
          <ion-card-content>
            <p>
              <span class="font-bold text-grey font16">Đợt {{ index + 1 }}: {{ batch.invoices }}</span>
              <span class="text-silver"> Hóa đơn</span>
            </p>
            <p>
              Tổng tiền:
              <span class="font-bold text-black font16">{{ formatMoney(batch.total) }}</span>
            </p>
            <p>
              Tổng tiền đã thu:
              <span class="font-bold text-green font16">{{ formatMoney(batch.collected) }}</span>
            </p>
          </ion-card-content>
        </ion-card>
      </div>
    </div>
  </div>

  <!-- Hóa đơn theo nhà -->
  <div v-for="index in 5" :key="index" :class="['section', index === 6 - 1 ? 'section-last' : '']">
    <div class="title text-grey">
      <h5>Hóa đơn nhà {{ index }}</h5>
    </div>

    <ion-item v-for="key in 3" :key="key" :detail="false" :lines="key === 4 - 1 ? 'none' : 'full'">
      <ion-badge mode="ios" color="light"> EH | EH02 </ion-badge>

      <ion-label class="ion-padding-start">
        <strong>3.734.000</strong>
      </ion-label>

      <ion-button v-if="key % 2 === 0" mode="ios" size="small" color="danger" @click="isThanhToanModalOpen = true"> Thanh toán </ion-button>
      <ion-chip v-else color="success" @click="isChiTietThanhToanModalOpen = true">
        <ion-avatar>
          <img src="https://ionicframework.com/docs/img/demos/avatar.svg" />
        </ion-avatar>
        <ion-label class="font-bold text-green">3.734.000</ion-label>
      </ion-chip>
    </ion-item>
  </div>

  <!-- Thanh Toán Modal -->
  <SheetModal v-model:isOpen="isThanhToanModalOpen" contentClass="main-content ion-padding-top" :initial-breakpoint="1" :breakpoints="[0, 1]">
    <template #content>
      <div class="main-list">
        <div class="form-section">
          <!-- Thông tin sản phẩm -->
          <ion-row>
            <ion-col size="4" class="text-green">Mã sản phẩm:</ion-col>
            <ion-col class="font-bold">Phòng JA32</ion-col>
          </ion-row>
          <ion-row>
            <ion-col size="4" class="text-green">Tiền cần thu:</ion-col>
            <ion-col class="font-bold">3.379.000</ion-col>
          </ion-row>

          <!-- Nhập số tiền -->
          <ion-item mode="ios" lines="none" class="amount-box">
            <ion-label position="stacked" class="font-bold text-green font18">Nhập số tiền thu được:</ion-label>
            <ion-input inputmode="numeric" :value="formattedSoTienThuDuoc" @ionInput="onAmountInput" />
          </ion-item>

          <!-- Ghi chú -->
          <ion-item mode="ios" lines="none" class="note-box">
            <ion-label position="stacked" class="font-bold text-green font18">Ghi chú:</ion-label>
            <ion-textarea v-model="note"></ion-textarea>
          </ion-item>

          <!-- Upload hình ảnh -->
          <div class="upload-box">
            <ion-icon :icon="cameraOutline" size="large" />
            <p>Thêm hình ảnh sao kê hoặc thu tiền</p>
          </div>
        </div>

        <ion-text color="danger" class="warning-box"> Lưu ý: nếu nhập sai không thể tự sửa. Phải liên hệ admin để cập nhật lại. </ion-text>

        <ion-checkbox label-placement="end" v-model="isChecked" @ion-change="validateCheckbox">Số tiền cần thu</ion-checkbox>
      </div>
    </template>

    <template #footer>
      <ion-button mode="ios" expand="block" class="btn-bg-success" @click="handleThanhToan">
        <ion-icon slot="start" :icon="logoUsd" />
        Thanh toán
      </ion-button>
    </template>
  </SheetModal>

  <!-- Chi Tiết Thanh Toán Modal -->
  <SheetModal v-model:isOpen="isChiTietThanhToanModalOpen" contentClass="main-content ion-padding-top" :initial-breakpoint="0.5" :breakpoints="[0, 0.5]">
    <template #content>
      <div class="main-list">
        <div class="form-section">
          <ion-grid>
            <ion-row>
              <ion-col size="4" class="text-green">Mã sản phẩm:</ion-col>
              <ion-col class="font-bold">Phòng JA32</ion-col>
            </ion-row>
            <ion-row>
              <ion-col size="4" class="text-green">Tiền cần thu:</ion-col>
              <ion-col class="font-bold">3.379.000</ion-col>
            </ion-row>
            <ion-row>
              <ion-col size="4" class="text-green">Người thu:</ion-col>
              <ion-col>CĐT Nam3T</ion-col>
            </ion-row>
            <ion-row>
              <ion-col size="4" class="text-green">Ngày thu:</ion-col>
              <ion-col>04/09/2025</ion-col>
            </ion-row>
            <ion-row>
              <ion-col size="4" class="text-green">Ghi chú:</ion-col>
              <ion-col>Nhân viên CĐT Nam3T thu tiền mặt hợp đồng số 25005835 - Phòng JA02 vào lúc 14:03:22 ngày 04/09/2025</ion-col>
            </ion-row>
          </ion-grid>
        </div>
      </div>
    </template>
  </SheetModal>
</template>

<script setup lang="ts">
import {
  IonLabel,
  IonItem,
  IonBadge,
  IonIcon,
  IonText,
  IonCard,
  IonCardContent,
  IonProgressBar,
  IonButton,
  IonTextarea,
  IonInput,
  IonCheckbox,
  IonChip,
  IonAvatar,
  IonGrid,
  IonRow,
  IonCol,
  CheckboxCustomEvent,
  InputCustomEvent,
} from "@ionic/vue";
import { cameraOutline, logoUsd } from "ionicons/icons";
import { computed, ref, watch } from "vue";
import { formatMoney } from "@/utils/helper";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";

const onAmountInput = (ev: InputCustomEvent) => {
  const rawValue = ev.target.value as string;
  const digits = rawValue.replace(/\D/g, "");
  so_tien_thu_duoc.value = digits ? parseInt(digits, 10) : 0;
};

const validateCheckbox = (event: CheckboxCustomEvent<{ checked: boolean }>) => {
  if (event.detail.checked) so_tien_thu_duoc.value = amount.value;
  else so_tien_thu_duoc.value = 0;
};

const handleThanhToan = () => {
  console.log(so_tien_thu_duoc.value);
};

const isThanhToanModalOpen = ref(false);
const isChiTietThanhToanModalOpen = ref(false);
const isChecked = ref(false);
const note = ref("");
const amount = ref(3379000);
const so_tien_thu_duoc = ref(0);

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

const progress = total.collected / (total.collected + total.pending);

const formattedSoTienThuDuoc = computed(() => (so_tien_thu_duoc.value ? formatMoney(so_tien_thu_duoc.value) : ""));

// theo dõi thay đổi số tiền
watch(so_tien_thu_duoc, (val) => {
  if (val !== amount.value) {
    isChecked.value = false; // bỏ check nếu khác số amount
  } else {
    isChecked.value = true; // tự check lại nếu trùng
  }
});
</script>
