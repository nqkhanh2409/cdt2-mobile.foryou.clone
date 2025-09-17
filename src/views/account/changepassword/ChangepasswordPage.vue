<template>
  <BaseModal title="Đổi mật khẩu" contentClass="main-content" :isOpen="isOpen" @close="closeModal">
    <template #content>
      <Loading :is-open="auth.isLoading" />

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

        <ion-text color="danger" v-if="auth.status.error">
          <p>{{ auth.status.error }}</p>
        </ion-text>

        <ion-text color="success" v-if="auth.status.success">
          <p>{{ auth.status.success }}</p>
        </ion-text>

        <ion-button mode="ios" expand="block" class="ion-margin-top btn-bg-primary" @click="handleSubmit"> Cập nhật </ion-button>
      </ion-list>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">
import { IonLabel, IonList, IonItem, IonText, IonInput, IonButton } from "@ionic/vue";
import { ref } from "vue";
import { useAuthStore } from "@/stores/auth";
import BaseModal from "@/components/Modal/BaseModal/BaseModal.vue";
import Loading from "@/components/Loading/Loading.vue";
import "./ChangepasswordPage.css";

const props = defineProps<{
  isOpen: boolean;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
}>();

const closeModal = () => emit("update:isOpen", false);

const handleSubmit = async () => {
  const result = await auth.reset_password(form.value.oldPassword, form.value.newPassword, form.value.confirmPassword);
  if (result) form.value = { oldPassword: "", newPassword: "", confirmPassword: "" };
};

const auth = useAuthStore();

const form = ref({
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
});
</script>
