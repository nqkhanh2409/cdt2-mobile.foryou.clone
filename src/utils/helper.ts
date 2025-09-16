export const AD_IMAGES_URL = import.meta.env.VITE_AD_IMAGES_URL;
export const FORYOU_IMAGES_URL = import.meta.env.VITE_FORYOU_IMAGES_URL;

// Định dạng ngày dd/MM/yyyy
export const formatDate = (iso?: string) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

// Định dạng ngày dd-MM-yyyy
export const formatDateDash = (iso?: string) => {
  if (!iso) return "";
  const date = new Date(iso);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

// Định dạng thời gian h:m
export const formatTime = (iso?: string) => {
  if (!iso) return "";
  const date = new Date(iso);

  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${hours}:${minutes}`;
};

// Trả về ngày (dd)
export const getDay = (iso?: string) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit" });
};

// Trả về tháng (MM)
export const getMonth = (iso?: string) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("vi-VN", { month: "2-digit" });
};

// Trả về năm (yyyy)
export const getYear = (iso?: string) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("vi-VN", { year: "numeric" });
};

export const diffDates = (startIso: string, endIso: string) => {
  const date1 = new Date(startIso);
  const date2 = new Date(endIso);

  // Nếu ngày bắt đầu trong quá khứ so với hiện tại
  if (date1.getTime() < Date.now()) {
    let years = date2.getFullYear() - date1.getFullYear();
    let months = date2.getMonth() - date1.getMonth();
    let days = date2.getDate() - date1.getDate();

    // Điều chỉnh nếu ngày bị âm
    if (days < 0) {
      months -= 1;
      // Lấy số ngày của tháng trước
      const prevMonth = new Date(date2.getFullYear(), date2.getMonth(), 0).getDate();
      days += prevMonth;
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    return {
      years,
      months,
      days,
    };
  }

  return null;
};

// Định dạng tiền VNĐ, bỏ phần thập phân
export const formatMoney = (num: number) => {
  if (isNaN(num)) return "0";
  return num.toLocaleString("vi-VN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
};
