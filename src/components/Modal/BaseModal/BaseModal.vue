<template>
  <ion-modal :is-open="isOpen" @didDismiss="closeModal">
    <!-- Header -->
    <ion-header class="app-header">
      <ion-toolbar class="main-toolbar header-page">
        <ion-title class="text-white">{{ title }}</ion-title>
        <ion-buttons slot="end">
          <ion-button @click="closeModal">
            <ion-icon :icon="close" class="text-white" />
          </ion-button>
        </ion-buttons>
      </ion-toolbar>

      <ion-toolbar mode="md" class="sub-toolbar" v-if="$slots.subToolbar">
        <slot name="subToolbar"></slot>
      </ion-toolbar>
    </ion-header>

    <!-- Content -->
    <ion-content fullscreen :scroll-y="scrollY" :class="[contentClass]">
      <slot name="content"></slot>
    </ion-content>

    <!-- Footer -->
    <ion-footer v-if="$slots.footer">
      <ion-toolbar>
        <slot name="footer"></slot>
      </ion-toolbar>
    </ion-footer>
  </ion-modal>
</template>

<script setup lang="ts">
import { IonModal, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonFooter, IonIcon } from "@ionic/vue";
import { close } from "ionicons/icons";
import "./BaseModal.css";

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  title: { type: String, default: "Tiêu đề" },
  contentClass: { type: [String, Array, Object] },
  scrollY: { type: Boolean, default: true },
});

const emit = defineEmits(["close"]);
const closeModal = () => emit("close");
</script>
