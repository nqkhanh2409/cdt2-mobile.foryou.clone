<template>
  <ion-modal :is-open="isOpen" @didDismiss="closeModal">
    <ion-header translucent>
      <ion-toolbar class="header-page">
        <ion-title class="text-white">{{ title }}</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="closeModal">
            <ion-icon :icon="close" class="text-white" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content fullscreen class="filter-modal-container">
      <div class="filter-form">
        <!-- Chỗ để cha truyền bộ lọc vào -->
        <slot name="filters" :tempFilter="tempFilter"></slot>
      </div>
    </ion-content>

    <ion-footer>
      <ion-toolbar class="ion-padding-bottom">
        <ion-button mode="ios" expand="block" class="btn-bg-primary" @click="apply">Áp dụng</ion-button>
        <ion-button mode="ios" expand="block" class="btn-bg-gray" @click="reset"> Khôi phục </ion-button>
      </ion-toolbar>
    </ion-footer>
  </ion-modal>
</template>

<script setup lang="ts">
import { IonModal, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonFooter, IonIcon } from "@ionic/vue";
import { close } from "ionicons/icons";
import { ref, watch } from "vue";
import "./FilterModal.css";

const props = defineProps<{
  isOpen: boolean;
  title?: string;
  defaultFilter: Record<string, any>;
  modelValue: Record<string, any>;
}>();

const emit = defineEmits<{
  (e: "update:isOpen", value: boolean): void;
  (e: "update:modelValue", value: Record<string, any>): void;
  (e: "handleApply"): void;
}>();

const tempFilter = ref({ ...props.modelValue });

const closeModal = () => emit("update:isOpen", false);
const reset = () => (tempFilter.value = { ...props.defaultFilter });
const apply = () => {
  emit("update:modelValue", { ...tempFilter.value });
  emit("handleApply");
  closeModal();
};

watch(
  () => props.isOpen,
  (isOpen) => {
    if (isOpen) {
      tempFilter.value = { ...props.modelValue };
    }
  }
);
</script>
