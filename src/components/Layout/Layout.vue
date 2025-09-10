<template>
  <ion-page>
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom" class="app-footer">
        <ion-tab-button tab="tab2" class="menu-list" href="/tabs/tab1">
          <ion-icon :icon="constructOutline" />
          <ion-label>Sự cố</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab3" class="menu-list" href="/tabs/tab2">
          <ion-icon :icon="documentTextOutline" />
          <ion-label>Hóa đơn</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab1" class="menu-list" href="/tabs/tab3">
          <ion-icon :icon="homeOutline" />
          <ion-label>Nhà</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab4" class="menu-list" href="/tabs/tab4">
          <ion-icon :icon="barbellOutline" />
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
import { constructOutline, documentTextOutline, homeOutline, barbellOutline, search } from "ionicons/icons";
import "./Layout.css";
</script>
