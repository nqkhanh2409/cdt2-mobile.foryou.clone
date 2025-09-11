<template>
  <BaseModal title="Đổi mật khẩu" contentClass="main-content" :isOpen="isOpen" @close="closeModal">
    <template #content>
      <ion-list class="main-list ion-padding">
        <ion-item mode="ios" lines="none" class="old-password">
          <ion-label position="stacked">Mật khẩu cũ</ion-label>
          <ion-input v-model="form.oldPassword" type="password" placeholder="Nhập mật khẩu cũ" required></ion-input>
        </ion-item>

        <ion-item mode="ios" lines="none" class="new-password">
          <ion-label position="stacked">Mật khẩu mới</ion-label>
          <ion-input v-model="form.newPassword" type="password" placeholder="Nhập mật khẩu mới" required></ion-input>
        </ion-item>

        <ion-item mode="ios" lines="none" class="confirm-new-password">
          <ion-label position="stacked">Nhập lại mật khẩu mới</ion-label>
          <ion-input v-model="form.confirmPassword" type="password" placeholder="Nhập lại mật khẩu mới" required></ion-input>
        </ion-item>

        <ion-text color="danger" v-if="errorMessage">
          <p>{{ errorMessage }}</p>
        </ion-text>

        <ion-button mode="ios" expand="block" class="ion-margin-top btn-bg-primary" @click="handleSubmit"> Cập nhật </ion-button>
      </ion-list>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonLabel, IonList, IonItem, IonText, IonInput, IonButton } from "@ionic/vue";
import { ref } from "vue";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import "./ChangepasswordPage.css";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const closeModal = () => emit("update:isOpen", false);

const handleSubmit = () => {
  errorMessage.value = "";

  if (!form.value.oldPassword || !form.value.newPassword || !form.value.confirmPassword) {
    errorMessage.value = "Vui lòng nhập đầy đủ thông tin";
    return;
  }

  if (form.value.newPassword !== form.value.confirmPassword) {
    errorMessage.value = "Mật khẩu mới không trùng khớp";
    return;
  }

  // Gọi API đổi mật khẩu
  console.log("Đổi mật khẩu thành công:", form.value);

  // Reset form
  form.value = { oldPassword: "", newPassword: "", confirmPassword: "" };
};

const form = ref({
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
});

const errorMessage = ref("");
</script>
