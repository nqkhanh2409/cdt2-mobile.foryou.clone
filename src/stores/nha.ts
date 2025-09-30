import { defineStore } from "pinia";
import { ref } from "vue";
import { useAuthStore } from "./auth";
import { FORYOU_IMAGES_URL } from "@/utils/helper";
import api from "@/utils/axios";

const prefix = "quan-ly-nha";

const auth = useAuthStore();

export const useNhaStore = defineStore("nha", () => {
  const nhaList = ref<Record<string, any>[]>([]);
  const statsList = ref<Record<string, any>>({});
  const selectedNha = ref<Record<string, any>>({});
  const nhaDetail = ref<Record<string, any>>({});
  const statsDetail = ref<Record<string, any>>({});
  const selectedPhong = ref<Record<string, any>>({});
  const phongDetail = ref<Record<string, any>>({});
  const hopdongDetail = ref("");
  const detailAllSanPham = ref<Record<string, any>[]>([]);

  const isLoading = ref({
    list: false,
    detailNha: false,
    detailPhong: false,
    detailHopDong: false,
    detailAllSanPham: false,
  });

  const status = ref<{
    info: string | null;
    success: string | null;
    error: string | null;
  }>({ info: null, success: null, error: null });

  const resetAllStatus = () => (status.value = { info: null, success: null, error: null });

  const setLoading = (type: keyof typeof isLoading.value) => (isLoading.value[type] = !isLoading.value[type]);

  const getListNha = async () => {
    resetAllStatus();
    setLoading("list");

    try {
      const res = await api.post(`${prefix}/getListNha`, {
        user_id: auth.user?.id,
        id_loai_user: auth.user?.id_loai_user,
        tab: "nha",
        id_nha: "",
      });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return;
      }

      const { countBaoTra, countChoThue, countGiuCho, countGiuong, countHetHD, countKhach, countMatBang, countNha, countPhong, countTrong, results } = res.data.data;

      statsList.value = { countBaoTra, countChoThue, countGiuCho, countGiuong, countHetHD, countKhach, countMatBang, countNha, countPhong, countTrong };
      nhaList.value = results.data;
    } catch (err) {
      console.error("Get All Nha failed:", err);
    } finally {
      setLoading("list");
    }
  };

  const getDetailNha = async (tab: string) => {
    resetAllStatus();
    setLoading("detailNha");

    try {
      const res = await api.post(`${prefix}/getDetailNha`, {
        tab: tab,
        id_nha: selectedNha.value.id,
        user_id: auth.user?.id,
      });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return;
      }

      const { countBaoTra, countChoThue, countGiuCho, countHetHD, countTrong, nha } = res.data;

      statsDetail.value = { countBaoTra, countChoThue, countGiuCho, countHetHD, countTrong };
      nhaDetail.value = nha;
    } catch (err) {
      console.error("Get Detail Nha failed:", err);
    } finally {
      setLoading("detailNha");
    }
  };

  const getDetailPhong = async (tab: string) => {
    resetAllStatus();
    setLoading("detailPhong");

    try {
      const res = await api.post(`${prefix}/getDetailPhong`, {
        tab: tab,
        id_phong: selectedPhong.value.id,
        user_id: auth.user?.id,
      });
      console.log(res.data);

      if (!res.data.status) {
        status.value.error = res.data.message;
        return;
      }

      let { allHDDaChuyen, allHDDaDi, allTaiSan, allThang, phong } = res.data;
      phong = { allHDDaChuyen, allHDDaDi, allTaiSan, allThang, ...phong };

      phongDetail.value = { ...phong };
    } catch (err) {
      console.error("Get Detail Phong failed:", err);
    } finally {
      setLoading("detailPhong");
    }
  };

  const getDetailHopDong = async (id_hop_dong: number) => {
    resetAllStatus();
    setLoading("detailHopDong");

    try {
      const res = await api.post(`${FORYOU_IMAGES_URL}/api/popupChiTietHopDong`, {
        user_id: auth.user?.id,
        id_hop_dong: id_hop_dong,
      });
      // console.log(res.data);

      const htmlString = res.data;

      // Chuyển chuỗi HTML thành DOM
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlString, "text/html");

      // Lấy nội dung trong class "modal-body"
      const modalBodyElement = doc.querySelector(".modal-body");
      const modalBodyContent = modalBodyElement ? modalBodyElement.innerHTML : "";

      hopdongDetail.value = modalBodyContent;
    } catch (err) {
      console.error("Get Detail Hop Dong failed:", err);
    } finally {
      setLoading("detailHopDong");
    }
  };

  const getDetailPopupSP = async (tab: string) => {
    resetAllStatus();
    setLoading("detailAllSanPham");

    try {
      const res = await api.post(`${prefix}/getDetailPopupSP_Mobile`, {
        id_user: auth.user?.id,
        tab: tab,
      });
      console.log(res.data);

      if (!res.data.status) {
        return;
      }

      detailAllSanPham.value = res.data.data;
    } catch (err) {
      console.error("Get Detail All San Pham failed:", err);
    } finally {
      setLoading("detailAllSanPham");
    }
  };

  return {
    nhaList,
    statsList,
    selectedNha,
    nhaDetail,
    statsDetail,
    selectedPhong,
    phongDetail,
    hopdongDetail,
    detailAllSanPham,
    isLoading,
    status,
    getListNha,
    getDetailNha,
    getDetailPhong,
    getDetailHopDong,
    getDetailPopupSP,
  };
});
