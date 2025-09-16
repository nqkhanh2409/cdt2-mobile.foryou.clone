import { defineStore } from "pinia";
import { ref } from "vue";
import { useAuthStore } from "./auth";
import { getMonth, getYear } from "@/utils/helper";
import api from "@/utils/axios";

const prefix = "doi-soat";

const auth = useAuthStore();

export const useThuChiStore = defineStore("thuchi", () => {
  const allData = ref<Record<string, any>>({});
  const allNha = ref<Record<string, any>[]>([]);
  const nha = ref<Record<string, any>>({});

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

  const getThuChi = async (tab: string, id_nha: string = "", thoi_gian: string = "") => {
    resetAllStatus();
    setLoading("list");

    try {
      const res = await api.post(`${prefix}/thu-chi`, {
        user_id: auth.user?.id,
        tab: tab,
        id_nha: id_nha,
        thang: getMonth(thoi_gian),
        nam: getYear(thoi_gian),
      });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return;
      }

      allData.value = res.data.data.allData;
      allNha.value = res.data.data.allNha;
      nha.value = res.data.data.nha;
    } catch (err) {
      console.error("Get All Thu Chi failed:", err);
    } finally {
      setLoading("list");
    }
  };

  return { allData, allNha, nha, isLoading, status, getThuChi };
});
