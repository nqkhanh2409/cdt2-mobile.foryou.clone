<template>
  <ion-page>
    <app-header title="Sự cố">
      <SegmentFab
        v-model="segmentValue"
        :options="[
          { value: 'Mới', label: 'Mới' },
          { value: 'Chờ xử lý', label: 'Chờ xử lý' },
          { value: 'Lịch sử', label: 'Lịch sử' },
        ]"
        @change="onSegmentChanged"
      />
    </app-header>

    <ion-content fullscreen fixed-slot-placement="before" class="main-content">
      <ion-list class="sucoList">
        <ion-item v-for="key in 100" :key="key" :detail="false" :lines="key === 101 - 1 ? 'none' : 'full'">
          <ion-label>
            <ion-badge mode="ios" color="medium"> JA | JA32 </ion-badge>
            <strong>Mưa dột {{ key }}</strong>
            <ion-note>19/08/2025</ion-note>

            <div v-if="segmentValue !== 'Mới'" class="avatar-group">
              <ion-avatar v-for="(user, index) in limitedUsers(key)" :key="index" class="avatar">
                <img :src="user.avatar" />
              </ion-avatar>

              <div v-if="extraCount(key) > 0" class="avatar extra">+{{ extraCount(key) }}</div>
            </div>
          </ion-label>

          <ion-icon :icon="imageIcon" size="large" color="primary" @click="openGallery" />
        </ion-item>
      </ion-list>

      <ion-fab v-if="segmentValue !== 'Mới'" horizontal="end" vertical="bottom" slot="fixed" class="action-buttons">
        <ion-fab-button color="secondary" class="ion-margin-bottom" @click="isFilterOpen = true">
          <ion-icon :icon="hasFilter ? funnel : funnelOutline" />
        </ion-fab-button>
      </ion-fab>

      <FilterModal title="Bộ lọc sự cố" v-model:isOpen="isFilterOpen" v-model:modelValue="filters" :defaultFilter="defaultFilter">
        <template #filters="{ tempFilter }">
          <!-- Bộ lọc select -->
          <ion-item lines="none">
            <ion-label>Nhà</ion-label>
            <ion-select v-model="tempFilter.nha" placeholder="Chọn nhà">
              <ion-select-option value="">Tất cả</ion-select-option>
              <ion-select-option v-for="(nha, index) in allNha" :key="index" :value="nha">{{ nha }}</ion-select-option>
            </ion-select>
          </ion-item>

          <!-- Bộ lọc ngày -->
          <template v-if="segmentValue === 'Lịch sử'">
            <ion-item lines="none">
              <ion-label position="stacked">Từ ngày</ion-label>
              <ion-datetime prefer-wheel locale="vi-VN" presentation="date" v-model="tempFilter.tu_ngay" placeholder="Chọn ngày bắt đầu" />
            </ion-item>

            <ion-item lines="none">
              <ion-label position="stacked">Đến ngày</ion-label>
              <ion-datetime prefer-wheel locale="vi-VN" presentation="date" v-model="tempFilter.den_ngay" placeholder="Chọn ngày kết thúc" />
            </ion-item>
          </template>
        </template>
      </FilterModal>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonContent, IonLabel, IonList, IonItem, IonAvatar, IonBadge, IonNote, IonFab, IonFabButton, IonIcon, IonSelect, IonSelectOption, IonDatetime } from "@ionic/vue";
import { funnelOutline, funnel, image as imageIcon } from "ionicons/icons";
import { computed, ref } from "vue";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.css";

import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import FilterModal from "@/components/Modal/FilterModal/FilterModal.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import "./SucoPage.css";

const date = new Date();
const defaultFilter = { nha: "", tu_ngay: date.toISOString(), den_ngay: date.toISOString() };
const allNha = ["N1", "N2", "N3"];

const segmentValue = ref("Mới");
const dataFilter = ref({});
const filters = ref({ ...defaultFilter });
const isFilterOpen = ref(false);
const hasFilter = computed(() => Object.values(filters.value).some((v) => v !== ""));
const usersData = Array.from({ length: 10 }, (_, i) => ({
  id: i,
  avatar: "https://placehold.co/100x100",
}));

const maxVisible = 3; // Giới hạn hiển thị avatar, VD: 3 cái đầu

const image = "https://placehold.co/600x400"; // ảnh demo
let lightbox: any = null;

const openGallery = () => {
  // Khởi tạo GLightbox nếu chưa có
  if (!lightbox) {
    lightbox = GLightbox({
      elements: [
        {
          href: image as string,
          type: "image" as "image",
        },
      ] as any,
    });
  }
  lightbox.open();
};

const limitedUsers = (key: number) => usersData.slice(0, maxVisible);
const extraCount = (key: number) => (usersData.length > maxVisible ? usersData.length - maxVisible : 0);
const onSegmentChanged = (value: string) => {
  if (value === "Mới") return;
  if (value === "Chờ xử lý") dataFilter.value = { nha: filters.value.nha };
  if (value === "Lịch sử") dataFilter.value = { ...filters.value };

  console.log("Segment changed:", dataFilter.value);
};
</script>
