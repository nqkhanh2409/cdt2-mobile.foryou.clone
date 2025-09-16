<template>
  <ion-page>
    <app-header title="Sự cố">
      <SegmentFab
        v-model="segmentValue"
        :options="[
          { value: 'moi', label: 'Mới' },
          { value: 'dang', label: 'Chờ xử lý' },
          { value: 'lich_su', label: 'Lịch sử' },
        ]"
        @change="onSegmentChanged"
      />
    </app-header>

    <ion-content fullscreen scroll-events fixed-slot-placement="before" class="main-content" ref="contentRef">
      <Loading :is-open="suco.isLoading.list" />

      <ion-list class="main-list">
        <ion-item v-for="(congviec, key) in suco.allCongViec" :key="key" :detail="false" :lines="key === suco.allCongViec.length - 1 ? 'none' : 'full'">
          <ion-label>
            <ion-badge mode="ios" color="medium"> {{ congviec.ten_nha }} | {{ congviec.ma_phong }} </ion-badge>
            <strong>{{ congviec.mo_ta }}</strong>
            <ion-note>{{ formatTime(congviec.created_at) + " " + formatDate(congviec.created_at) }}</ion-note>
            <ion-note class="text-success">{{ formatTime(congviec.ngay_hoan_thanh) + " " + formatDate(congviec.ngay_hoan_thanh) }}</ion-note>

            <div v-if="segmentValue !== 'moi'" class="avatar-group">
              <ion-avatar v-for="(item, index) in limitedUsers(congviec.all_giao_cho)" :key="index" class="avatar">
                <img v-if="item.user && item.user.avatar" :src="`${AD_IMAGES_URL}/images/user/${item.user.avatar}`" />
                <img v-else :src="`${AD_IMAGES_URL}/template/img/avatar.png`" />
              </ion-avatar>

              <!-- Hiển thị +N nếu dư -->
              <div v-if="extraCount(congviec.all_giao_cho) > 0" class="avatar extra">+{{ extraCount(congviec.all_giao_cho) }}</div>
            </div>
          </ion-label>

          <div class="action-icons">
            <ion-icon v-if="congviec.video || congviec.video_1" size="large" class="text-blue" :icon="play" @click="openViewClipModal(congviec.id)" />
            <ion-icon v-if="congviec.all_hinh_anh.length" size="large" class="text-info" :icon="imageIcon" @click="openGallery($event, `congviec-${congviec.id}`)" />
          </div>

          <div style="display: none">
            <!-- Hình Ảnh -->
            <template v-for="hinhAnh in congviec.all_hinh_anh">
              <template v-if="!hinhAnh.delete_in_queue">
                <a v-if="hinhAnh.id_file" data-type="image" :data-gallery="`congviec-${congviec.id}`" :href="`https://lh4.googleusercontent.com/u/0/d/${hinhAnh.id_file}`">
                  <img :src="`https://lh4.googleusercontent.com/u/0/d/${hinhAnh.id_file}=w320?authuser=0`" />
                </a>
                <a v-else-if="!hinhAnh.id_file && hinhAnh.link" data-type="image" :data-gallery="`congviec-${congviec.id}`" :href="hinhAnh.link">
                  <img :src="hinhAnh.link" />
                </a>
                <a v-else data-type="image" :data-gallery="`congviec-${congviec.id}`" :href="`${AD_IMAGES_URL}/images/congviec3/${congviec.id}/${hinhAnh.name}`">
                  <img :src="`${AD_IMAGES_URL}/images/congviec3/${congviec.id}/${hinhAnh.name}`" />
                </a>
              </template>
            </template>

            <!-- Video -->
            <a v-if="congviec.video" data-type="video" :data-gallery="`congviec-video-${congviec.id}`" :href="`https://www.youtube.com/watch?v=${congviec.video}`">
              <img :src="`https://img.youtube.com/vi/${congviec.video}/mqdefault.jpg`" />
            </a>
            <a v-if="congviec.video_1" data-type="video" :data-gallery="`congviec-video1-${congviec.id}`" :href="`https://www.youtube.com/watch?v=${congviec.video_1}`">
              <img :src="`https://img.youtube.com/vi/${congviec.video_1}/mqdefault.jpg`" />
            </a>
          </div>

          <SheetModal
            contentClass="main-content"
            :initial-breakpoint="0.25"
            :breakpoints="[0, 0.25, 0.5]"
            :isOpen="activeCongviecId === congviec.id"
            @update:is-open="(val) => (activeCongviecId = val ? congviec.id : null)"
          >
            <template #content>
              <ion-button v-if="congviec.video" mode="ios" expand="block" class="btn-bg-primary" @click="openGallery($event, `congviec-video-${congviec.id}`)">
                <ion-icon slot="start" :icon="play" /> Xem clip 1
              </ion-button>
              <ion-button v-if="congviec.video_1" mode="ios" expand="block" class="btn-bg-primary" @click="openGallery($event, `congviec-video1-${congviec.id}`)">
                <ion-icon slot="start" :icon="play" /> Xem clip 2
              </ion-button>
            </template>
          </SheetModal>
        </ion-item>
      </ion-list>

      <FilterFab v-if="segmentValue !== 'moi'" :icon="hasFilter ? funnel : funnelOutline" color="secondary" :scrollTarget="contentRef" @click="isFilterOpen = true" />

      <FilterModal
        title="Bộ lọc sự cố"
        v-model:isOpen="isFilterOpen"
        v-model:modelValue="filters[segmentValue]"
        :defaultFilter="defaultFilters[segmentValue]"
        @handleApply="handleApply"
      >
        <template #filters="{ tempFilter }">
          <ion-item lines="none">
            <ion-select v-model="tempFilter.nha" label="Nhà">
              <ion-select-option value="">Tất cả</ion-select-option>
              <ion-select-option v-for="nha in suco.allNha" :key="nha.id" :value="nha.id">{{ nha.ten }}</ion-select-option>
            </ion-select>
          </ion-item>

          <template v-if="segmentValue === 'lich_su'">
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
import { IonPage, IonContent, IonLabel, IonList, IonItem, IonAvatar, IonBadge, IonNote, IonIcon, IonSelect, IonSelectOption, IonDatetime, IonText, IonButton } from "@ionic/vue";
import { funnelOutline, funnel, play, image as imageIcon } from "ionicons/icons";
import { computed, onMounted, ref, watch } from "vue";
import { AD_IMAGES_URL, formatDate, formatTime } from "@/utils/helper";

import { useSuCoStore } from "@/stores/suco";
import { useGlightbox } from "@/components/Lightbox/Lightbox";
import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import FilterFab from "@/components/FloatingFab/FilterFab/FilterFab.vue";
import FilterModal from "@/components/Modal/FilterModal/FilterModal.vue";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import Loading from "@/components/Loading/Loading.vue";
import "./SucoPage.css";

const { openGallery } = useGlightbox();
const limitedUsers = (users: any[]) => users.slice(0, maxVisible);
const extraCount = (users: any[]) => (users.length > maxVisible ? users.length - maxVisible : 0);
const openViewClipModal = (id: number) => (activeCongviecId.value = id);
const onSegmentChanged = (value: string) => {
  console.log(filters.value[value as keyof typeof filters.value]);
  filters.value = {
    moi: { ...defaultFilters["moi"] },
    dang: { ...defaultFilters["dang"] },
    lich_su: { ...defaultFilters["lich_su"] },
  };

  suco.getListCongViec(value);
};

const handleApply = () => {
  console.log(filters.value[segmentValue.value as keyof typeof filters.value]);
  if (segmentValue.value === "dang") suco.getListCongViec(segmentValue.value, filters.value[segmentValue.value].nha);
  if (segmentValue.value === "lich_su")
    suco.getListCongViec(segmentValue.value, filters.value[segmentValue.value].nha, filters.value[segmentValue.value].tu_ngay, filters.value[segmentValue.value].den_ngay);
};

const defaultFilters = {
  moi: {},
  dang: {
    nha: "",
  },
  lich_su: {
    nha: "",
    tu_ngay: new Date().toISOString(),
    den_ngay: new Date().toISOString(),
  },
};

const maxVisible = 8; // Hiển thị avatar tối đa
const suco = useSuCoStore();
const activeCongviecId = ref<number | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const segmentValue = ref<keyof typeof filters.value>("moi");
const isTuNgayModalOpen = ref(false);
const isDenNgayModalOpen = ref(false);

const isFilterOpen = ref(false);
const filters = ref({
  moi: { ...defaultFilters["moi"] },
  dang: { ...defaultFilters["dang"] },
  lich_su: { ...defaultFilters["lich_su"] },
});

const hasFilter = computed(() => {
  const current = filters.value[segmentValue.value];
  const def = defaultFilters[segmentValue.value];

  return (Object.keys(def) as (keyof typeof def)[]).some((key) => current[key] !== def[key]);
});

onMounted(() => {
  suco.getListCongViec(segmentValue.value);
});

watch(segmentValue, (newVal) => {
  suco.allCongViec = [];
});
</script>
