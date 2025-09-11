<template>
  <div v-for="index in 5" :key="index" :class="['section', index === 6 - 1 ? 'section-last' : '']">
    <div class="title text-grey">
      <h5>Hóa đơn nhà {{ index }}</h5>
    </div>

    <ion-item v-for="key in 3" button :key="key" :detail="false" :lines="key === 4 - 1 ? 'none' : 'full'" @click="isChiTietHoaDonModalOpen = true">
      <ion-label>
        <strong>EH02</strong>
        <ion-note>Đợt 2</ion-note>
      </ion-label>

      <ion-text> 3.734.000 </ion-text>
    </ion-item>
  </div>

  <!-- Chi Tiết Hóa Đơn Modal -->
  <SheetModal v-model:isOpen="isChiTietHoaDonModalOpen" :initial-breakpoint="1" :breakpoints="[0, 1]">
    <template #content>
      <div class="ion-text-center ion-padding-bottom text-blue">
        <h5>01/09/2025 - 30/09/2025</h5>
        <ion-note class="font-bold text-grey">Đợt thanh toán: <span class="text-blue">1 (từ ngày 1-3)</span></ion-note>
      </div>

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
          <ion-col size="4" :class="item.class">{{ item.name }}</ion-col>
          <ion-col size="1" class="ion-text-center">{{ item.qty }}</ion-col>
          <ion-col size="3" class="ion-text-right">{{ formatMoney(item.price) }}</ion-col>
          <ion-col size="4" class="font-bold ion-text-right">
            {{ formatMoney(item.amount) }}
          </ion-col>
        </ion-row>

        <ion-row class="bg-yellow">
          <ion-col size="4" class="font-bold">Tổng Tiền</ion-col>
          <ion-col size="1"></ion-col>
          <ion-col size="2"></ion-col>
          <ion-col size="5" class="font-bold ion-text-right">{{ formatMoney(2700000) }} </ion-col>
        </ion-row>
      </ion-grid>
    </template>
  </SheetModal>
</template>

<script setup lang="ts">
import { IonLabel, IonNote, IonItem, IonText, IonGrid, IonRow, IonCol } from "@ionic/vue";
import { ref } from "vue";
import { formatMoney } from "@/utils/helper";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";

const isChiTietHoaDonModalOpen = ref(false);

const items = [
  { name: "Thuê", qty: 1, price: 2500000, amount: 2500000 },
  { name: "Điện", qty: 2, price: 4000, amount: 0 },
  { name: "Nước", qty: 2, price: 100000, amount: 200000 },
  { name: "Net", qty: 1, price: 0, amount: 0 },
  { name: "Xe", qty: "", price: 0, amount: 0 },
  { name: "Rác", qty: "", price: 0, amount: 0 },
  { name: "Khác", qty: "", price: 0, amount: 0 },
  { name: "Phạt", qty: "", price: 0, amount: 0, class: "text-pink" },
  { name: "Khuyến mãi", qty: "", price: 0, amount: 0, class: "text-red" },
  { name: "Dư nợ", qty: "", price: 0, amount: 0, class: "text-blue" },
];
</script>
