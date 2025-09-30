<template>
  <a data-type="video" :data-gallery="galleryKey" :href="`https://www.youtube.com/watch?v=${videoId.replace('/edit', '')}`">
    <img :src="`https://img.youtube.com/vi/${videoId.replace('/edit', '')}/mqdefault.jpg`" />
  </a>
</template>

<script setup>
defineProps({
  galleryKey: {
    type: String,
    required: true,
  },
  videoId: {
    type: String,
    required: true,
  },
});
</script>
