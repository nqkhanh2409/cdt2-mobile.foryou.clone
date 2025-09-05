<template>
  <BaseModal title="Chi tiết nhà" :isOpen="isOpen" @close="closeModal">
    <template #subToolbar>
      <SegmentFab
        v-model="segmentValue"
        :options="[
          { value: 'Tình trạng', label: 'Tình trạng' },
          { value: 'Tài sản', label: 'Tài sản' },
        ]"
        @change="onSegmentChanged"
      />
    </template>

    <template #content>
      <ion-list class="sucoList">
        <template v-if="segmentValue === 'Tình trạng'">
          <!-- TÌNH TRẠNG -->
          <ion-text color="medium">
            <h5 class="text-lg font-bold mb-2 mt-4">TÌNH TRẠNG</h5>
          </ion-text>
          <ion-grid>
            <ion-row>
              <ion-col size="4" v-for="(item, index) in status" :key="index">
                <ion-card color="light" class="ion-text-center">
                  <ion-card-content>
                    <h2 :style="{ color: item.color }" class="text-xl font-bold">
                      {{ item.value }}
                    </h2>
                    <p class="text-sm text-gray-500">{{ item.label }}</p>
                  </ion-card-content>
                </ion-card>
              </ion-col>
            </ion-row>
          </ion-grid>

          <ion-text color="medium">
            <h5 class="text-lg font-bold mb-2 mt-4">DANH SÁCH SẢN PHẨM</h5>
          </ion-text>

          <ion-item v-for="key in 100" button :key="key" :detail="false" :lines="key === 101 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
            <ion-thumbnail slot="start">
              <img src="https://placehold.co/400" />
            </ion-thumbnail>

            <ion-label>
              <ion-badge mode="ios" color="light"> EH02 </ion-badge>
              <strong>Nguyễn Văn A</strong>
              <ion-note>12/05/2025</ion-note>
              <ion-badge mode="ios" color="medium"> 0907594437 </ion-badge>
            </ion-label>

            <ion-icon :icon="image" />
          </ion-item>
        </template>

        <template v-if="segmentValue === 'Tài sản'">
          <ion-list class="congviecList">
            <ion-item v-for="key in 100" button :key="key" :detail="false" :lines="key === 101 - 1 ? 'none' : 'full'">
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

      <Phong_ChiTiet v-if="isDetailModalOpen" v-model:isOpen="isDetailModalOpen" />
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
import Phong_ChiTiet from "./Phong_ChiTiet.vue";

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
