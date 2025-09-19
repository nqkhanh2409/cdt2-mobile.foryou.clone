<template>
  <ion-fab horizontal="end" vertical="bottom" slot="fixed">
    <transition name="fab-fade">
      <ion-fab-button v-if="visible" :color="color" class="ion-margin-bottom" @click="emit('click')">
        <ion-icon :icon="hasFilter ? funnel : funnelOutline" />
      </ion-fab-button>
    </transition>
  </ion-fab>
</template>

<script setup lang="ts">
import { IonFab, IonFabButton, IonIcon } from "@ionic/vue";
import { ref, onMounted, onBeforeUnmount, watch, computed } from "vue";
import { funnel, funnelOutline } from "ionicons/icons";
import "./FilterFab.css";

const props = defineProps({
  currentFilter: { type: Object, default: {} },
  defaultFilter: { type: Object, default: {} },
  color: { type: String, default: "secondary" },
  scrollTarget: { type: Object as () => HTMLElement | null, default: null }, // ref ion-content truyền từ cha
});

const emit = defineEmits<{
  (e: "click"): void;
}>();

let lastScrollTop = 0;
const visible = ref(true);
const hasFilter = computed(() => Object.keys(props.defaultFilter).some((key) => props.currentFilter[key] !== props.defaultFilter[key]));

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
  attachListener(props.scrollTarget);
});

onBeforeUnmount(() => {
  detachListener(props.scrollTarget);
});

// Nếu scrollTarget thay đổi (khi chuyển trang)
watch(
  () => props.scrollTarget,
  (newVal, oldVal) => {
    detachListener(oldVal);
    attachListener(newVal);
  }
);
</script>
