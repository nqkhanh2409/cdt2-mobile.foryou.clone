<template>
  <ion-modal :is-open="isOpen" :initial-breakpoint="initialBreakpoint" :breakpoints="breakpoints" :expand-to-scroll="false" @didDismiss="closeModal">
    <ion-content class="ion-padding">
      <slot></slot>
    </ion-content>
  </ion-modal>
</template>

<script setup lang="ts">
import { IonModal, IonContent } from "@ionic/vue";
import "./SheetModal.css";

defineProps({
  isOpen: { type: Boolean, required: true },
  initialBreakpoint: { type: Number, default: 0.5 },
  breakpoints: { type: Array as () => number[], default: () => [0, 0.5, 0.75, 1] },
});

const emit = defineEmits(["update:isOpen"]);

const closeModal = () => emit("update:isOpen", false);
</script>
