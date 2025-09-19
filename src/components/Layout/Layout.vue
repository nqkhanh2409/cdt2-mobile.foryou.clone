<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom" class="app-footer">
        <ion-tab-button tab="tab1" class="menu-list" href="/tabs/tab1">
          <ion-icon :icon="constructOutline" />
          <ion-label>Sự cố</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab2" class="menu-list" href="/tabs/tab2">
          <ion-icon :icon="documentTextOutline" />
          <ion-label>Hóa đơn</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab3" class="menu-list" href="/tabs/tab3">
          <ion-icon :icon="homeOutline" />
          <ion-label>Nhà</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab4" class="menu-list" href="/tabs/tab4">
          <ion-icon :icon="barbellOutline" />
          <ion-label>Thu chi</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab5" @click="isSearchModalOpen = true">
          <ion-icon :icon="search" />
          <ion-label>Tìm</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>

    <BaseModal title="Tìm sản phẩm" contentClass="main-content" :isOpen="isSearchModalOpen" @close="isSearchModalOpen = false">
      <template #subToolbar>
        <SegmentFab
          v-model="segmentValue"
          :options="[
            { value: 'nha', label: 'Tìm nhà' },
            { value: 'phong', label: 'Tìm phòng' },
          ]"
          @change="onSegmentChanged"
        />
      </template>

      <template #content>
        <Loading :is-open="nha.isLoading.detailAllSanPham" />

        <ion-list class="main-list">
          <template v-if="segmentValue === 'nha'">
            <ion-item
              v-for="(item, key) in nha.detailAllSanPham"
              button
              :key="item.id"
              :detail="false"
              :lines="key === nha.detailAllSanPham.length - 1 ? 'none' : 'full'"
              @click="(isSearchModalOpen = false), (isDetailNhaModalOpen = true), (nha.selectedNha = item)"
            >
              <ion-label>
                <ion-badge mode="ios" color="medium">{{ item.ten }}</ion-badge>
              </ion-label>

              <ion-text color="medium"> {{ item.dia_chi }} </ion-text>
            </ion-item>
          </template>

          <template v-if="segmentValue === 'phong'">
            <ion-item
              v-for="(phong, key) in nha.detailAllSanPham"
              button
              :key="phong.id"
              :detail="false"
              :lines="key === nha.detailAllSanPham.length - 1 ? 'none' : 'full'"
              @click="(isSearchModalOpen = false), (isDetailPhongModalOpen = true), (nha.selectedPhong = phong)"
            >
              <ion-label>
                <div class="sub-title">
                  <ion-badge mode="ios" color="medium">{{ phong.loai }}</ion-badge>
                  <ion-text color="medium">{{ phong.ten }}</ion-text>
                </div>
              </ion-label>

              <ion-text :color="getBadgeColor(phong.tinh_trang_san_pham)">{{ formatTinhTrangSanPham(phong) }}</ion-text>
            </ion-item>
          </template>
        </ion-list>
      </template>
    </BaseModal>

    <Home_ChiTiet v-if="isDetailNhaModalOpen" v-model:isOpen="isDetailNhaModalOpen" />
    <Phong_ChiTiet v-if="isDetailPhongModalOpen" v-model:isOpen="isDetailPhongModalOpen" />
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel, IonList, IonItem, IonText, IonBadge } from "@ionic/vue";
import { constructOutline, documentTextOutline, homeOutline, barbellOutline, search } from "ionicons/icons";
import { ref, watch } from "vue";
import { useNhaStore } from "@/stores/nha";
import Home_ChiTiet from "@/views/tabs/home/chitiet/Home_ChiTiet.vue";
import Phong_ChiTiet from "@/views/tabs/home/chitiet/Phong_ChiTiet.vue";
import SegmentFab from "../SegmentFab/SegmentFab.vue";
import BaseModal from "../Modal/BaseModal/BaseModal.vue";
import Loading from "../Loading/Loading.vue";
import "./Layout.css";

const getBadgeColor = (status: string) => statusColors[status] || "danger";
const onSegmentChanged = (value: string) => {
  nha.detailAllSanPham = [];
  nha.getDetailPopupSP(value);
};

const nha = useNhaStore();
const segmentValue = ref("nha");
const isSearchModalOpen = ref(false);
const isDetailNhaModalOpen = ref(false);
const isDetailPhongModalOpen = ref(false);
const statusColors: Record<string, string> = {
  "Cho thuê": "success",
  "Báo trả": "tertiary",
  "Báo trả / Giữ chỗ": "tertiary",
  "Báo trả / Cho thuê": "tertiary",
  "Giữ chỗ": "primary",
};

const formatTinhTrangSanPham = (phong: any) => {
  if (phong.tinh_trang_san_pham == "Trống" && phong.ngay_trong) {
    const ngayTrong = new Date(phong.ngay_trong);
    const now = new Date();
    const countNgayTrong = Math.round((now.getTime() - ngayTrong.getTime()) / (1000 * 60 * 60 * 24));

    return `${phong.tinh_trang_san_pham} ${countNgayTrong} ngày`;
  }

  return phong.tinh_trang_san_pham;
};

watch(isSearchModalOpen, (val) => {
  nha.detailAllSanPham = [];
  if (val) nha.getDetailPopupSP(segmentValue.value);
});

watch(isDetailNhaModalOpen, (val) => {
  if (!val) {
    nha.selectedNha = {};
    nha.nhaDetail = {};
    nha.statsDetail = {};
  }
});

watch(isDetailPhongModalOpen, (val) => {
  if (!val) {
    nha.selectedPhong = {};
    nha.phongDetail = {};
  }
});
</script>
