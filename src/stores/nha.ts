import { defineStore } from "pinia";
import { ref } from "vue";
import api from "@/utils/axios";

export const useNhaStore = defineStore("nha", () => {
  const nhaList = ref([]);

  const isLoading = ref({
    list: false,
  });

  const status = ref<{
    info: string | null;
    success: string | null;
    error: string | null;
  }>({ info: null, success: null, error: null });

  const resetAllStatus = () => (status.value = { info: null, success: null, error: null });

  const setLoading = (type: keyof typeof isLoading.value) => (isLoading.value[type] = !isLoading.value[type]);

  const getNhaList = async (phone: string, password: string) => {
    resetAllStatus();
    setLoading("list");

    try {
      const res = await api.post("/quanlynha", { phone, password });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return;
      }
    } catch (err) {
      console.error("Get All Nha failed:", err);
    } finally {
      setLoading("list");
    }
  };

  return { nhaList, isLoading, status, getNhaList };
});
