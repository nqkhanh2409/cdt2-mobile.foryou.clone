<template>
  <!-- Tổng thu chi -->
  <div class="section section-last">
    <div class="title text-grey">
      <ion-card class="bg-chothue stat-card">
        <ion-card-content class="ion-text-center">
          <ion-icon :icon="logoUsd" size="large" class="text-green font45" />

          <div class="ion-display-flex ion-justify-content-between">
            <div>
              Đã thu: <span class="font-bold text-green font18">{{ formatMoney(tong.da_thu) }}</span>
            </div>
            <div>
              Chưa thu: <span class="font-bold text-red font18">{{ formatMoney(tong.can_thu) }}</span>
            </div>
          </div>

          <ion-progress-bar mode="ios" :value="progress" class="progress-bar" />

          <div class="ion-display-flex ion-justify-content-between">
            <div>Chủ đầu tư thu:</div>
            <div class="font-bold text-green font16">{{ formatMoney(tong.cdt) }}</div>
          </div>

          <div class="ion-display-flex ion-justify-content-between">
            <div>ForYou (4U) thu:</div>
            <div class="font-bold text-blue font16">{{ formatMoney(tong.foryou) }}</div>
          </div>
        </ion-card-content>
      </ion-card>
    </div>
  </div>

  <!-- Chi tiết theo đợt -->
  <div class="section section-last">
    <div class="title text-grey">
      <h5>Chi tiết theo đợt</h5>

      <div class="scroll-container">
        <ion-card v-for="(dot, index) in so_dot" :key="index" color="light" class="stat-card">
          <ion-card-content>
            <p>
              <span class="font-bold text-grey font16">Đợt {{ index + 1 }}: {{ dot.hoadon }}</span>
              <span class="text-silver"> Hóa đơn</span>
            </p>
            <p>
              Tổng tiền:
              <span class="font-bold text-black font16">{{ formatMoney(dot.tong) }}</span>
            </p>
            <p>
              Tổng tiền đã thu:
              <span class="font-bold text-green font16">{{ formatMoney(dot.da_thu) }}</span>
            </p>
          </ion-card-content>
        </ion-card>
      </div>
    </div>
  </div>

  <!-- Hóa đơn theo nhà -->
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
        <ion-badge mode="ios" color="light"> {{ nha.ten }} | {{ phong.ten }} </ion-badge>

        <ion-label class="ion-padding-start">
          <strong v-if="getHopDong(phong).hoa_don">{{ formatMoney(getHopDong(phong).hoa_don.tong_tien_can_thanh_toan) }}</strong>
        </ion-label>

        <div class="action-icons" v-if="getHopDong(phong).all_hoa_don_thu">
          <ion-chip
            v-for="(hoaDonThu, index) in getHopDong(phong).all_hoa_don_thu"
            :key="index"
            color="success"
            @click.stop="handleViewDetailThanhToan(hoaDonThu.id, getHopDong(phong).id)"
          >
            <ion-avatar>
              <img v-if="hoaDonThu.user_thu && hoaDonThu.user_thu.avatar" :src="`${AD_IMAGES_URL}/images/user/${hoaDonThu.user_thu.avatar}`" />
              <img v-else :src="`${AD_IMAGES_URL}/template/img/avatar.png`" />
            </ion-avatar>
            <ion-label class="font-bold text-green">{{ formatMoney(hoaDonThu.tong_tien) }}</ion-label>

            <!-- Chi Tiết Thanh Toán Modal -->
            <SheetModal
              contentClass="main-content ion-padding-top"
              :initial-breakpoint="1"
              :breakpoints="[0, 1]"
              :isOpen="activeHoadonId === hoaDonThu.id"
              @update:is-open="(val) => (activeHoadonId = val ? hoaDonThu.id : null)"
            >
              <template #content>
                <Loading :is-open="hoadon.isLoading.thanhtoanDetail" />

                <div class="main-list">
                  <div class="form-section">
                    <ion-grid>
                      <ion-row>
                        <ion-col size="4" class="text-green">Mã sản phẩm:</ion-col>
                        <ion-col class="font-bold">
                          {{ hoadon.thanhtoanDetail.phong ? hoadon.thanhtoanDetail.phong.loai : "" }} {{ hoadon.thanhtoanDetail.phong ? hoadon.thanhtoanDetail.phong.ten : "" }}
                        </ion-col>
                      </ion-row>
                      <ion-row>
                        <ion-col size="4" class="text-green">Tiền đã thu:</ion-col>
                        <ion-col class="font-bold">{{ formatMoney(hoadon.thanhtoanDetail.tong_tien) }}</ion-col>
                      </ion-row>
                      <ion-row>
                        <ion-col size="4" class="text-green">Người thu:</ion-col>
                        <ion-col>{{ hoadon.thanhtoanDetail.user_hoan_thanh ? hoadon.thanhtoanDetail.user_hoan_thanh.name : "" }}</ion-col>
                      </ion-row>
                      <ion-row>
                        <ion-col size="4" class="text-green">Ngày thu:</ion-col>
                        <ion-col>{{ formatDate(hoadon.thanhtoanDetail.thoi_gian_hoan_thanh) }}</ion-col>
                      </ion-row>
                      <ion-row>
                        <ion-col size="4" class="text-green">Ghi chú:</ion-col>
                        <ion-col>{{ hoadon.thanhtoanDetail.ghi_chu }}</ion-col>
                      </ion-row>
                      <ion-row class="image-preview-list ion-margin-top">
                        <template v-for="hinhAnh in hoadon.thanhtoanDetail.all_hinh_anh">
                          <div class="media-scroll" v-if="!hinhAnh.delete_in_queue">
                            <div class="media-wrapper">
                              <a
                                v-if="hinhAnh.id_file"
                                data-type="image"
                                :data-gallery="`hoadon-${hoadon.thanhtoanDetail.id}`"
                                :href="`https://lh4.googleusercontent.com/u/0/d/${hinhAnh.id_file}`"
                                @click="openGallery($event, `hoadon-${hoadon.thanhtoanDetail.id}`)"
                              >
                                <img class="media-preview" :src="`https://lh4.googleusercontent.com/u/0/d/${hinhAnh.id_file}=w320?authuser=0`" />
                              </a>
                              <a
                                v-else-if="!hinhAnh.id_file && hinhAnh.link"
                                data-type="image"
                                :data-gallery="`hoadon-${hoadon.thanhtoanDetail.id}`"
                                :href="hinhAnh.link"
                                @click="openGallery($event, `hoadon-${hoadon.thanhtoanDetail.id}`)"
                              >
                                <img :src="hinhAnh.link" />
                              </a>
                              <a
                                v-else
                                data-type="image"
                                :data-gallery="`hoadon-${hoadon.thanhtoanDetail.id}`"
                                :href="`${getImageURL}/${hoadon.thanhtoanDetail.id}/${hinhAnh.name}`"
                                @click="openGallery($event, `hoadon-${hoadon.thanhtoanDetail.id}`)"
                              >
                                <img class="media-preview" :src="`${getImageURL}/${hoadon.thanhtoanDetail.id}/${hinhAnh.name}`" />
                              </a>
                            </div>
                          </div>
                        </template>
                      </ion-row>
                    </ion-grid>
                  </div>
                </div>
              </template>
            </SheetModal>
          </ion-chip>
        </div>

        <ion-button
          v-if="getHopDong(phong).hoa_don.tong_tien_can_thanh_toan > 0 && getHopDong(phong).hoa_don.tong_tien_thanh_toan === 0"
          mode="ios"
          size="small"
          color="danger"
          @click.stop="handleViewThanhToan(0, getHopDong(phong).id)"
        >
          Thanh toán
        </ion-button>

        <!-- Thanh Toán Modal -->
        <SheetModal
          contentClass="main-content ion-padding-top"
          :initial-breakpoint="1"
          :breakpoints="[0, 1]"
          :isOpen="activeHoadonId === getHopDong(phong).id"
          @update:is-open="(val) => (activeHoadonId = val ? getHopDong(phong).id : null)"
        >
          <template #content>
            <Loading :is-open="hoadon.isLoading.hopdong" />
            <Loading :is-open="hoadon.isLoading.paying" />

            <div class="main-list">
              <div class="form-section">
                <!-- Thông tin sản phẩm -->
                <ion-row>
                  <ion-col size="4" class="text-green">Mã sản phẩm:</ion-col>
                  <ion-col class="font-bold"> {{ hoadon.hopdong.phong ? hoadon.hopdong.phong.loai : "" }} {{ hoadon.hopdong.phong ? hoadon.hopdong.phong.ten : "" }} </ion-col>
                </ion-row>
                <ion-row>
                  <ion-col size="4" class="text-green">Tiền cần thu:</ion-col>
                  <ion-col class="font-bold">{{ formatMoney(hoadon.hopdong.hoa_don?.tong_tien) }}</ion-col>
                </ion-row>

                <!-- Nhập số tiền -->
                <ion-item mode="ios" lines="none" class="amount-box">
                  <ion-label position="stacked" class="font-bold text-green font18">Nhập số tiền thu được:</ion-label>
                  <ion-input inputmode="numeric" :value="formattedSoTienThuDuoc" @ionInput="onAmountInput" />
                </ion-item>

                <!-- Ghi chú -->
                <ion-item mode="ios" lines="none" class="note-box">
                  <ion-label position="stacked" class="font-bold text-green font18">Ghi chú:</ion-label>
                  <ion-textarea v-model="note"></ion-textarea>
                </ion-item>

                <!-- Upload hình ảnh -->
                <div class="upload-box">
                  <ion-icon :icon="cameraOutline" size="large" />
                  <p>Thêm hình ảnh sao kê hoặc thu tiền</p>
                </div>
              </div>

              <ion-text color="danger" class="warning-box"> Lưu ý: nếu nhập sai không thể tự sửa. Phải liên hệ admin để cập nhật lại. </ion-text>

              <ion-checkbox label-placement="end" v-model="isChecked" @ion-change="validateCheckbox">Số tiền cần thu</ion-checkbox>
            </div>
          </template>

          <template #footer>
            <ion-button mode="ios" expand="block" class="btn-bg-success" @click="handleThanhToan(hoadon.hopdong.id)">
              <ion-icon slot="start" :icon="logoUsd" />
              Thanh toán
            </ion-button>
          </template>
        </SheetModal>

        <!-- Chi Tiết Hóa Đơn Modal -->
        <ViewHoaDon :isOpen="activeViewHoadonId === getHopDong(phong).hoa_don.id" @update:is-open="(val) => (activeViewHoadonId = val ? getHopDong(phong).hoa_don.id : null)" />
      </ion-item>
    </template>
  </div>
</template>

<script setup lang="ts">
import {
  IonLabel,
  IonItem,
  IonBadge,
  IonIcon,
  IonText,
  IonCard,
  IonCardContent,
  IonProgressBar,
  IonButton,
  IonTextarea,
  IonInput,
  IonCheckbox,
  IonChip,
  IonAvatar,
  IonGrid,
  IonRow,
  IonCol,
  CheckboxCustomEvent,
  InputCustomEvent,
} from "@ionic/vue";
import { cameraOutline, logoUsd } from "ionicons/icons";
import { computed, ref, watch } from "vue";
import { AD_IMAGES_URL, formatDate, formatMoney, FORYOU_IMAGES_URL } from "@/utils/helper";
import { useHoaDonStore } from "@/stores/hoadon";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";
import Loading from "@/components/Loading/Loading.vue";
import { useGlightbox } from "@/components/Lightbox/Lightbox";
import ViewHoaDon from "../chitiet/ViewHoaDon.vue";

const emit = defineEmits<{
  handleApply: [void];
  handleViewHoaDon: [id_hoa_don: number, id_hop_dong: number];
}>();

const onAmountInput = (ev: InputCustomEvent) => {
  const rawValue = ev.target.value as string;
  const digits = rawValue.replace(/\D/g, "");
  so_tien_thu_duoc.value = digits ? parseInt(digits, 10) : 0;
};

const validateCheckbox = (event: CheckboxCustomEvent<{ checked: boolean }>) => {
  if (event.detail.checked) so_tien_thu_duoc.value = amount.value;
  else so_tien_thu_duoc.value = 0;
};

const handleThanhToan = async (id_hop_dong: number) => {
  console.log(so_tien_thu_duoc.value);
  const result = await hoadon.saveThanhToanTM(id_hop_dong, so_tien_thu_duoc.value);

  if (result) {
    activeHoadonId.value = null;
    emit("handleApply");
  }
};

const handleViewDetailThanhToan = (id_hoa_don: number, id_hop_dong: number) => {
  openViewClipModal(id_hoa_don);
  hoadon.getChiTietThanhToan(id_hoa_don, id_hop_dong);
};

const handleViewThanhToan = (id_hoa_don: number, id_hop_dong: number) => {
  openViewClipModal(id_hop_dong);
  hoadon.getThanhToan(id_hoa_don, id_hop_dong);
};

const handleViewHoaDon = (id_hoa_don: number, id_hop_dong: number) => {
  openViewHoaDonModal(id_hoa_don);
  emit("handleViewHoaDon", id_hoa_don, id_hop_dong);
};

const { openGallery } = useGlightbox();
const openViewHoaDonModal = (id: number) => (activeViewHoadonId.value = id);
const openViewClipModal = (id: number) => (activeHoadonId.value = id);
const getHopDong = (phong: any) => phong.hop_dong_cho_thue;
const getImageURL = (hinhAnh: any) => {
  if (hinhAnh.page == "khach.nhatro3t") return "https://khach.nhatro3t.com/images/hoadon";
  if (hinhAnh.page == "khach.foryou") return "https://khach.foryou.vn/images/hoadon";
  return `${FORYOU_IMAGES_URL}/images/hoadon`;
};

const hoadon = useHoaDonStore();
const activeViewHoadonId = ref<number | null>(null);
const activeHoadonId = ref<number | null>(null);
const isChecked = ref(false);
const note = ref("");
const so_tien_thu_duoc = ref(0);
const amount = ref(computed(() => hoadon.hopdong.hoa_don?.tong_tien));

const tong = computed(() => ({
  da_thu: hoadon.allData.bang_thu?.thu_vao,
  can_thu: hoadon.allData.bang_thu?.can_thu,
  cdt: hoadon.allData.bang_thu?.chu_nha_thu,
  foryou: hoadon.allData.bang_thu?.cty_thu,
}));

const so_dot = computed(() => [
  { hoadon: hoadon.allData.bang_thu?.tong_hd.dot_1 ?? 0, tong: hoadon.allData.bang_thu?.tong.dot_1, da_thu: hoadon.allData.bang_thu?.da_thu.dot_1 },
  { hoadon: hoadon.allData.bang_thu?.tong_hd.dot_2 ?? 0, tong: hoadon.allData.bang_thu?.tong.dot_2, da_thu: hoadon.allData.bang_thu?.da_thu.dot_2 },
  { hoadon: hoadon.allData.bang_thu?.tong_hd.dot_3 ?? 0, tong: hoadon.allData.bang_thu?.tong.dot_3, da_thu: hoadon.allData.bang_thu?.da_thu.dot_3 },
]);

const progress = computed(() => tong.value.da_thu / (tong.value.da_thu + tong.value.can_thu));
const formattedSoTienThuDuoc = computed(() => (so_tien_thu_duoc.value ? formatMoney(so_tien_thu_duoc.value) : ""));

// theo dõi thay đổi số tiền
watch(so_tien_thu_duoc, (val) => {
  if (val !== amount.value) {
    isChecked.value = false; // bỏ check nếu khác số amount
  } else {
    isChecked.value = true; // tự check lại nếu trùng
  }
});

// theo dõi Chi Tiết Thanh Toán Modal
watch(activeHoadonId, (val) => {
  if (!val) {
    hoadon.thanhtoanDetail = {};
    hoadon.hopdong = {};
    isChecked.value = false;
    so_tien_thu_duoc.value = 0;
    note.value = "";
  }
});

// theo dõi Chi Tiết Hóa Đơn Modal
watch(activeViewHoadonId, (val) => {
  hoadon.hoadonDetail = {};
  hoadon.hopdong = {};
});
</script>
