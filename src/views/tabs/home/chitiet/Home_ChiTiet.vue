<template>
  <BaseModal :title="`Chi tiết nhà ${nha.selectedNha.ten}`" contentClass="main-content" :isOpen="isOpen" @close="closeModal">
    <template #subToolbar>
      <SegmentFab
        v-model="segmentValue"
        :options="[
          { value: 'tinhtrang', label: 'Tình trạng' },
          { value: 'taisan', label: 'Tài sản' },
        ]"
        @change="onSegmentChanged"
      />
    </template>

    <template #content>
      <Loading :is-open="nha.isLoading.detailNha" />

      <ion-list class="main-list">
        <template v-if="segmentValue === 'tinhtrang'">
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
            <ion-item
              v-for="(phong, key) in nha.nhaDetail.all_phong"
              button
              :key="phong.id"
              :detail="false"
              :lines="key === nha.nhaDetail.all_phong.length - 1 ? 'none' : 'full'"
              @click="(isDetailModalOpen = true), (nha.selectedPhong = phong)"
            >
              <!-- CÓ HỢP ĐỒNG -->
              <template v-if="phong.hop_dong_cho_thue">
                <template v-for="khach in phong.hop_dong_cho_thue.all_khach">
                  <ion-thumbnail v-if="khach.nguoi_dai_dien" slot="start">
                    <img v-if="khach.id_file" :src="`https://lh4.googleusercontent.com/u/0/d/${khach.id_file}`" />
                    <img v-else-if="khach.avatar" :src="`${AD_IMAGES_URL}/images/khachthue/avatar/${khach.avatar}`" />
                    <img v-else :src="`${AD_IMAGES_URL}/template/img/avatar.png`" />
                  </ion-thumbnail>
                </template>

                <ion-label v-for="khach in phong.hop_dong_cho_thue.all_khach">
                  <template v-if="khach.nguoi_dai_dien">
                    <div class="sub-title">
                      <ion-badge mode="ios" color="light"> {{ phong.ten }} </ion-badge>
                      <ion-badge mode="ios" color="medium"> {{ khach.sdt_khach }} </ion-badge>
                    </div>

                    <ion-badge mode="ios" class="text-white" :color="getBadgeColor(phong.tinh_trang_san_pham)">
                      {{ phong.tinh_trang_san_pham }}
                    </ion-badge>

                    <h2 class="capitalize-text font-bold">{{ khach.ten_khach.toLowerCase() }}</h2>
                    <div class="text-grey font13">NGÀY KÝ: {{ formatDate(phong.hop_dong_cho_thue.ngay_ky) }}</div>
                    <div class="text-grey font13">
                      HẾT HĐ:
                      <span :class="isExpired(phong.hop_dong_cho_thue.ngay_het_han) ? 'text-warning' : ''">{{ formatDate(phong.hop_dong_cho_thue.ngay_het_han) }}</span>
                    </div>
                  </template>
                </ion-label>

                <ion-label v-if="phong.hop_dong_cho_thue.all_khach.length === 0">
                  <div class="sub-title">
                    <ion-badge mode="ios" color="light"> {{ phong.ten }} </ion-badge>
                    <ion-badge mode="ios" class="text-white" :color="getBadgeColor(phong.tinh_trang_san_pham)">
                      {{ phong.tinh_trang_san_pham }}
                      <template
                        v-if="phong.tinh_trang_san_pham == 'Báo trả' || phong.tinh_trang_san_pham == 'Báo trả / Giữ chỗ' || phong.tinh_trang_san_pham == 'Báo trả / Cho thuê'"
                      >
                        ({{ formatDate(phong.ngay_bao_tra) }})
                      </template>
                      <template v-else-if="phong.tinh_trang_san_pham == 'Giữ chỗ' || phong.tinh_trang_san_pham == 'Báo trả / Giữ chỗ'">
                        ({{ formatDate(phong.ngay_giu_cho) }})
                      </template>
                    </ion-badge>
                  </div>
                  <div class="text-grey font13">NGÀY KÝ: {{ formatDate(phong.hop_dong_cho_thue.ngay_ky) }}</div>
                </ion-label>

                <ion-text>
                  <div class="text-grey font14">{{ formatMoney(phong.hop_dong_cho_thue.tien_coc) }}</div>
                  <div class="text-grey font14">{{ formatMoney(phong.hop_dong_cho_thue.gia_thue) }}</div>
                </ion-text>
              </template>

              <!-- KHÔNG CÓ HỢP ĐỒNG -->
              <ion-label v-else>
                <div class="sub-title">
                  <ion-badge mode="ios" color="light"> {{ phong.ten }} </ion-badge>
                  <ion-badge mode="ios" color="danger"> Trống </ion-badge>
                </div>
              </ion-label>
            </ion-item>
          </div>
        </template>

        <template v-if="segmentValue === 'taisan'" v-for="phong in nha.nhaDetail.all_phong">
          <ion-item v-for="(taisan, key) in phong.all_tai_san" :key="taisan.id" :detail="false" :lines="key === phong.all_tai_san.length - 1 ? 'none' : 'full'">
            <ion-thumbnail slot="start">
              <img :src="`${AD_IMAGES_URL}/images/taisan/ten/${taisan.ten.id}/${taisan.ten.hinh_anh}`" />
            </ion-thumbnail>

            <ion-label>
              <ion-badge mode="ios" color="light"> {{ phong.ten }} </ion-badge>
              <div>{{ taisan.ten.ten }}</div>
              <ion-note>{{ formatDate(taisan.created_at) }}</ion-note>
            </ion-label>

            <ion-text color="medium"> {{ formatMoney(taisan.gia_tien) }} </ion-text>
          </ion-item>
        </template>
      </ion-list>

      <Phong_ChiTiet v-if="isDetailModalOpen" v-model:isOpen="isDetailModalOpen" />
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonCard, IonCardContent, IonLabel, IonBadge, IonNote, IonList, IonItem, IonText, IonThumbnail } from "@ionic/vue";
import { computed, onMounted, ref, watch } from "vue";
import { useNhaStore } from "@/stores/nha";
import { AD_IMAGES_URL, formatDate, formatMoney } from "@/utils/helper";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import Loading from "@/components/Loading/Loading.vue";
import Phong_ChiTiet from "./Phong_ChiTiet.vue";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const nha = useNhaStore();
const isDetailModalOpen = ref(false);
const segmentValue = ref("tinhtrang");
const stats = computed(() => [
  {
    name: "Tình trạng",
    data: [
      { label: "Cho thuê", value: nha.statsDetail.countChoThue ?? 0, classCard: "boxtq", classValue: "text-success" },
      { label: "Hết HĐ", value: nha.statsDetail.countHetHD ?? 0, classCard: "boxtq", classValue: "text-warning" },
      { label: "Trống", value: nha.statsDetail.countTrong ?? 0, classCard: "boxtq", classValue: "text-danger" },
      { label: "Báo trả", value: nha.statsDetail.countBaoTra ?? 0, classCard: "boxtq", classValue: "text-pink" },
      { label: "Giữ chỗ", value: nha.statsDetail.countGiuCho ?? 0, classCard: "boxtq", classValue: "text-blue" },
    ],
  },
]);
const statusColors: Record<string, string> = {
  "Cho thuê": "success",
  "Báo trả": "tertiary",
  "Báo trả / Giữ chỗ": "tertiary",
  "Báo trả / Cho thuê": "tertiary",
  "Giữ chỗ": "primary",
};

const isExpired = (dateStr: string) => {
  if (!dateStr) return false;
  const today = new Date();
  const endDate = new Date(dateStr);
  return endDate < today; // true nếu hết hạn
};
const getBadgeColor = (status: string) => statusColors[status] || "danger";
const onSegmentChanged = (value: string) => console.log("Segment changed:", value);
const closeModal = () => emit("update:isOpen", false);

onMounted(() => {
  nha.getDetailNha(segmentValue.value);
});

watch(isDetailModalOpen, (isOpenModal) => {
  if (!isOpenModal) {
    nha.selectedPhong = {};
    nha.phongDetail = {};
  }
});
</script>
