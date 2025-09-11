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
          <div v-for="(stat, index) in stats" :key="index" class="section section-last">
            <div class="title text-grey">
              <h5>{{ stat.name }}</h5>

              <div :class="stat.name === 'Tình trạng' ? 'scroll-container' : 'stat-container'">
                <ion-card v-for="(item, index) in stat.data" :key="index" :class="['ion-text-center stat-card', stat.name === 'Tình trạng' ? 'stat-card-20' : '', item.classCard]">
                  <ion-card-content>
                    <span>{{ item.label }}</span>
                    <p :class="item.classValue">{{ item.value }}</p>
                  </ion-card-content>
                </ion-card>
              </div>
            </div>
          </div>

          <!-- Danh sách sản phẩm -->
          <div class="section section-last">
            <div class="title text-grey"><h5>Danh sách sản phẩm</h5></div>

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

              <ion-text>
                <div class="text-grey font14">3.900.000</div>
                <div class="text-grey font14">2.600.000</div>
              </ion-text>
            </ion-item>
          </div>
        </template>

        <template v-if="segmentValue === 'Tài sản'">
          <ion-item v-for="key in 10" :key="key" :detail="false" :lines="key === 11 - 1 ? 'none' : 'full'">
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

      <Phong_ChiTiet v-if="isDetailModalOpen" v-model:isOpen="isDetailModalOpen" />
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonCard, IonCardContent, IonLabel, IonBadge, IonNote, IonList, IonItem, IonText, IonThumbnail } from "@ionic/vue";
import { ref } from "vue";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import Phong_ChiTiet from "./Phong_ChiTiet.vue";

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
      { label: "Cho thuê", value: 48, classCard: "boxtq", classValue: "text-success" },
      { label: "Hết HĐ", value: 23, classCard: "boxtq", classValue: "text-warning" },
      { label: "Trống", value: 6, classCard: "boxtq", classValue: "text-danger" },
      { label: "Báo trả", value: 0, classCard: "boxtq", classValue: "text-pink" },
      { label: "Giữ chỗ", value: 1, classCard: "boxtq", classValue: "text-blue" },
    ],
  },
};

const closeModal = () => emit("update:isOpen", false);
const onSegmentChanged = (value: string) => console.log("Segment changed:", value);
</script>
