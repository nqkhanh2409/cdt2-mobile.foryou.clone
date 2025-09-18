<template>
  <div v-for="(nha, index) in hoadon.nhaList" :key="index" :class="['section', index === hoadon.nhaList.length - 1 ? 'section-last' : '']">
    <div class="title text-grey">
      <h5>Hóa đơn nhà {{ nha.ten }}</h5>
    </div>

    <template v-for="(phong, key) in nha.all_phong">
      <ion-item
        v-if="getHopDong(phong) && getHopDong(phong).hoa_don"
        button
        :detail="false"
        :lines="key === nha.all_phong.length - 1 ? 'none' : 'full'"
        @click="handleViewHoaDon(getHopDong(phong).hoa_don.id, getHopDong(phong).id)"
      >
        <ion-label>
          <strong>{{ nha.ten }} | {{ phong.ten }}</strong>
          <ion-note>
            Đợt {{ getHopDong(phong).thanh_toan == "1-3" ? "1" : getHopDong(phong).thanh_toan == "11-13" ? "2" : getHopDong(phong).thanh_toan == "21-23" ? "3" : "" }}
          </ion-note>
        </ion-label>

        <ion-text> {{ formatMoney(getHopDong(phong).hoa_don.tong_tien_can_thanh_toan) }} </ion-text>

        <!-- Chi Tiết Hóa Đơn Modal -->
        <ViewHoaDon :isOpen="activeHoadonId === getHopDong(phong).hoa_don.id" @update:is-open="(val) => (activeHoadonId = val ? getHopDong(phong).hoa_don.id : null)" />
      </ion-item>
    </template>
  </div>
</template>

<script setup lang="ts">
import { IonLabel, IonNote, IonItem, IonText } from "@ionic/vue";
import { ref, watch } from "vue";
import { formatMoney } from "@/utils/helper";
import { useHoaDonStore } from "@/stores/hoadon";
import ViewHoaDon from "./ViewHoaDon.vue";
import "./ChiTiet.css";

const emit = defineEmits<{
  handleViewHoaDon: [id_hoa_don: number, id_hop_dong: number];
}>();

const getHopDong = (phong: any) => phong.hop_dong_cho_thue;
const openViewClipModal = (id: number) => (activeHoadonId.value = id);
const handleViewHoaDon = (id_hoa_don: number, id_hop_dong: number) => {
  openViewClipModal(id_hoa_don);
  emit("handleViewHoaDon", id_hoa_don, id_hop_dong);
};

const hoadon = useHoaDonStore();
const activeHoadonId = ref<number | null>(null);

watch(activeHoadonId, (val) => {
  hoadon.hoadonDetail = {};
  hoadon.hopdong = {};
});
</script>
