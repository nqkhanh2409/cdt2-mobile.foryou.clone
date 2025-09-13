<template>
  <div style="display: none">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onBeforeUnmount, nextTick, defineExpose } from "vue";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.css";

const props = defineProps<{
  items: { href: string; type?: "image" | "video"; title?: string }[];
  options?: any;
}>();

let lightbox: any = null;

const init = async () => {
  await nextTick();
  if (lightbox) {
    lightbox.destroy();
    lightbox = null;
  }
  lightbox = GLightbox({
    elements: props.items,
    loop: true,
    touchNavigation: true,
    autoplayVideos: true,
    ...props.options,
  });
};

// Hàm mở lightbox từ cha
const open = (index = 0) => {
  if (!lightbox) init();
  lightbox.openAt(index);
};

// Expose cho cha gọi
defineExpose({ open, init });

onMounted(() => {
  init();
});

onBeforeUnmount(() => {
  if (lightbox) {
    lightbox.destroy();
    lightbox = null;
  }
});
</script>
