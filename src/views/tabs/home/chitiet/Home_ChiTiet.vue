<template>
  <BaseModal title="Chi tiết nhà" contentClass="main-content" :isOpen="isOpen" @close="closeModal">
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
      <ion-list class="main-list">
        <template v-if="segmentValue === 'Tình trạng'">
          <!-- STATS -->
          <template v-for="(stat, index) in stats" :key="index">
            <ion-text color="medium">
              <h5>{{ stat.name }}</h5>
            </ion-text>
            <ion-grid>
              <ion-row>
                <ion-col size="4" v-for="(item, index) in stat.data" :key="index">
                  <ion-card :color="item.color" class="ion-text-center stat-card">
                    <ion-card-content>
                      <ion-text color="light">
                        <h1>
                          <b>{{ item.value }}</b>
                        </h1>
                        <p>{{ item.label }}</p>
                      </ion-text>
                    </ion-card-content>
                  </ion-card>
                </ion-col>
              </ion-row>
            </ion-grid>
          </template>

          <!-- Danh sách sản phẩm -->
          <ion-text color="medium"><h5>Danh sách sản phẩm</h5></ion-text>
          <ion-item v-for="key in 10" button :key="key" :detail="false" :lines="key === 11 - 1 ? 'none' : 'full'" @click="isDetailModalOpen = true">
            <ion-thumbnail slot="start">
              <img src="https://placehold.co/400" />
            </ion-thumbnail>

            <ion-label>
              <div class="sub-title">
                <ion-badge mode="ios" color="light"> EH02 </ion-badge>
                <ion-badge mode="ios" color="medium"> 0907594437 </ion-badge>
              </div>
              <strong>Nguyễn Văn A</strong>
              <ion-note>12/05/2025</ion-note>
            </ion-label>

            <ion-icon :icon="image" />
          </ion-item>
        </template>

        <ion-item v-if="segmentValue === 'Tài sản'" v-for="key in 10" :key="key" :detail="false" :lines="key === 11 - 1 ? 'none' : 'full'">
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

      <Phong_ChiTiet v-if="isDetailModalOpen" v-model:isOpen="isDetailModalOpen" />
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonCard, IonCardContent, IonIcon, IonLabel, IonBadge, IonNote, IonList, IonItem, IonGrid, IonRow, IonCol, IonText, IonThumbnail } from "@ionic/vue";
import { image } from "ionicons/icons";
import { ref } from "vue";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import Phong_ChiTiet from "./Phong_ChiTiet.vue";
import "./ChiTiet.css";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const isDetailModalOpen = ref(false);
const segmentValue = ref("Tình trạng");

const stats = {
  statusList: {
    name: "Tình trạng",
    data: [
      { label: "Cho thuê", value: 48, color: "success" },
      { label: "Hết HĐ", value: 23, color: "warning" },
      { label: "Trống", value: 6, color: "danger" },
      { label: "Báo trả", value: 0, color: "tertiary" },
      { label: "Giữ chỗ", value: 1, color: "primary" },
    ],
  },
};

const closeModal = () => emit("update:isOpen", false);
const onSegmentChanged = (value: string) => console.log("Segment changed:", value);
</script>
