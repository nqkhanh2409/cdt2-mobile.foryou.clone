<template>
  <BaseModal :title="`Chi tiết phòng ${nha.selectedPhong.ten}`" contentClass="main-content" :isOpen="isOpen" @close="closeModal">
    <template #subToolbar>
      <SegmentFab
        v-model="segmentValue"
        :options="[
          { value: 'tinhtrang', label: 'Tình trạng' },
          { value: 'dadi', label: 'Đã đi' },
          { value: 'taisan', label: 'Tài sản' },
        ]"
        @change="onSegmentChanged"
      />
    </template>

    <template #content>
      <Loading :is-open="nha.isLoading.detailPhong" />

      <ion-list class="main-list">
        <template v-if="segmentValue === 'tinhtrang'">
          <!-- Hợp đồng -->
          <div class="section">
            <div class="title text-grey"><h5>Hợp đồng</h5></div>
            <ion-item
              v-for="(hopdong, key) in nha.phongDetail.all_hop_dong_cho_thue"
              :key="key"
              :detail="false"
              :lines="key === nha.phongDetail.all_hop_dong_cho_thue.length - 1 ? 'none' : 'full'"
            >
              <ion-label>
                <ion-badge mode="ios" class="bg-baotra text-grey"> {{ formatMoney(hopdong.tien_coc) }} </ion-badge>
                <ion-note>{{ hopdong.thanh_toan === "1-3" ? "Đợt 1 (1-3)" : hopdong.thanh_toan === "11-13" ? "Đợt 2 (11-13)" : "Đợt 3 (21-23)" }}</ion-note>
                <ion-note>NGÀY KÝ: {{ formatDate(hopdong.ngay_ky) }}</ion-note>
                <ion-note>HẾT HĐ: {{ formatDate(hopdong.ngay_het_han) }}</ion-note>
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

        <template v-if="segmentValue === 'dadi'">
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

        <template v-if="segmentValue === 'taisan'">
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
import { onMounted, ref } from "vue";
import { useNhaStore } from "@/stores/nha";
import { formatDate, formatMoney } from "@/utils/helper";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import Loading from "@/components/Loading/Loading.vue";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const nha = useNhaStore();
const isDetailModalOpen = ref(false);
const segmentValue = ref("tinhtrang");

const closeModal = () => emit("update:isOpen", false);
const onSegmentChanged = (value: string) => console.log("Segment changed:", value);

onMounted(() => {
  nha.getDetailPhong(segmentValue.value);
});
</script>
