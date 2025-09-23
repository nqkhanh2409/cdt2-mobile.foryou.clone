<template>
  <link v-if="style" :href="style" rel="stylesheet" />

  <ion-modal :is-open="isOpen" :initial-breakpoint="initialBreakpoint" :breakpoints="breakpoints" :expand-to-scroll="false" @didDismiss="closeModal">
    <!-- Content -->
    <ion-content :class="[contentClass, 'sheet-modal-container ion-padding']">
      <slot name="content"></slot>
    </ion-content>

    <!-- Footer -->
    <ion-footer v-if="$slots.footer" class="ion-padding">
      <ion-toolbar>
        <slot name="footer"></slot>
      </ion-toolbar>
    </ion-footer>
  </ion-modal>
</template>

<script setup lang="ts">
import { IonModal, IonContent, IonFooter, IonToolbar } from "@ionic/vue";
import "./SheetModal.css";

defineProps({
  isOpen: { type: Boolean, required: true },
  initialBreakpoint: { type: Number, default: 0.5 },
  breakpoints: { type: Array as () => number[], default: () => [0, 0.25, 0.5, 0.75, 1] },
  contentClass: { type: [String, Array, Object] },
  style: { type: String, default: "" },
});

const emit = defineEmits(["update:isOpen"]);

const closeModal = () => emit("update:isOpen", false);
</script>
