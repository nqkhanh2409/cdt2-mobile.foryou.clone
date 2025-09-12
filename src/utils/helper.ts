export const BASE_URL = import.meta.env.VITE_IMAGES_URL;

// Định dạng ngày dd/MM/yyyy
export const formatDate = (iso?: string) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

// Định dạng tiền tệ theo VNĐ
export const formatMoney = (num: number) => num.toLocaleString("vi-VN");
