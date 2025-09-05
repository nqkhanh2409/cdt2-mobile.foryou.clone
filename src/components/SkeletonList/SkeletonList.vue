<template>
  <ion-list class="skeleton-list">
    <ion-item v-for="n in items" :key="n" lines="full">
      <ion-thumbnail slot="start">
        <ion-skeleton-text :animated="true"></ion-skeleton-text>
      </ion-thumbnail>

      <ion-label>
        <ion-skeleton-text :animated="true" style="width: 50%"></ion-skeleton-text>
        <ion-skeleton-text :animated="true" style="width: 40%"></ion-skeleton-text>
        <ion-skeleton-text :animated="true" style="width: 20%"></ion-skeleton-text>
      </ion-label>
    </ion-item>
  </ion-list>
</template>

<script setup lang="ts">
import { IonList, IonItem, IonThumbnail, IonLabel, IonSkeletonText } from "@ionic/vue";
import "./SkeletonList.css";

const props = defineProps<{
  items?: number;
}>();

const items = props.items ?? 10;
</script>
