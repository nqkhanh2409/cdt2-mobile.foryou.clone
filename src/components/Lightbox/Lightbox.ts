import { ref } from "vue";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.css";

const lightboxes = ref<Record<string, any>>({});

export const useGlightbox = () => {
  const openGallery = (event: Event, key: string) => {
    event.preventDefault();

    if (!lightboxes.value[key]) {
      lightboxes.value[key] = GLightbox({
        selector: `a[data-gallery="${key}"]`,
        loop: true,
        touchNavigation: true,
      });
    }

    lightboxes.value[key].open();
  };

  return { openGallery };
};
