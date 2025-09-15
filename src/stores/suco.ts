import { defineStore } from "pinia";
import { ref } from "vue";
import { useAuthStore } from "./auth";
import { formatDateDash } from "@/utils/helper";
import api from "@/utils/axios";

const prefix = "cong-viec-3";

const auth = useAuthStore();

export const useSuCoStore = defineStore("suco", () => {
  const allCongViec = ref<Record<string, any>[]>([]);
  const allNha = ref<Record<string, any>[]>([]);
  const allNhomCV = ref<Record<string, any>[]>([]);
  const allUserSelect = ref<Record<string, any>[]>([]);
  const allUsers = ref<Record<string, any>[]>([]);
  const countCVMoi = ref<number>(0);
  const countCVDangLam = ref<number>(0);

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

  const getListCongViec = async (tab: string, id_nha: string = "", tu_ngay: string = "", den_ngay: string = "") => {
    resetAllStatus();
    setLoading("list");

    try {
      const res = await api.post(`${prefix}/getListCongViec`, {
        user_id: auth.user?.id,
        id_loai_user: auth.user?.id_loai_user,
        tab: tab,
        id_nha: id_nha,
        nhomCV: "tat_ca",
        nhomNV: "",
        user: "tat_ca",
        orderBy: tab == "lich_su" ? "thoi_gian_tao" : "thoi_gian_thuc_hien",
        tu_ngay: formatDateDash(tu_ngay),
        den_ngay: formatDateDash(den_ngay),
      });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return;
      }

      allCongViec.value = res.data.data.allCongViec;
      allNha.value = res.data.data.allNha;
      allNhomCV.value = res.data.data.allNhomCV;
      allUserSelect.value = res.data.data.allUserSelect;
      allUsers.value = res.data.data.allUsers;
      countCVMoi.value = res.data.data.countCVMoi;
      countCVDangLam.value = res.data.data.countCVDangLam;
    } catch (err) {
      console.error("Get All Cong Viec failed:", err);
    } finally {
      setLoading("list");
    }
  };

  return { allCongViec, allNha, allNhomCV, allUserSelect, allUsers, countCVMoi, countCVDangLam, isLoading, status, getListCongViec };
});
