<template>
  <BaseModal title="Chi tiết phòng" :isOpen="isOpen" @close="closeModal">
    <template #subToolbar>
      <SegmentFab
        v-model="segmentValue"
        :options="[
          { value: 'Tình trạng', label: 'Tình trạng' },
          { value: 'Đã đi', label: 'Đã đi' },
          { value: 'Tài sản', label: 'Tài sản' },
        ]"
        @change="onSegmentChanged"
      />
    </template>

    <template #content>
      <ion-list class="sucoList">
        <template v-if="segmentValue === 'Tình trạng'">
          <ion-text color="medium">
            <h5 class="text-lg font-bold mb-2 mt-4">HỢP ĐỒNG</h5>
          </ion-text>
          <ion-item v-for="key in 2" button :key="key" :detail="false" :lines="key === 3 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
            <ion-label>
              <ion-badge mode="ios" color="medium"> 3.900.000 </ion-badge>
              <ion-note>Đợt 1 (1-3)</ion-note>
              <ion-note>HẾT HĐ: 04/06/2026</ion-note>
              <ion-note>12/05/2025</ion-note>
            </ion-label>

            <ion-icon :icon="image" />
          </ion-item>

          <ion-text color="medium">
            <h5 class="text-lg font-bold mb-2 mt-4">THÔNG TIN KHÁCH THUÊ</h5>
          </ion-text>
          <ion-item v-for="key in 2" button :key="key" :detail="false" :lines="key === 3 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
            <ion-thumbnail slot="start">
              <img src="https://placehold.co/400" />
            </ion-thumbnail>

            <ion-label>
              <ion-badge mode="ios" color="light"> Nữ </ion-badge>
              <strong>Nguyễn Văn B</strong>
              <ion-note>12/05/2025</ion-note>
              <ion-badge mode="ios" color="medium"> 0907594437 </ion-badge>
            </ion-label>

            <ion-icon :icon="image" />
          </ion-item>

          <ion-text color="medium">
            <h5 class="text-lg font-bold mb-2 mt-4">BẢNG HÓA ĐƠN</h5>
          </ion-text>
          <ion-item v-for="key in 2" button :key="key" :detail="false" :lines="key === 3 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
            <ion-label>
              <ion-badge mode="ios" color="medium"> Tháng {{ key }} </ion-badge>
              <ion-note>TỔNG TIỀN: 2.938.000</ion-note>
              <ion-note>ĐÃ THANH TOÁN: 2.938.000</ion-note>
              <ion-note>DƯ NỢ: 2.938.000</ion-note>
            </ion-label>

            <ion-icon :icon="image" />
          </ion-item>
        </template>

        <template v-if="segmentValue === 'Đã đi'">
          <ion-text color="medium">
            <h5 class="text-lg font-bold mb-2 mt-4">DANH SÁCH HỢP ĐỒNG</h5>
          </ion-text>
          <ion-item v-for="key in 3" button :key="key" :detail="false" :lines="key === 4 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
            <ion-label>
              <ion-badge mode="ios" color="medium"> Tháng {{ key }} </ion-badge>
              <ion-note>THỜI GIAN Ở: 1 năm 5 tháng 13 ngày</ion-note>
              <ion-note>NGÀY KÝ: 24/03/2024</ion-note>
              <ion-note>HẾT HĐ: 24/03/2025</ion-note>
            </ion-label>

            <ion-badge mode="ios" color="light"> Nhận đủ cọc </ion-badge>
          </ion-item>
        </template>

        <template v-if="segmentValue === 'Tài sản'">
          <ion-list class="congviecList">
            <ion-item v-for="key in 100" :key="key" :detail="false" :lines="key === 101 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true" button>
              <ion-thumbnail slot="start">
                <img src="https://placehold.co/400" />
              </ion-thumbnail>

              <ion-label>
                <ion-badge mode="ios" color="light"> EH02 </ion-badge>
                <strong>Bàn ăn</strong>
                <ion-note>19/08/2025</ion-note>
              </ion-label>

              <ion-text color="medium"> 690.000 </ion-text>
            </ion-item>
          </ion-list>
        </template>
      </ion-list>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonCard, IonCardContent, IonIcon, IonLabel, IonBadge, IonNote, IonList, IonItem, IonGrid, IonRow, IonCol, IonText, IonThumbnail } from "@ionic/vue";
import { image } from "ionicons/icons";
import { ref } from "vue";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import "./ChiTiet.css";
import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";

const isDetailModalOpen = ref(false);
const segmentValue = ref("Tình trạng");

const status = [
  { label: "Cho thuê", value: 48, color: "green" },
  { label: "Hết HĐ", value: 23, color: "orange" },
  { label: "Trống", value: 6, color: "red" },
  { label: "Báo trả", value: 0, color: "magenta" },
  { label: "Giữ chỗ", value: 1, color: "blue" },
];

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const closeModal = () => emit("update:isOpen", false);

const onSegmentChanged = (value: string) => console.log("Segment changed:", value);
</script>
