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
      <ion-list class="main-list">
        <ion-item v-for="key in 15" :key="key" :detail="false" :lines="key === 16 - 1 ? 'none' : 'full'">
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

          <div class="action-icons">
            <ion-icon size="large" color="tertiary" :icon="play" @click="openGallery('video')" />
            <ion-icon size="large" color="primary" :icon="imageIcon" @click="openGallery('image')" />
          </div>
        </ion-item>
      </ion-list>

      <ion-fab v-if="segmentValue !== 'Mới'" horizontal="end" vertical="bottom" slot="fixed" class="action-buttons">
        <ion-fab-button color="secondary" class="ion-margin-bottom" @click="isFilterOpen = true">
          <ion-icon :icon="hasFilter ? funnel : funnelOutline" />
        </ion-fab-button>
      </ion-fab>

      <FilterModal title="Bộ lọc sự cố" v-model:isOpen="isFilterOpen" v-model:modelValue="filters" :defaultFilter="defaultFilter" @handleApply="handleApply">
        <template #filters="{ tempFilter }">
          <!-- Bộ lọc select -->
          <ion-item lines="none">
            <ion-select v-model="tempFilter.nha" label="Nhà">
              <ion-select-option value="">Tất cả</ion-select-option>
              <ion-select-option v-for="(nha, index) in allNha" :key="index" :value="nha">{{ nha }}</ion-select-option>
            </ion-select>
          </ion-item>

          <!-- Bộ lọc ngày -->
          <template v-if="segmentValue === 'Lịch sử'">
            <ion-item lines="none" @click="isTuNgayModalOpen = true">
              <ion-label>Từ ngày</ion-label>
              <ion-text>{{ formatDate(tempFilter.tu_ngay) }}</ion-text>
            </ion-item>

            <SheetModal v-model:isOpen="isTuNgayModalOpen" :initial-breakpoint="0.5" :breakpoints="[0, 0.25, 0.5]">
              <template #content>
                <ion-datetime prefer-wheel locale="vi-VN" presentation="date" placeholder="Chọn bắt đầu" v-model="tempFilter.tu_ngay" />
              </template>
            </SheetModal>

            <ion-item lines="none" @click="isDenNgayModalOpen = true">
              <ion-label>Đến ngày</ion-label>
              <ion-text>{{ formatDate(tempFilter.den_ngay) }}</ion-text>
            </ion-item>

            <SheetModal v-model:isOpen="isDenNgayModalOpen" :initial-breakpoint="0.5" :breakpoints="[0, 0.25, 0.5]">
              <template #content>
                <ion-datetime prefer-wheel locale="vi-VN" presentation="date" placeholder="Chọn kết thúc" v-model="tempFilter.den_ngay" />
              </template>
            </SheetModal>
          </template>
        </template>
      </FilterModal>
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
  IonAvatar,
  IonBadge,
  IonNote,
  IonFab,
  IonFabButton,
  IonIcon,
  IonSelect,
  IonSelectOption,
  IonDatetime,
  IonText,
} from "@ionic/vue";
import { funnelOutline, funnel, play, image as imageIcon } from "ionicons/icons";
import { computed, ref } from "vue";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.css";

import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import FilterModal from "@/components/Modal/FilterModal/FilterModal.vue";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import "./SucoPage.css";

const formatDate = (iso?: string) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const handleApply = () => {
  console.log(filters.value);
};

const openGallery = (type: string) => {
  // Khởi tạo GLightbox nếu chưa có
  if (!lightbox) {
    lightbox = GLightbox({
      elements: [
        {
          href: image as string,
          type: type as string,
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

const date = new Date();
const defaultFilter = { nha: "", tu_ngay: date.toISOString(), den_ngay: date.toISOString() };
const allNha = ["N1", "N2", "N3"];

const isTuNgayModalOpen = ref(false);
const isDenNgayModalOpen = ref(false);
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
</script>
