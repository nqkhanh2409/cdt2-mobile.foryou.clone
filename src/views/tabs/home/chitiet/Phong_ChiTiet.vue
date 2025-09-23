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
          <div v-if="nha.phongDetail.tinh_trang_san_pham == 'Trống'" class="no-data ion-text-center">
            <div class="ion-padding-top"><ion-icon class="font50" color="warning" :icon="warning" /></div>
            <h4 class="text-silver">
              Hiện tại đang trống <br />
              Chưa có hợp đồng thuê.
            </h4>
          </div>

          <template v-else>
            <!-- Hợp đồng -->
            <div class="section">
              <div class="title text-grey"><h5>Hợp đồng</h5></div>
              <template v-for="(hopdong, key) in nha.phongDetail.all_hop_dong_cho_thue">
                <ion-item
                  v-if="hopdong.tinh_trang_hop_dong == 'Cho thuê'"
                  :key="key"
                  :detail="false"
                  :lines="key === nha.phongDetail.all_hop_dong_cho_thue.length - 1 ? 'none' : 'full'"
                >
                  <ion-label>
                    <div class="sub-title">
                      <ion-badge mode="ios" class="bg-baotra text-grey"> {{ formatMoney(hopdong.tien_coc) }} </ion-badge>
                      <ion-badge v-if="hopdong.signature" mode="ios" color="success" class="text-white"> HĐ Online </ion-badge>
                    </div>
                    <ion-note>{{ hopdong.thanh_toan === "1-3" ? "Đợt 1 (1-3)" : hopdong.thanh_toan === "11-13" ? "Đợt 2 (11-13)" : "Đợt 3 (21-23)" }}</ion-note>
                    <ion-note>NGÀY KÝ: {{ formatDate(hopdong.ngay_ky) }}</ion-note>
                    <ion-note>HẾT HĐ: {{ formatDate(hopdong.ngay_het_han) }}</ion-note>
                  </ion-label>

                  <div class="action-icons">
                    <ion-icon size="large" class="text-blue" :icon="play" @click="openViewClipModal(hopdong.id)" />
                    <ion-icon size="large" class="text-info" :icon="imageIcon" @click="openViewDetailHopDongModal(hopdong.id)" />
                  </div>

                  <div style="display: none">
                    <a
                      v-if="hopdong.video_checkin"
                      data-type="video"
                      :data-gallery="`hopdong-checkin1-${hopdong.id}`"
                      :href="`https://www.youtube.com/watch?v=${hopdong.video_checkin}`"
                    >
                      <img :src="`https://img.youtube.com/vi/${hopdong.video_checkin}/mqdefault.jpg`" />
                    </a>
                    <a
                      v-if="hopdong.video_checkin_2"
                      data-type="video"
                      :data-gallery="`hopdong-checkin2-${hopdong.id}`"
                      :href="`https://www.youtube.com/watch?v=${hopdong.video_checkin_2}`"
                    >
                      <img :src="`https://img.youtube.com/vi/${hopdong.video_checkin_2}/mqdefault.jpg`" />
                    </a>
                    <a
                      v-if="hopdong.video_checkout"
                      data-type="video"
                      :data-gallery="`hopdong-checkout1-${hopdong.id}`"
                      :href="`https://www.youtube.com/watch?v=${hopdong.video_checkout}`"
                    >
                      <img :src="`https://img.youtube.com/vi/${hopdong.video_checkout}/mqdefault.jpg`" />
                    </a>
                    <a
                      v-if="hopdong.video_checkout_2"
                      data-type="video"
                      :data-gallery="`hopdong-checkout2-${hopdong.id}`"
                      :href="`https://www.youtube.com/watch?v=${hopdong.video_checkout_2}`"
                    >
                      <img :src="`https://img.youtube.com/vi/${hopdong.video_checkout_2}/mqdefault.jpg`" />
                    </a>
                  </div>

                  <!-- Chi tiết hợp đồng Modal -->
                  <SheetModal
                    contentClass="main-content"
                    :style="`${FORYOU_IMAGES_URL}/template/assets/css/bootstrap.min.css`"
                    :initial-breakpoint="1"
                    :breakpoints="[0, 1]"
                    :isOpen="activeHopdongDetailId === hopdong.id"
                    @update:is-open="(val) => (activeHopdongDetailId = val ? hopdong.id : null)"
                  >
                    <template #content>
                      <Loading :is-open="nha.isLoading.detailHopDong" />
                      <div v-html="nha.hopdongDetail"></div>
                    </template>
                  </SheetModal>

                  <!-- CLIP Modal -->
                  <SheetModal
                    contentClass="main-content"
                    :initial-breakpoint="0.25"
                    :breakpoints="[0, 0.25, 0.5]"
                    :isOpen="activeHopdongId === hopdong.id"
                    @update:is-open="(val) => (activeHopdongId = val ? hopdong.id : null)"
                  >
                    <template #content>
                      <ion-button v-if="hopdong.video_checkin" mode="ios" expand="block" class="btn-bg-primary" @click="openGallery($event, `hopdong-checkin1-${hopdong.id}`)">
                        <ion-icon slot="start" :icon="play" /> Xem clip checkin 1
                      </ion-button>
                      <ion-button v-if="hopdong.video_checkin_2" mode="ios" expand="block" class="btn-bg-primary" @click="openGallery($event, `hopdong-checkin2-${hopdong.id}`)">
                        <ion-icon slot="start" :icon="play" /> Xem clip checkin 2
                      </ion-button>
                      <ion-button v-if="hopdong.video_checkout" mode="ios" expand="block" class="btn-bg-danger" @click="openGallery($event, `hopdong-checkout1-${hopdong.id}`)">
                        <ion-icon slot="start" :icon="play" /> Xem clip checkout 1
                      </ion-button>
                      <ion-button v-if="hopdong.video_checkout_2" mode="ios" expand="block" class="btn-bg-danger" @click="openGallery($event, `hopdong-checkout2-${hopdong.id}`)">
                        <ion-icon slot="start" :icon="play" /> Xem clip checkout 2
                      </ion-button>
                    </template>
                  </SheetModal>
                </ion-item>
              </template>
            </div>

            <!-- Thông tin khách thuê -->
            <div class="section">
              <div class="title text-grey"><h5>Thông tin khách thuê</h5></div>
              <template v-for="hopdong in nha.phongDetail.all_hop_dong_cho_thue">
                <ion-item v-if="hopdong.tinh_trang_hop_dong == 'Cho thuê' || hopdong.tinh_trang_hop_dong == 'Báo trả'" lines="none">
                  <template v-for="khach in hopdong.all_khach">
                    <template v-if="khach.nguoi_dai_dien">
                      <ion-thumbnail slot="start">
                        <img v-if="khach.id_file" :src="`https://lh4.googleusercontent.com/u/0/d/${khach.id_file}`" />
                        <img v-else-if="khach.avatar" :src="`${AD_IMAGES_URL}/images/khachthue/avatar/${khach.avatar}`" />
                        <img v-else :src="`${AD_IMAGES_URL}/template/img/avatar.png`" />
                      </ion-thumbnail>

                      <ion-label>
                        <div class="sub-title">
                          <ion-badge mode="ios" color="light"> {{ khach.gioi_tinh ? "Nam" : "Nữ" }} </ion-badge>
                          <ion-badge mode="ios" color="medium"> {{ khach.sdt_khach }} </ion-badge>
                        </div>

                        <ion-badge mode="ios" color="primary"> {{ khach.cccd }} </ion-badge>
                        <ion-icon :icon="key" color="danger" />

                        <h2 class="capitalize-text font-bold">{{ khach.ten_khach.toLowerCase() }}</h2>
                        <div class="text-grey font13">{{ formatDate(khach.ngay_sinh) }}</div>
                      </ion-label>

                      <ion-icon size="large" class="text-info" :icon="imageIcon" @click="openGallery($event, `khachthue-${khach.id}`)" />
                    </template>

                    <div style="display: none">
                      <template v-for="hinhAnh in khach.all_hinh_anh">
                        <a v-if="hinhAnh.id_file" data-type="image" :data-gallery="`khachthue-${khach.id}`" :href="`https://lh4.googleusercontent.com/u/0/d/${hinhAnh.id_file}`">
                          <img :src="`https://lh4.googleusercontent.com/u/0/d/${hinhAnh.id_file}=w320?authuser=0`" />
                        </a>
                        <a v-else data-type="image" :data-gallery="`khachthue-${khach.id}`" :href="`${AD_IMAGES_URL}/images/khachthue/${khach.id}/${hinhAnh.name}`">
                          <img :src="`${AD_IMAGES_URL}/images/khachthue/${khach.id}/${hinhAnh.name}`" />
                        </a>
                      </template>
                    </div>
                  </template>
                </ion-item>
              </template>
            </div>

            <!-- Danh sách hóa đơn -->
            <div class="section section-last">
              <div class="title text-grey"><h5>Danh sách hóa đơn</h5></div>
              <template v-for="hopdong in nha.phongDetail.all_hop_dong_cho_thue">
                <ion-item
                  v-for="(thang, key) in nha.phongDetail.allThang[hopdong.id]"
                  :key="key"
                  :detail="false"
                  :lines="key === nha.phongDetail.allThang[hopdong.id].length - 1 ? 'none' : 'full'"
                >
                  <ion-label>
                    <ion-badge mode="ios" color="medium"> {{ thang.thang }} </ion-badge>
                    <div>
                      TỔNG TIỀN: <span class="font-bold">{{ formatMoney(thang.tong_tien) }}</span>
                    </div>
                    <div>
                      ĐÃ THANH TOÁN: <span class="font-bold text-success">{{ formatMoney(thang.da_thanh_toan) }}</span>
                    </div>
                    <div>
                      DƯ NỢ: <span class="font-bold text-red">{{ formatMoney(thang.hoa_don_du_no_cu) }}</span>
                    </div>
                  </ion-label>
                </ion-item>
              </template>
            </div>
          </template>
        </template>

        <template v-if="segmentValue === 'dadi'">
          <div class="section section-last">
            <div class="title text-grey"><h5>Danh sách hợp đồng</h5></div>
            <ion-item v-for="(hopdong, key) in nha.phongDetail.allHDDaDi" :key="key" :detail="false" :lines="key === nha.phongDetail.allHDDaDi.length - 1 ? 'none' : 'full'">
              <ion-label>
                <div class="sub-title">
                  <ion-badge mode="ios" color="medium"> {{ hopdong.ngay_thanh_ly ? formatDate(hopdong.ngay_thanh_ly) : "ngày chưa xác định" }} </ion-badge>
                  <ion-badge mode="ios" color="light"> #{{ hopdong.ma_hop_dong }} </ion-badge>
                </div>
                <ion-badge mode="ios" color="secondary"> {{ hopdong.bao_tra ? hopdong.bao_tra.type : "Chưa xác định" }} </ion-badge>
                <ion-note>THỜI GIAN Ở: {{ hopdong.ngay_ky && hopdong.ngay_thanh_ly ? formatDiffDates(hopdong.ngay_ky, hopdong.ngay_thanh_ly) : "Chưa xác định" }}</ion-note>
                <ion-note>NGÀY KÝ: {{ hopdong.ngay_ky ? formatDate(hopdong.ngay_ky) : "chưa xác định" }}</ion-note>
                <ion-note>HẾT HĐ: {{ hopdong.ngay_het_han ? formatDate(hopdong.ngay_het_han) : "chưa xác định" }}</ion-note>
              </ion-label>

              <div class="action-icons">
                <ion-icon v-if="hopdong.video_checkout || hopdong.video_checkout_2" size="large" class="text-blue" :icon="play" @click="openViewClipModal(hopdong.id)" />
                <ion-icon size="large" class="text-info" :icon="imageIcon" @click="openViewDetailHopDongModal(hopdong.id)" />
              </div>

              <div style="display: none">
                <a
                  v-if="hopdong.video_checkout"
                  data-type="video"
                  :data-gallery="`hopdong-checkout1-${hopdong.id}`"
                  :href="`https://www.youtube.com/watch?v=${hopdong.video_checkout}`"
                >
                  <img :src="`https://img.youtube.com/vi/${hopdong.video_checkout}/mqdefault.jpg`" />
                </a>
                <a
                  v-if="hopdong.video_checkout_2"
                  data-type="video"
                  :data-gallery="`hopdong-checkout2-${hopdong.id}`"
                  :href="`https://www.youtube.com/watch?v=${hopdong.video_checkout_2}`"
                >
                  <img :src="`https://img.youtube.com/vi/${hopdong.video_checkout_2}/mqdefault.jpg`" />
                </a>
              </div>

              <!-- Chi tiết hợp đồng Modal -->
              <SheetModal
                contentClass="main-content"
                :initial-breakpoint="1"
                :breakpoints="[0, 1]"
                :isOpen="activeHopdongDetailId === hopdong.id"
                @update:is-open="(val) => (activeHopdongDetailId = val ? hopdong.id : null)"
              >
                <template #content>
                  <Loading :is-open="nha.isLoading.detailHopDong" />
                  <div v-html="nha.hopdongDetail"></div>
                </template>
              </SheetModal>

              <!-- CLIP Modal -->
              <SheetModal
                contentClass="main-content"
                :initial-breakpoint="0.25"
                :breakpoints="[0, 0.25, 0.5]"
                :isOpen="activeHopdongId === hopdong.id"
                @update:is-open="(val) => (activeHopdongId = val ? hopdong.id : null)"
              >
                <template #content>
                  <ion-button v-if="hopdong.video_checkout" mode="ios" expand="block" class="btn-bg-danger" @click="openGallery($event, `hopdong-checkout1-${hopdong.id}`)">
                    <ion-icon slot="start" :icon="play" /> Xem clip checkout 1
                  </ion-button>
                  <ion-button v-if="hopdong.video_checkout_2" mode="ios" expand="block" class="btn-bg-danger" @click="openGallery($event, `hopdong-checkout2-${hopdong.id}`)">
                    <ion-icon slot="start" :icon="play" /> Xem clip checkout 2
                  </ion-button>
                </template>
              </SheetModal>
            </ion-item>
          </div>
        </template>

        <template v-if="segmentValue === 'taisan'">
          <ion-item v-for="(taisan, key) in nha.phongDetail.allTaiSan" :key="taisan.id" :detail="false" :lines="key === nha.phongDetail.allTaiSan.length - 1 ? 'none' : 'full'">
            <ion-thumbnail slot="start">
              <img :src="`${AD_IMAGES_URL}/images/taisan/ten/${taisan.tai_san.ten.id}/${taisan.tai_san.ten.hinh_anh}`" />
            </ion-thumbnail>

            <ion-label>
              <ion-badge mode="ios" color="light"> {{ nha.phongDetail.ten }} </ion-badge>
              <div>{{ taisan.tai_san.ten.ten }}</div>
              <ion-note>{{ formatDate(taisan.tai_san.created_at) }}</ion-note>
            </ion-label>

            <ion-text color="medium"> {{ formatMoney(taisan.tai_san.gia_tien) }} </ion-text>
          </ion-item>
        </template>
      </ion-list>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { IonIcon, IonLabel, IonBadge, IonNote, IonList, IonItem, IonText, IonThumbnail, IonButton } from "@ionic/vue";
import { image as imageIcon, key, play, warning } from "ionicons/icons";

import { AD_IMAGES_URL, diffDates, formatDate, formatMoney, FORYOU_IMAGES_URL } from "@/utils/helper";
import { useNhaStore } from "@/stores/nha";
import { useGlightbox } from "@/components/Lightbox/Lightbox";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";
import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import Loading from "@/components/Loading/Loading.vue";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const nha = useNhaStore();
const activeHopdongDetailId = ref<number | null>(null);
const activeHopdongId = ref<number | null>(null);
const segmentValue = ref("tinhtrang");

const { openGallery } = useGlightbox();
const closeModal = () => emit("update:isOpen", false);
const openViewDetailHopDongModal = (id: number) => {
  activeHopdongDetailId.value = id;
  nha.getDetailHopDong(id);
};
const openViewClipModal = (id: number) => (activeHopdongId.value = id);
const onSegmentChanged = (value: string) => nha.getDetailPhong(value);
const formatDiffDates = (startIso: string, endIso: string) => {
  const result = diffDates(startIso, endIso);
  if (!result) return "";
  return `${result.years} năm ${result.months} tháng ${result.days} ngày`;
};

onMounted(() => {
  nha.getDetailPhong(segmentValue.value);
});

watch(activeHopdongDetailId, (val) => {
  nha.hopdongDetail = "";
});
</script>
