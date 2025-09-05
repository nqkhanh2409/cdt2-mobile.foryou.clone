<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="tab2" href="/tabs/tab1">
          <ion-icon :icon="construct" />
          <ion-label>Sự cố</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab3" href="/tabs/tab2">
          <ion-icon :icon="logoUsd" />
          <ion-label>Hóa đơn</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab1" href="/tabs/tab3">
          <ion-icon :icon="home" />
          <ion-label>Nhà</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab4" href="/tabs/tab4">
          <ion-icon :icon="cash" />
          <ion-label>Thu chi</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab5">
          <ion-icon :icon="search" />
          <ion-label>Tìm</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonTabs, IonRouterOutlet, IonTabBar, IonTabButton, IonIcon, IonLabel } from "@ionic/vue";
import { home, construct, logoUsd, cash, search } from "ionicons/icons";
import "./Layout.css";
</script>
