<template>
  <div class="segment-wrapper">
    <ion-segment :scrollable="true" mode="ios" class="segment" :value="modelValue" @ion-change="onChange">
      <ion-segment-button v-for="(option, index) in options" :key="index" :value="option.value">
        <ion-label>{{ option.label }}</ion-label>
      </ion-segment-button>
    </ion-segment>
  </div>
</template>

<script setup lang="ts">
import { IonSegment, IonSegmentButton, IonLabel } from "@ionic/vue";
import "./SegmentFab.css";

const props = defineProps<{
  modelValue: string;
  options: { value: string; label: string }[];
}>();

const emit = defineEmits<{
  (e: "update:modelValue", value: string): void;
  (e: "change", value: string): void;
}>();

const onChange = (event: any) => {
  const value = event.detail.value;
  emit("update:modelValue", value);
  emit("change", value);
};
</script>
