<template>
  <ion-loading mode="ios" :is-open="isOpen" :message="message" :spinner="spinner" :css-class="cssClass" @didDismiss="$emit('update:isOpen', false)" />
</template>

<script setup lang="ts">
import { IonLoading } from "@ionic/vue";
import "./Loading.css";

const props = defineProps({
  isOpen: { type: Boolean, default: false },
  message: { type: String, default: "Đang tải..." },
  spinner: { type: String, default: "lines-small" },
  cssClass: { type: String, default: "loading-fullscreen" },
});

defineEmits(["update:isOpen"]);
</script>
