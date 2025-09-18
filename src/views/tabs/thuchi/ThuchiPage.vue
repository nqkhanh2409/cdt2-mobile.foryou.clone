<template>
  <ion-page>
    <app-header title="Thu chi"> </app-header>

    <ion-content fullscreen scroll-events fixed-slot-placement="before" class="main-content" ref="contentRef" :scroll-y="filters.thu_chi.nha ? true : false">
      <Loading :is-open="thuchi.isLoading.list" />

      <div v-if="!filters.thu_chi.nha" class="no-data">
        <div><ion-icon class="font50" :icon="warning" /></div>
        <h4>Bạn vui lòng chọn nhà</h4>
      </div>

      <ion-list v-if="filters.thu_chi.nha && !thuchi.isLoading.list" class="main-list">
        <!-- STATS -->
        <div class="section section-last">
          <div class="title">
            <div class="scroll-container">
              <!-- TỔNG THU -->
              <ion-card class="stat-card stat-card-80 bg-chothue">
                <ion-card-content>
                  <div class="ion-display-flex ion-justify-content-between">
                    <div class="font-bold font16">Tổng Thu:</div>
                    <div class="font-bold text-green font16">{{ formatMoney(thu.tong) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>- Chủ đầu tư thu:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(thu.cdt) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>- ForYou (4U) thu:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(thu.foryou) }}</div>
                  </div>
                </ion-card-content>
              </ion-card>

              <!-- TỔNG CHI -->
              <ion-card class="stat-card stat-card-80 bg-do">
                <ion-card-content>
                  <div class="ion-display-flex ion-justify-content-between">
                    <div class="font-bold font16">Tổng Chi:</div>
                    <div class="font-bold text-red font16">{{ formatMoney(chi.tong) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>- Chủ đầu tư chi:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(chi.cdt) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>- ForYou (4U) chi:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(chi.foryou) }}</div>
                  </div>
                </ion-card-content>
              </ion-card>

              <!-- ĐIỆN NƯỚC -->
              <ion-card class="stat-card stat-card-80 bg-giucho">
                <ion-card-content>
                  <div class="ion-display-flex ion-justify-content-between">
                    <div>Tổng thu tiền điện:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(diennuoc.dien.tong) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>Đóng tiền điện:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(diennuoc.dien.chi) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between ion-padding-top">
                    <div>Tổng thu tiền nước:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(diennuoc.nuoc.tong) }}</div>
                  </div>

                  <div class="ion-display-flex ion-justify-content-between">
                    <div>Đóng tiền nước:</div>
                    <div class="font-bold text-grey font14">{{ formatMoney(diennuoc.nuoc.chi) }}</div>
                  </div>
                </ion-card-content>
              </ion-card>
            </div>
          </div>
        </div>

        <!-- Chi tiết khoản thu -->
        <div class="section">
          <div class="title text-green"><h5>Chi tiết khoản thu</h5></div>

          <!-- Phiếu Thu CHÍNH -->
          <ion-item
            v-for="(phieuthu, key) in thuchi.allData.allPhieuThu"
            button
            :key="key"
            :detail="false"
            :lines="key === thuchi.allData.allPhieuThu.length - 1 ? 'none' : 'full'"
            @click="handleViewHoaDon(phieuthu.id, phieuthu.hop_dong.id)"
          >
            <ion-label>
              <ion-badge mode="ios" color="light"> {{ phieuthu.ten ?? "" }} </ion-badge>
              <strong>
                <template v-for="hoaDonThu in phieuthu.allHDThu"> {{ hoaDonThu.noi_dung }} </template>
              </strong>

              <ion-note v-for="hoaDonThu in phieuthu.allHDThu" class="avatar-group">
                <template v-if="hoaDonThu.user_hoan_thanh">
                  <ion-avatar class="avatar">
                    <template v-if="hoaDonThu.user_hoan_thanh.avatar">
                      <img v-if="hoaDonThu.user_hoan_thanh.group_user == 'Chủ đầu tư'" :src="`${AD_IMAGES_URL}/images/user/${hoaDonThu.user_hoan_thanh.avatar}`" />
                      <img v-else :src="`${FORYOU_IMAGES_URL}/template/img/logo.png`" />
                    </template>
                    <img v-else :src="`${FORYOU_IMAGES_URL}/template/img/avatar/admin.png`" />
                  </ion-avatar>
                  {{ formatDate(hoaDonThu.thoi_gian_hoan_thanh) }}
                </template>
              </ion-note>
            </ion-label>

            <ion-text>{{ formatMoney(phieuthu.tong_tien_thanh_toan) }}</ion-text>

            <!-- Chi Tiết Hóa Đơn Modal -->
            <ViewHoaDon v-if="activeHoadonId === phieuthu.id" :isOpen="activeHoadonId === phieuthu.id" @update:is-open="(val) => (activeHoadonId = val ? phieuthu.id : null)" />
          </ion-item>

          <!-- Phiếu Thu PHỤ -->
          <ion-item
            v-for="(phieuthu, key) in thuchi.allData.allPhieuThuPhu"
            button
            :key="key"
            :detail="false"
            :lines="key === thuchi.allData.allPhieuThuPhu.length - 1 ? 'none' : 'full'"
            @click=""
          >
            <ion-label>
              <ion-badge mode="ios" color="light"> {{ phieuthu.phong ? phieuthu.phong.ten : "" }} </ion-badge>
              <strong>{{ phieuthu.noi_dung }}</strong>
              <ion-note>{{ formatDate(phieuthu.created_at) }}</ion-note>
            </ion-label>

            <ion-text>{{ formatMoney(phieuthu.so_tien) }}</ion-text>
          </ion-item>
        </div>

        <!-- Chi tiết khoản chi -->
        <div class="section section-last">
          <div class="title text-red"><h5>Chi tiết khoản chi</h5></div>

          <!-- Phiếu chi CHÍNH -->
          <ion-item
            v-for="(phieuchi, key) in thuchi.allData.allPhieuChi"
            button
            :key="key"
            :detail="false"
            :lines="key === thuchi.allData.allPhieuChi.length - 1 ? 'none' : 'full'"
            @click=""
          >
            <ion-label>
              <ion-badge mode="ios" color="light"> {{ phieuchi.ma_phong ?? "" }} </ion-badge>
              <strong>{{ phieuchi.ly_do }}</strong>

              <ion-note class="avatar-group">
                <ion-avatar class="avatar">
                  <template v-if="phieuchi.user_chi.avatar">
                    <img v-if="phieuchi.user_chi.group_user == 'Chủ đầu tư'" :src="`${AD_IMAGES_URL}/images/user/${phieuchi.user_chi.avatar}`" />
                    <img v-else :src="`${FORYOU_IMAGES_URL}/template/img/logo.png`" />
                  </template>
                  <img v-else :src="`${FORYOU_IMAGES_URL}/template/img/avatar/admin.png`" />
                </ion-avatar>
                <template v-if="phieuchi.all_lich_su">{{ formatDate(phieuchi.all_lich_su[0].created_at) }}</template>
                <template v-else>{{ formatDate(phieuchi.ngay_hoan_thanh) }}</template>
              </ion-note>
            </ion-label>

            <ion-text>{{ formatMoney(Number(phieuchi.so_tien)) }}</ion-text>
          </ion-item>

          <!-- Phiếu chi PHỤ -->
          <ion-item
            v-for="(phieuchi, key) in thuchi.allData.allPhieuChiPhu"
            button
            :key="key"
            :detail="false"
            :lines="key === thuchi.allData.allPhieuChiPhu.length - 1 ? 'none' : 'full'"
            @click=""
          >
            <ion-label>
              <ion-badge mode="ios" color="light"> {{ phieuchi.phong ? phieuchi.phong.ten : "" }} </ion-badge>
              <strong>{{ phieuchi.noi_dung }}</strong>
              <ion-note>{{ formatDate(phieuchi.created_at) }}</ion-note>
            </ion-label>

            <ion-text>{{ formatMoney(Number(phieuchi.so_tien)) }}</ion-text>
          </ion-item>
        </div>
      </ion-list>

      <FilterFab :icon="hasFilter ? funnel : funnelOutline" color="secondary" :scrollTarget="contentRef" @click="isFilterOpen = true" />

      <FilterModal
        title="Bộ lọc thu chi"
        v-model:isOpen="isFilterOpen"
        v-model:modelValue="filters[segmentValue]"
        :defaultFilter="defaultFilters[segmentValue]"
        @handleApply="handleApply"
      >
        <template #filters="{ tempFilter }">
          <ion-item lines="none" @click="isThoiGianModalOpen = true">
            <ion-label>Thời gian</ion-label>
            <ion-text>{{ getMonth(tempFilter.thoi_gian) + "/" + getYear(tempFilter.thoi_gian) }}</ion-text>
          </ion-item>

          <ion-item lines="none">
            <ion-select v-model="tempFilter.nha" label="Nhà">
              <ion-select-option value="">Tất cả</ion-select-option>
              <ion-select-option v-for="nha in thuchi.allNha" :key="nha.id" :value="nha.id">{{ nha.ten }}</ion-select-option>
            </ion-select>
          </ion-item>

          <SheetModal v-model:isOpen="isThoiGianModalOpen" :initial-breakpoint="0.5" :breakpoints="[0, 0.25, 0.5]">
            <template #content>
              <ion-datetime prefer-wheel locale="vi-VN" presentation="month-year" placeholder="Chọn thời gian" v-model="tempFilter.thoi_gian" />
            </template>
          </SheetModal>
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
  IonBadge,
  IonNote,
  IonSelect,
  IonSelectOption,
  IonDatetime,
  IonText,
  IonCard,
  IonCardContent,
  IonAvatar,
  IonIcon,
} from "@ionic/vue";
import { funnelOutline, funnel, warning } from "ionicons/icons";
import { computed, onMounted, ref, watch } from "vue";
import { AD_IMAGES_URL, formatDate, formatMoney, FORYOU_IMAGES_URL, getMonth, getYear } from "@/utils/helper";

import { useHoaDonStore } from "@/stores/hoadon";
import { useThuChiStore } from "@/stores/thuchi";
import FilterFab from "@/components/FloatingFab/FilterFab/FilterFab.vue";
import FilterModal from "@/components/Modal/FilterModal/FilterModal.vue";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import Loading from "@/components/Loading/Loading.vue";
import ViewHoaDon from "../hoadon/chitiet/ViewHoaDon.vue";
import "./ThuchiPage.css";

const handleApply = () => {
  console.log(filters.value[segmentValue.value as keyof typeof filters.value]);
  thuchi.getThuChi(segmentValue.value, filters.value[segmentValue.value].nha, filters.value[segmentValue.value].thoi_gian);
};

const openViewHoaDonModal = (id: number) => (activeHoadonId.value = id);
const handleViewHoaDon = (id_hoa_don: number, id_hop_dong: number) => {
  openViewHoaDonModal(id_hoa_don);
  hoadon.getHoaDon(id_hoa_don, id_hop_dong, filters.value[segmentValue.value].thoi_gian);
};

const today = new Date();
today.setMonth(today.getMonth() - 2); // Giảm 2 tháng

const defaultFilters = {
  thu_chi: {
    nha: "",
    thoi_gian: today.toISOString(),
  },
};

const hoadon = useHoaDonStore();
const thuchi = useThuChiStore();
const activeHoadonId = ref<number | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const segmentValue = ref<keyof typeof filters.value>("thu_chi");
const isThoiGianModalOpen = ref(false);
const isFilterOpen = ref(false);
const filters = ref({
  thu_chi: { ...defaultFilters["thu_chi"] },
});

const hasFilter = computed(() => {
  const current = filters.value[segmentValue.value];
  const def = defaultFilters[segmentValue.value];

  return (Object.keys(def) as (keyof typeof def)[]).some((key) => current[key] !== def[key]);
});

const thu = computed(() => {
  const ketqua_tongthu = tinhToanTongThu();

  return {
    tong: Number(thuchi.allData.sumAllPhieuThu) + Number(thuchi.allData.sumAllPhieuThuPhu),
    cdt: ketqua_tongthu.totalCDTThu,
    foryou: ketqua_tongthu.totalCTYThu,
  };
});

const chi = computed(() => {
  const ketqua_tongchi = tinhToanTongChi();

  return {
    tong: Number(thuchi.allData.sumAllPhieuChi) + Number(thuchi.allData.sumAllPhieuChiPhu) + Number(thuchi.allData.sumAllTaiSan) + Number(thuchi.allData.sumAllVatTu),
    cdt: ketqua_tongchi.totalCDTChi,
    foryou: ketqua_tongchi.totalCTYChi,
  };
});

const diennuoc = computed(() => {
  const ketqua_tongthu = tinhToanTongThu();
  const ketqua_tongchi = tinhToanTongChi();

  return {
    dien: { tong: ketqua_tongthu.thuDien, chi: ketqua_tongchi.chiDien },
    nuoc: { tong: ketqua_tongthu.thuNuoc, chi: ketqua_tongchi.chiNuoc },
  };
});

const tinhToanTongThu = () => {
  let totalCDTThu = 0;
  let totalCTYThu = 0;
  let thuDien = 0;
  let thuNuoc = 0;

  // START TỔNG
  thuchi.allData.allPhieuThu.forEach((phieuthu: any) => {
    phieuthu.allHDThu.forEach((hoaDonThu: any) => {
      if (hoaDonThu.user_hoan_thanh && hoaDonThu.user_hoan_thanh.group_user == "Chủ đầu tư") totalCDTThu += hoaDonThu.tong_tien;
      else totalCTYThu += hoaDonThu.tong_tien;
    });
  });

  thuchi.allData.allPhieuThuPhu.forEach((phieuthu: any) => {
    if (phieuthu.hien_thi_cdt == 1) totalCTYThu += phieuthu.so_tien;
  });
  // END TỔNG

  // START ĐIỆN NƯỚC
  thuchi.allData.allPhieuThu.forEach((phieuthu: any) => {
    if (phieuthu.hien_thi_cdt == 1) {
      thuDien += phieuthu.tong_tien_dien + phieuthu.tong_tien_dien_khoang;
      thuNuoc += phieuthu.tong_tien_nuoc + phieuthu.tong_tien_nuoc_khoang;
    }
  });
  // END ĐIỆN NƯỚC

  return {
    totalCDTThu,
    totalCTYThu,
    thuDien,
    thuNuoc,
  };
};

const tinhToanTongChi = () => {
  let totalCDTChi = 0;
  let totalCTYChi = 0;
  let chiDien = 0;
  let chiNuoc = 0;

  // START TỔNG
  thuchi.allData.allPhieuChi.forEach((phieuchi: any) => {
    if (phieuchi.chu_nha_da_thanh_toan == 1) totalCDTChi += Number(phieuchi.so_tien);
    else totalCTYChi += Number(phieuchi.so_tien);
  });

  thuchi.allData.allPhieuChiPhu.forEach((phieuchi: any) => {
    if (phieuchi.hien_thi_cdt == 1) totalCTYChi += Number(phieuchi.so_tien);
  });
  // END TỔNG

  // START ĐIỆN NƯỚC
  thuchi.allData.allPhieuChi.forEach((phieuchi: any) => {
    if (phieuchi.hien_thi_cdt == 1) {
      if (phieuchi.id_loai_chi == 3) chiDien += Number(phieuchi.so_tien);
      if (phieuchi.id_loai_chi == 4) chiNuoc += Number(phieuchi.so_tien);
    }
  });
  // END ĐIỆN NƯỚC

  return {
    totalCDTChi,
    totalCTYChi,
    chiDien,
    chiNuoc,
  };
};

onMounted(() => {
  thuchi.getThuChi(segmentValue.value, "", today.toISOString());
});

watch(activeHoadonId, (val) => {
  hoadon.hoadonDetail = {};
  hoadon.hopdong = {};
});
</script>
