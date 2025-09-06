<template>
  <BaseModal title="Đổi mật khẩu" contentClass="ion-padding" :isOpen="isOpen" @close="closeModal">
    <template #content>
      <ion-list>
        <ion-item>
          <ion-label position="stacked">Mật khẩu cũ</ion-label>
          <ion-input v-model="form.oldPassword" type="password" placeholder="Nhập mật khẩu cũ" required></ion-input>
        </ion-item>

        <ion-item>
          <ion-label position="stacked">Mật khẩu mới</ion-label>
          <ion-input v-model="form.newPassword" type="password" placeholder="Nhập mật khẩu mới" required></ion-input>
        </ion-item>

        <ion-item lines="none">
          <ion-label position="stacked">Nhập lại mật khẩu mới</ion-label>
          <ion-input v-model="form.confirmPassword" type="password" placeholder="Nhập lại mật khẩu mới" required></ion-input>
        </ion-item>
      </ion-list>

      <ion-text color="danger" v-if="errorMessage">
        <p class="mt-2">{{ errorMessage }}</p>
      </ion-text>

      <ion-button expand="block" class="mt-4" @click="handleSubmit"> Cập nhật </ion-button>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonCard, IonCardTitle, IonCardContent, IonCardHeader, IonLabel, IonList, IonItem, IonText, IonInput, IonButton } from "@ionic/vue";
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

const form = ref({
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
});

const errorMessage = ref("");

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
</script>
