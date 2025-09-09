<template>
  <!-- Tổng thu chi -->
  <ion-card class="stat-card bg-success-gradient">
    <ion-card-content class="ion-text-center">
      <ion-icon :icon="cashOutline" size="large" color="success" />

      <div class="ion-margin-bottom">
        <span class="font-bold"> Đã thu: {{ formatMoney(total.collected) }} </span> <br />
        <span class="font-bold"> Chưa thu: {{ formatMoney(total.pending) }} </span>
      </div>

      <ion-progress-bar :value="progress" color="success" />

      <div class="ion-margin-top">
        <p>
          Chủ đầu tư thu:
          <span class="font-bold">{{ formatMoney(total.investor) }}</span>
        </p>
        <p>
          ForYou (4U) thu:
          <span class="font-bold">{{ formatMoney(total.foryou) }}</span>
        </p>
      </div>
    </ion-card-content>
  </ion-card>

  <!-- Chi tiết theo đợt -->
  <ion-text color="medium"><h5>Chi tiết theo đợt</h5></ion-text>
  <div class="scroll-container">
    <ion-card v-for="(batch, index) in batches" :key="index" color="light" class="stat-card">
      <ion-card-content>
        <h2>
          Đợt {{ index + 1 }}: <span class="font-bold">{{ batch.invoices }} Hóa đơn</span>
        </h2>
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

  <!-- Hóa đơn theo nhà -->
  <template v-for="(item, index) in 5" :key="index">
    <ion-text color="medium">
      <h5>Hóa đơn nhà {{ index + 1 }}</h5>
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

  <!-- Thanh Toán Modal -->
  <SheetModal v-model:isOpen="isThanhToanModalOpen" contentClass="main-content ion-padding-top" :initial-breakpoint="1" :breakpoints="[0, 1]">
    <template #content>
      <div class="main-list">
        <!-- Thông tin sản phẩm -->
        <ion-card color="secondary" class="stat-card">
          <ion-card-content>
            <h2><b>Mã sản phẩm:</b> Phòng JA32</h2>
            <h2><b>Tiền cần thu:</b> 3.379.000</h2>
          </ion-card-content>
        </ion-card>

        <!-- Nhập số tiền -->
        <ion-item mode="ios" lines="none" class="amount-box">
          <ion-label position="stacked">Nhập số tiền thu được:</ion-label>
          <ion-input inputmode="numeric" :value="formattedSoTienThuDuoc" @ionInput="onAmountInput" />
        </ion-item>

        <!-- Ghi chú -->
        <ion-item mode="ios" lines="none" class="note-box">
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

        <ion-checkbox label-placement="end" v-model="isChecked" @ion-change="validateCheckbox">Số tiền cần thu</ion-checkbox>
      </div>
    </template>

    <template #footer>
      <ion-footer class="ion-padding">
        <ion-button mode="ios" expand="block" color="success" @click="handleThanhToan">
          <ion-icon slot="start" :icon="cashOutline" />
          Thanh toán
        </ion-button>
      </ion-footer>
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
  IonFooter,
  IonInput,
  IonCheckbox,
  IonChip,
  IonAvatar,
  CheckboxCustomEvent,
  InputCustomEvent,
} from "@ionic/vue";
import { cashOutline, cameraOutline } from "ionicons/icons";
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
