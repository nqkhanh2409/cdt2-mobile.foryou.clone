<template>
  <BaseModal title="Chi tiết phòng" contentClass="main-content" :isOpen="isOpen" @close="closeModal">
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
      <ion-list class="main-list">
        <template v-if="segmentValue === 'Tình trạng'">
          <!-- Hợp đồng -->
          <div class="section">
            <div class="title text-grey"><h5>Hợp đồng</h5></div>
            <ion-item v-for="key in 2" :key="key" :detail="false" :lines="key === 3 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
              <ion-label>
                <ion-badge mode="ios" class="bg-baotra text-grey"> 3.900.000 </ion-badge>
                <ion-note>Đợt 1 (1-3)</ion-note>
                <ion-note>NGÀY KÝ: 12/05/2025</ion-note>
                <ion-note>HẾT HĐ: 04/06/2026</ion-note>
              </ion-label>

              <ion-icon :icon="image" />
            </ion-item>
          </div>

          <!-- Thông tin khách thuê -->
          <div class="section">
            <div class="title text-grey"><h5>Thông tin khách thuê</h5></div>
            <ion-item v-for="key in 2" :key="key" :detail="false" :lines="key === 3 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
              <ion-thumbnail slot="start">
                <img src="https://placehold.co/400" />
              </ion-thumbnail>

              <ion-label>
                <div class="sub-title">
                  <ion-badge mode="ios" color="light"> Nữ </ion-badge>
                  <ion-badge mode="ios" color="medium"> 0907594437 </ion-badge>
                </div>
                <strong>Nguyễn Văn B</strong>
                <ion-note>12/05/2025</ion-note>
              </ion-label>

              <ion-icon :icon="image" />
            </ion-item>
          </div>

          <!-- Danh sách hóa đơn -->
          <div class="section section-last">
            <div class="title text-grey"><h5>Danh sách hóa đơn</h5></div>
            <ion-item v-for="key in 2" :key="key" :detail="false" :lines="key === 3 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
              <ion-label>
                <ion-badge mode="ios" color="medium"> Tháng {{ key }} </ion-badge>
                <div>TỔNG TIỀN: <span class="font-bold">2.938.000</span></div>
                <div>ĐÃ THANH TOÁN: <span class="font-bold text-success">2.938.000</span></div>
                <div>DƯ NỢ: <span class="font-bold text-red">2.938.000</span></div>
              </ion-label>

              <ion-icon :icon="image" />
            </ion-item>
          </div>
        </template>

        <template v-if="segmentValue === 'Đã đi'">
          <div class="section section-last">
            <div class="title text-grey"><h5>Danh sách hợp đồng</h5></div>
            <ion-item v-for="key in 3" :key="key" :detail="false" :lines="key === 4 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
              <ion-label>
                <div class="sub-title">
                  <ion-badge mode="ios" color="medium"> 1{{ key }}/09/2024 </ion-badge>
                  <ion-badge mode="ios" color="light"> #23002557 </ion-badge>
                </div>
                <ion-badge mode="ios" class="bg-success"> Nhận đủ cọc </ion-badge>
                <ion-note>THỜI GIAN Ở: 1 năm 5 tháng 13 ngày</ion-note>
                <ion-note>NGÀY KÝ: 24/03/2024</ion-note>
                <ion-note>HẾT HĐ: 24/03/2025</ion-note>
              </ion-label>

              <ion-icon :icon="image" />
            </ion-item>
          </div>
        </template>

        <template v-if="segmentValue === 'Tài sản'">
          <ion-item v-for="key in 10" :key="key" :detail="false" :lines="key === 11 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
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
        </template>
      </ion-list>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonIcon, IonLabel, IonBadge, IonNote, IonList, IonItem, IonText, IonThumbnail } from "@ionic/vue";
import { image } from "ionicons/icons";
import { ref } from "vue";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const isDetailModalOpen = ref(false);
const segmentValue = ref("Tình trạng");

const closeModal = () => emit("update:isOpen", false);
const onSegmentChanged = (value: string) => console.log("Segment changed:", value);
</script>
