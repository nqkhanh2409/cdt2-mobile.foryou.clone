<template>
  <ion-fab horizontal="end" vertical="bottom" slot="fixed">
    <transition name="fab-fade">
      <ion-fab-button v-if="visible" :color="color" class="ion-margin-bottom" @click="$emit('click')">
        <ion-icon :icon="icon" />
      </ion-fab-button>
    </transition>
  </ion-fab>
</template>

<script setup lang="ts">
import { IonFab, IonFabButton, IonIcon } from "@ionic/vue";
import { ref, onMounted, onBeforeUnmount, watch } from "vue";
import "./FilterFab.css";

const props = defineProps<{
  icon: string; // icon ionicons
  color?: string; // màu nút
  scrollTarget?: HTMLElement | null; // ref ion-content truyền từ cha
}>();

const emit = defineEmits<{
  (e: "click"): void;
}>();

const visible = ref(true);
let lastScrollTop = 0;

const handleScroll = (ev: any) => {
  const scrollTop = ev.detail.scrollTop;

  if (scrollTop > lastScrollTop + 5) {
    visible.value = false;
  } else if (scrollTop < lastScrollTop - 5) {
    visible.value = true;
  }
  lastScrollTop = scrollTop;
};

const attachListener = (el: any) => {
  const domEl = el?.$el || el;
  domEl?.addEventListener("ionScroll", handleScroll as any);
};

const detachListener = (el: any) => {
  const domEl = el?.$el || el;
  domEl?.removeEventListener("ionScroll", handleScroll as any);
};

onMounted(() => {
  attachListener(props.scrollTarget || null);
});

onBeforeUnmount(() => {
  detachListener(props.scrollTarget || null);
});

// Nếu scrollTarget thay đổi (khi chuyển trang)
watch(
  () => props.scrollTarget,
  (newVal, oldVal) => {
    detachListener(oldVal || null);
    attachListener(newVal || null);
  }
);
</script>
