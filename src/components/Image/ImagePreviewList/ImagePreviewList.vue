<template>
  <div class="image-preview-list">
    <input ref="fileInput" type="file" :accept="accept" multiple hidden @change="handleFileChange" />

    <div class="media-scroll" v-if="images.length">
      <div v-for="(src, index) in images" :key="index" class="media-wrapper">
        <!-- Video -->
        <a v-if="isVideo(src)" :href="src" :class="name" data-type="video" data-source="local">
          <video :src="src" class="media-preview" muted></video>
        </a>

        <!-- Ảnh -->
        <a v-else :href="src" :class="name" data-type="image">
          <img :src="src" class="media-preview" />
        </a>

        <!-- Nút xoá -->
        <ion-button size="small" color="danger" class="media-delete-button" @click="removeImage(index)">
          <ion-icon :icon="close" />
        </ion-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUpdated, onBeforeUnmount, nextTick } from "vue";
import { IonButton, IonIcon } from "@ionic/vue";
import { close } from "ionicons/icons";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.css";
import "./ImagePreviewList.css";

const props = defineProps({
  name: { type: String, default: "glightbox" },
  images: { type: Array as () => string[], default: () => [] },
  accept: { type: String, default: "image/*" },
});

const emit = defineEmits({
  add: (media: string) => typeof media === "string",
  remove: (index: number) => typeof index === "number",
  removeAllImages: () => true,
});

let lightbox: any = null;
const fileInput = ref<HTMLInputElement | null>(null);

const isVideo = (src: string) => /\.(mp4|webm|ogg)$/i.test(src);

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files) {
    Array.from(target.files).forEach((file) => {
      const url = URL.createObjectURL(file);
      emit("add", url);
    });
    target.value = ""; // reset input
  }
};

const removeImage = (index: number) => {
  const url = props.images[index];
  URL.revokeObjectURL(url); // cleanup object URL
  emit("remove", index);
};

const initLightbox = async () => {
  await nextTick();
  if (lightbox) lightbox.destroy();

  lightbox = GLightbox({
    selector: `.${props.name}`,
    // touchNavigation: true,
    // loop: true,
    // autoplayVideos: true,
    // zoomable: true,
    // openEffect: "zoom",
    // closeEffect: "zoom",
    // slideEffect: "slide",
  });
};

onMounted(() => initLightbox());

onUpdated(() => initLightbox());

onBeforeUnmount(() => {
  // cleanup tất cả object URL khi component destroy
  props.images.forEach((url) => URL.revokeObjectURL(url));
  if (lightbox) lightbox.destroy();
  emit("removeAllImages");
  console.log("cleaned up successfully.");
});

// expose cho cha gọi fileInput
defineExpose({ fileInput });
</script>
