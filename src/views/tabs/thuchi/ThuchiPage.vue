<template>
  <ion-page>
    <app-header title="Lương">
      <SegmentFab
        v-model="segmentValue"
        :options="[
          { value: 'Bảng lương', label: 'Bảng lương' },
          { value: 'Chấm công', label: 'Chấm công' },
        ]"
        @change="onSegmentChanged"
      />
    </app-header>

    <ion-content fullscreen fixed-slot-placement="before" class="main-content form-container"> </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonPage } from "@ionic/vue";
import { ref } from "vue";

import SegmentFab from "@/components/SegmentFab/SegmentFab.vue";
import AppHeader from "@/components/Layout/AppHeader.vue";
import "./ThuchiPage.css";

const segmentValue = ref("Bảng lương");

const onSegmentChanged = (value: string) => {
  console.log("Segment changed:", value);
};
</script>
