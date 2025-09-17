import { defineStore } from "pinia";
import { ref } from "vue";
import { useAuthStore } from "./auth";
import { getMonth, getYear } from "@/utils/helper";
import api from "@/utils/axios";

const prefix = "hoa-don";

const auth = useAuthStore();

export const useHoaDonStore = defineStore("hoadon", () => {
  const allData = ref<Record<string, any>>({});
  const allNha = ref<Record<string, any>[]>([]);
  const nhaList = ref<Record<string, any>[]>([]);
  const thanhtoanDetail = ref<Record<string, any>>({});
  const hoadonDetail = ref<Record<string, any>>({});
  const hopdong = ref<Record<string, any>>({});

  const isLoading = ref({
    list: false,
    thanhtoanDetail: false,
    hopdong: false,
    paying: false,
    hoadonDetail: false,
  });

  const status = ref<{
    info: string | null;
    success: string | null;
    error: string | null;
  }>({ info: null, success: null, error: null });

  const resetAllStatus = () => (status.value = { info: null, success: null, error: null });

  const setLoading = (type: keyof typeof isLoading.value) => (isLoading.value[type] = !isLoading.value[type]);

  const getListHoaDon = async (tab: string, id_nha: string = "", trang_thai: string = "", thoi_gian: string = "") => {
    resetAllStatus();
    setLoading("list");

    try {
      const res = await api.post(`${prefix}/getListHoaDon`, {
        user_id: auth.user?.id,
        tab: tab,
        id_nha: id_nha,
        trang_thai: trang_thai,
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
      nhaList.value = res.data.data.nhaList;
    } catch (err) {
      console.error("Get All Hoa Don failed:", err);
    } finally {
      setLoading("list");
    }
  };

  const getChiTietThanhToan = async (id_hoa_don: number, id_hop_dong: number) => {
    resetAllStatus();
    setLoading("thanhtoanDetail");

    try {
      const res = await api.post(`${prefix}/popupChiTietThanhToan`, {
        id_hoa_don: id_hoa_don,
        id_hop_dong: id_hop_dong,
      });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return;
      }

      thanhtoanDetail.value = res.data.data.hoaDon;
    } catch (err) {
      console.error("Get Chi Tiet Thanh Toan failed:", err);
    } finally {
      setLoading("thanhtoanDetail");
    }
  };

  const getThanhToan = async (id_hoa_don: number, id_hop_dong: number) => {
    resetAllStatus();
    setLoading("hopdong");

    try {
      const res = await api.post(`${prefix}/popupThanhToan`, {
        user_id: auth.user?.id,
        group_user: auth.user?.group_user,
        id_hoa_don: id_hoa_don,
        id_hop_dong: id_hop_dong,
      });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return;
      }

      hopdong.value = res.data.data.hopDong;
    } catch (err) {
      console.error("Get Thanh Toan failed:", err);
    } finally {
      setLoading("hopdong");
    }
  };

  const getHoaDon = async (id_hoa_don: number, id_hop_dong: number, thoi_gian: string) => {
    resetAllStatus();
    setLoading("hoadonDetail");

    try {
      const res = await api.post(`${prefix}/popupChiTietHoaDon`, {
        id_hoa_don: id_hoa_don,
        id_hop_dong: id_hop_dong,
        thang: getMonth(thoi_gian),
        nam: getYear(thoi_gian),
      });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return;
      }

      hoadonDetail.value = res.data.data.hoaDon;
      hopdong.value = res.data.data.hopDong;
    } catch (err) {
      console.error("Get Hoa Don failed:", err);
    } finally {
      setLoading("hoadonDetail");
    }
  };

  const saveThanhToanTM = async (id_hop_dong: number, so_tien: number) => {
    resetAllStatus();
    setLoading("paying");

    try {
      const res = await api.post(`${prefix}/saveThanhToanTM`, {
        user_id: auth.user?.id,
        group_user: auth.user?.group_user,
        id_hop_dong: id_hop_dong,
        so_tien: so_tien,
      });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return false;
      }

      status.value.success = res.data.message;
      return true;
    } catch (err) {
      console.error("Handle Thanh Toan failed:", err);
    } finally {
      setLoading("paying");
    }
  };

  return { allData, allNha, nhaList, thanhtoanDetail, hoadonDetail, hopdong, isLoading, status, getListHoaDon, getChiTietThanhToan, getThanhToan, getHoaDon, saveThanhToanTM };
});
