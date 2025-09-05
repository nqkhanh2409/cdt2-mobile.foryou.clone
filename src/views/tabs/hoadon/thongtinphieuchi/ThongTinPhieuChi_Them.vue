<template>
  <BaseModal title="Thêm phiếu chi" contentClass="main-content form-container" :isOpen="isOpen" @close="closeModal">
    <template #content>
      <div class="section-1">
        <div class="image-container">
          <ion-button mode="ios" color="secondary" class="choose-image" @click="imageList?.fileInput?.click()">
            <ion-icon :icon="camera" size="large" />
          </ion-button>

          <ImagePreviewList ref="imageList" accept="image/*" :images="images" @add="addImage" @remove="removeImage" @removeAllImages="removeAllImages" />
        </div>
      </div>

      <div class="section-2">
        <ion-item>
          <ion-label position="stacked">* Chọn nhóm chi:</ion-label>
          <ion-select placeholder="Chọn nhóm chi">
            <ion-select-option value="tienrac">Tiền Rác</ion-select-option>
            <ion-select-option value="khac">Khác</ion-select-option>
          </ion-select>
        </ion-item>

        <ion-item lines="none">
          <ion-label position="stacked">* Chọn nhà:</ion-label>
          <ion-select placeholder="Chọn nhà">
            <ion-select-option value="nha1">Nhà 1</ion-select-option>
          </ion-select>
        </ion-item>
      </div>

      <div class="section-3">
        <ion-item>
          <ion-label position="stacked">* Nội dung chi:</ion-label>
          <ion-input placeholder="Nhập nội dung chi"></ion-input>
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Ghi chú:</ion-label>
          <ion-textarea placeholder="Nhập nội dung ghi chú"></ion-textarea>
        </ion-item>

        <ion-item lines="none" color="warning">
          <ion-label position="stacked">* Số tiền chi:</ion-label>
          <ion-input type="number" value="0"></ion-input>
        </ion-item>
      </div>

      <div class="section-4">
        <ion-item>
          <ion-label position="stacked">Thông tin người nhận:</ion-label>
          <ion-select v-model="thongTinNguoiNhan" placeholder="Chọn người nhận">
            <ion-select-option value="nhanvien">NV + CTV</ion-select-option>
            <ion-select-option value="thau">Thầu phụ</ion-select-option>
            <ion-select-option value="khac">Khác</ion-select-option>
          </ion-select>
        </ion-item>

        <ion-item lines="none">
          <ion-input v-if="thongTinNguoiNhan === 'nhanvien'" placeholder="Khánh NQ" :readonly="true"></ion-input>
          <ion-select v-if="thongTinNguoiNhan === 'thau'" placeholder="Chọn thầu phụ">
            <ion-select-option value="shopee">Shopee</ion-select-option>
            <ion-select-option value="lazada">Lazada</ion-select-option>
          </ion-select>
          <ion-text v-if="thongTinNguoiNhan === 'khac'"> Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea qui quibusdam expedita harum alias ducimus quos. </ion-text>
        </ion-item>
      </div>
    </template>

    <template #footer>
      <ion-button mode="ios" expand="block" @click="handleThemPhieuChi">Lưu</ion-button>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonLabel, IonItem, IonIcon, IonSelect, IonSelectOption, IonInput, IonTextarea, IonButton, IonText } from "@ionic/vue";
import { camera } from "ionicons/icons";
import { ref } from "vue";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import ImagePreviewList from "@/components/Image/ImagePreviewList/ImagePreviewList.vue";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const thongTinNguoiNhan = ref("nhanvien");
const images = ref<string[]>([]);
const imageList = ref<InstanceType<typeof ImagePreviewList> | null>(null);

const closeModal = () => emit("update:isOpen", false);
const addImage = (img: string) => images.value.push(img);
const removeImage = (index: number) => images.value.splice(index, 1);
const removeAllImages = () => (images.value = []);
const handleThemPhieuChi = () => {};
</script>
