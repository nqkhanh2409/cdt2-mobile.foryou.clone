<template>
  <div v-for="(nha, index) in hoadon.nhaList" :key="index" :class="['section', index === hoadon.nhaList.length - 1 ? 'section-last' : '']">
    <div class="title text-grey">
      <h5>Hóa đơn nhà {{ nha.ten }}</h5>
    </div>

    <template v-for="(phong, key) in nha.all_phong">
      <ion-item
        v-if="getHopDong(phong) && getHopDong(phong).hoa_don"
        :detail="false"
        :lines="key === nha.all_phong.length - 1 ? 'none' : 'full'"
        @click="handleViewHoaDon(getHopDong(phong).hoa_don.id, getHopDong(phong).id)"
      >
        <ion-label>
          <strong>{{ nha.ten }} | {{ phong.ten }}</strong>
          <ion-note>
            Đợt {{ getHopDong(phong).thanh_toan == "1-3" ? "1" : getHopDong(phong).thanh_toan == "11-13" ? "2" : getHopDong(phong).thanh_toan == "21-23" ? "3" : "" }}
          </ion-note>
        </ion-label>

        <ion-text> {{ formatMoney(getHopDong(phong).hoa_don.tong_tien_can_thanh_toan) }} </ion-text>

        <!-- Chi Tiết Hóa Đơn Modal -->
        <SheetModal
          :initial-breakpoint="1"
          :breakpoints="[0, 1]"
          :isOpen="activeHoadonId === getHopDong(phong).hoa_don.id"
          @update:is-open="(val) => (activeHoadonId = val ? getHopDong(phong).hoa_don.id : null)"
        >
          <template #content>
            <Loading :is-open="hoadon.isLoading.hoadonDetail" />

            <div class="ion-text-center ion-padding-bottom text-blue">
              <h5>{{ formatFromDateToDate }}</h5>
              <ion-note class="font-bold text-grey"
                >Đợt thanh toán:
                <span class="text-blue">{{
                  hoadon.hopdong.thanh_toan == "1-3" ? "1 (từ ngày 1-3)" : hoadon.hopdong.thanh_toan == "11-13" ? "2 (từ ngày 11-13)" : "3 (từ ngày 21-23)"
                }}</span>
              </ion-note>
            </div>

            <ion-grid class="invoice-table">
              <!-- Header -->
              <ion-row class="table-header">
                <ion-col size="4">Nội dung</ion-col>
                <ion-col size="1" class="ion-text-center">SL</ion-col>
                <ion-col size="3" class="ion-text-right">x Đơn giá</ion-col>
                <ion-col size="4" class="ion-text-right">= Thành tiền</ion-col>
              </ion-row>

              <!-- Nội dung -->
              <ion-row v-for="(item, i) in tinhToan" :key="i" class="table-row" :class="item.class">
                <ion-col size="4" class="font14">
                  {{ item.name }}
                  <span v-if="item.name === 'Nước 1' || item.name === 'Nước 2'" class="font12 text-silver"> ({{ item.nuoc_cu }}-{{ item.nuoc_moi }}) </span>
                  <span v-if="item.name === 'Điện 1' || item.name === 'Điện 2'" class="font12 text-silver"> ({{ item.dien_cu }}-{{ item.dien_moi }}) </span>
                </ion-col>
                <ion-col size="1" class="font12 ion-text-center">{{ item.qty }}</ion-col>
                <ion-col size="3" class="ion-text-right">{{ formatMoney(item.price) }}</ion-col>
                <ion-col size="4" class="font-bold ion-text-right">
                  {{ formatMoney(item.amount) }}
                </ion-col>
              </ion-row>

              <ion-row class="bg-yellow">
                <ion-col size="4" class="font-bold">Tổng Tiền</ion-col>
                <ion-col size="1"></ion-col>
                <ion-col size="2"></ion-col>
                <ion-col size="5" class="font-bold ion-text-right">{{ formatMoney(tongTien) }} </ion-col>
              </ion-row>
            </ion-grid>
          </template>
        </SheetModal>
      </ion-item>
    </template>
  </div>
</template>

<script setup lang="ts">
import { IonLabel, IonNote, IonItem, IonText, IonGrid, IonRow, IonCol } from "@ionic/vue";
import { computed, ref, watch } from "vue";
import { formatDate, formatMoney } from "@/utils/helper";
import { useHoaDonStore } from "@/stores/hoadon";
import SheetModal from "@/components/Modal/SheetModal/SheetModal.vue";
import Loading from "@/components/Loading/Loading.vue";

const emit = defineEmits<{
  handleViewHoaDon: [id_hoa_don: number, id_hop_dong: number];
}>();

const getHopDong = (phong: any) => phong.hop_dong_cho_thue;
const openViewClipModal = (id: number) => (activeHoadonId.value = id);
const handleViewHoaDon = (id_hoa_don: number, id_hop_dong: number) => {
  openViewClipModal(id_hoa_don);
  emit("handleViewHoaDon", id_hoa_don, id_hop_dong);
};

const hoadon = useHoaDonStore();
const activeHoadonId = ref<number | null>(null);
let tongTien = 0;

const formatFromDateToDate = computed(() => {
  let tuNgay = "";
  let denNgay = "";

  if (!hoadon.hoadonDetail.thang) return `Chưa xác định - Chưa xác định`;

  tuNgay = hoadon.hoadonDetail.thang[0] ? hoadon.hoadonDetail.thang[0].tu_ngay : "";
  denNgay = hoadon.hoadonDetail.thang[hoadon.hoadonDetail.thang.length - 1] ? hoadon.hoadonDetail.thang[hoadon.hoadonDetail.thang.length - 1].den_ngay : "";

  return `${tuNgay ? formatDate(tuNgay) : "Chưa xác định"} - ${denNgay ? formatDate(denNgay) : "Chưa xác định"}`;
});

const tinhToan = computed(() => {
  let thue = {
    qty: 0,
    price: 0,
    amount: 0,
  };
  let dien = {
    qty: 0,
    price: 0,
    amount: 0,
  };
  let nuoc = {
    qty: 0,
    price: 0,
    amount: 0,
  };
  let net = {
    qty: 0,
    price: 0,
    amount: 0,
  };
  let xe = {
    qty: 0,
    price: 0,
    amount: 0,
  };
  let rac = {
    qty: 0,
    price: 0,
    amount: 0,
  };
  let khac = {
    qty: 0,
    price: 0,
    amount: 0,
  };
  let nuoc1 = {
    nuoc_cu: 0,
    nuoc_moi: 0,
    qty: 0,
    price: 0,
    amount: 0,
  };
  let nuoc2 = {
    nuoc_cu: 0,
    nuoc_moi: 0,
    qty: 0,
    price: 0,
    amount: 0,
  };
  let dien1 = {
    dien_cu: 0,
    dien_moi: 0,
    qty: 0,
    price: 0,
    amount: 0,
  };
  let dien2 = {
    dien_cu: 0,
    dien_moi: 0,
    qty: 0,
    price: 0,
    amount: 0,
  };
  let phat = {
    qty: 0,
    price: 0,
    amount: 0,
  };
  let khuyenmai = {
    qty: 0,
    price: 0,
    amount: 0,
  };
  let duno = {
    qty: 0,
    price: 0,
    amount: 0,
  };

  if (hoadon.hoadonDetail.thang) {
    // Thuê
    if (hoadon.hoadonDetail.thang.length > 1) {
      hoadon.hoadonDetail.thang.forEach((hoaDonThang: any) => {
        thue.qty = hoaDonThang.so_luong_thue;
        thue.price = hoaDonThang.gia_thue;
        thue.amount = hoaDonThang.thanh_tien_thue;

        if (hoaDonThang.thanh_tien_thue) {
          tongTien += hoaDonThang.thanh_tien_thue;
        }
      });
    } else if (hoadon.hoadonDetail.thang[0]) {
      tongTien += hoadon.hoadonDetail.thang[0].thanh_tien_thue;
      thue.qty = hoadon.hoadonDetail.thang[0].so_luong_thue;
      thue.price = hoadon.hoadonDetail.thang[0].gia_thue;
      thue.amount = hoadon.hoadonDetail.thang[0].thanh_tien_thue;
    }

    // Điện
    if (hoadon.hoadonDetail.thang.length > 1) {
      hoadon.hoadonDetail.thang.forEach((hoaDonThang: any) => {
        dien.qty = hoaDonThang.so_luong_dien;
        dien.price = hoaDonThang.gia_dien;
        dien.amount = hoaDonThang.thanh_tien_dien;

        if (hoaDonThang.thanh_tien_dien) {
          tongTien += hoaDonThang.thanh_tien_dien;
        }
      });
    } else if (hoadon.hoadonDetail.thang[0]) {
      tongTien += hoadon.hoadonDetail.thang[0].thanh_tien_dien;
      dien.qty = hoadon.hoadonDetail.thang[0].so_luong_dien;
      dien.price = hoadon.hoadonDetail.thang[0].gia_dien;
      dien.amount = hoadon.hoadonDetail.thang[0].thanh_tien_dien;
    }

    // Nước
    if (hoadon.hoadonDetail.thang.length > 1) {
      hoadon.hoadonDetail.thang.forEach((hoaDonThang: any) => {
        nuoc.qty = hoaDonThang.so_luong_nuoc;
        nuoc.price = hoaDonThang.gia_nuoc;
        nuoc.amount = hoaDonThang.thanh_tien_nuoc;

        if (hoaDonThang.thanh_tien_nuoc) {
          tongTien += hoaDonThang.thanh_tien_nuoc;
        }
      });
    } else if (hoadon.hoadonDetail.thang[0]) {
      tongTien += hoadon.hoadonDetail.thang[0].thanh_tien_nuoc;
      nuoc.qty = hoadon.hoadonDetail.thang[0].so_luong_nuoc;
      nuoc.price = hoadon.hoadonDetail.thang[0].gia_nuoc;
      nuoc.amount = hoadon.hoadonDetail.thang[0].thanh_tien_nuoc;
    }

    // Net
    if (hoadon.hoadonDetail.thang.length > 1) {
      hoadon.hoadonDetail.thang.forEach((hoaDonThang: any) => {
        net.qty = hoaDonThang.so_luong_net;
        net.price = hoaDonThang.gia_net;
        net.amount = hoaDonThang.thanh_tien_net;

        if (hoaDonThang.thanh_tien_net) {
          tongTien += hoaDonThang.thanh_tien_net;
        }
      });
    } else if (hoadon.hoadonDetail.thang[0]) {
      tongTien += hoadon.hoadonDetail.thang[0].thanh_tien_net;
      net.qty = hoadon.hoadonDetail.thang[0].so_luong_net;
      net.price = hoadon.hoadonDetail.thang[0].gia_net;
      net.amount = hoadon.hoadonDetail.thang[0].thanh_tien_net;
    }

    // Xe
    if (hoadon.hoadonDetail.thang.length > 1) {
      hoadon.hoadonDetail.thang.forEach((hoaDonThang: any) => {
        xe.qty = hoaDonThang.so_luong_xe;
        xe.price = hoaDonThang.gia_xe;
        xe.amount = hoaDonThang.thanh_tien_xe;

        if (hoaDonThang.thanh_tien_xe) {
          tongTien += hoaDonThang.thanh_tien_xe;
        }
      });
    } else if (hoadon.hoadonDetail.thang[0]) {
      tongTien += hoadon.hoadonDetail.thang[0].thanh_tien_xe;
      xe.qty = hoadon.hoadonDetail.thang[0].so_luong_xe;
      xe.price = hoadon.hoadonDetail.thang[0].gia_xe;
      xe.amount = hoadon.hoadonDetail.thang[0].thanh_tien_xe;
    }

    // Rác
    if (hoadon.hoadonDetail.thang.length > 1) {
      hoadon.hoadonDetail.thang.forEach((hoaDonThang: any) => {
        rac.qty = hoaDonThang.so_luong_rac;
        rac.price = hoaDonThang.gia_rac;
        rac.amount = hoaDonThang.thanh_tien_rac;

        if (hoaDonThang.thanh_tien_rac) {
          tongTien += hoaDonThang.thanh_tien_rac;
        }
      });
    } else if (hoadon.hoadonDetail.thang[0]) {
      tongTien += hoadon.hoadonDetail.thang[0].thanh_tien_rac;
      rac.qty = hoadon.hoadonDetail.thang[0].so_luong_rac;
      rac.price = hoadon.hoadonDetail.thang[0].gia_rac;
      rac.amount = hoadon.hoadonDetail.thang[0].thanh_tien_rac;
    }

    // Khác
    if (hoadon.hoadonDetail.thang.length > 1) {
      hoadon.hoadonDetail.thang.forEach((hoaDonThang: any) => {
        khac.qty = hoaDonThang.so_luong_khac;
        khac.price = hoaDonThang.gia_khac;
        khac.amount = hoaDonThang.thanh_tien_khac;

        if (hoaDonThang.thanh_tien_khac) {
          tongTien += hoaDonThang.thanh_tien_khac;
        }
      });
    } else if (hoadon.hoadonDetail.thang[0]) {
      tongTien += hoadon.hoadonDetail.thang[0].thanh_tien_khac;
      khac.qty = hoadon.hoadonDetail.thang[0].so_luong_khac;
      khac.price = hoadon.hoadonDetail.thang[0].gia_khac;
      khac.amount = hoadon.hoadonDetail.thang[0].thanh_tien_khac;
    }

    // Nước 1
    if (hoadon.hoadonDetail.dien_nuoc.length > 1) {
      hoadon.hoadonDetail.dien_nuoc.forEach((hoaDonDienNuoc: any) => {
        nuoc1.nuoc_cu = hoaDonDienNuoc.so_nuoc_cu;
        nuoc1.nuoc_moi = hoaDonDienNuoc.so_nuoc_moi;
        nuoc1.qty = hoaDonDienNuoc.so_luong_nuoc;
        nuoc1.price = hoaDonDienNuoc.gia_nuoc;
        nuoc1.amount = hoaDonDienNuoc.thanh_tien_nuoc;

        if (hoaDonDienNuoc.thanh_tien_nuoc) {
          tongTien += hoaDonDienNuoc.thanh_tien_nuoc;
        }
      });
    } else if (hoadon.hoadonDetail.dien_nuoc[0]) {
      tongTien += hoadon.hoadonDetail.dien_nuoc[0].thanh_tien_nuoc;
      nuoc1.nuoc_cu = hoadon.hoadonDetail.dien_nuoc[0].so_nuoc_cu;
      nuoc1.nuoc_moi = hoadon.hoadonDetail.dien_nuoc[0].so_nuoc_moi;
      nuoc1.qty = hoadon.hoadonDetail.dien_nuoc[0].so_luong_nuoc;
      nuoc1.price = hoadon.hoadonDetail.dien_nuoc[0].gia_nuoc;
      nuoc1.amount = hoadon.hoadonDetail.dien_nuoc[0].thanh_tien_nuoc;
    }

    // Nước 2
    if (hoadon.hoadonDetail.dien_nuoc.length > 1) {
      hoadon.hoadonDetail.dien_nuoc.forEach((hoaDonDienNuoc: any) => {
        nuoc2.nuoc_cu = hoaDonDienNuoc.so_nuoc_cu_1;
        nuoc2.nuoc_moi = hoaDonDienNuoc.so_nuoc_moi_1;
        nuoc2.qty = hoaDonDienNuoc.so_luong_nuoc_1;
        nuoc2.price = hoaDonDienNuoc.gia_nuoc_1;
        nuoc2.amount = hoaDonDienNuoc.thanh_tien_nuoc_1;

        if (hoaDonDienNuoc.thanh_tien_nuoc_1) {
          tongTien += hoaDonDienNuoc.thanh_tien_nuoc_1;
        }
      });
    } else if (hoadon.hoadonDetail.dien_nuoc[0]) {
      tongTien += hoadon.hoadonDetail.dien_nuoc[0].thanh_tien_nuoc_1;
      nuoc2.nuoc_cu = hoadon.hoadonDetail.dien_nuoc[0].so_nuoc_cu_1;
      nuoc2.nuoc_moi = hoadon.hoadonDetail.dien_nuoc[0].so_nuoc_moi_1;
      nuoc2.qty = hoadon.hoadonDetail.dien_nuoc[0].so_luong_nuoc_1;
      nuoc2.price = hoadon.hoadonDetail.dien_nuoc[0].gia_nuoc_1;
      nuoc2.amount = hoadon.hoadonDetail.dien_nuoc[0].thanh_tien_nuoc_1;
    }

    // Điện 1
    if (hoadon.hoadonDetail.dien_nuoc.length > 1) {
      hoadon.hoadonDetail.dien_nuoc.forEach((hoaDonDienNuoc: any) => {
        dien1.dien_cu = hoaDonDienNuoc.so_dien_cu;
        dien1.dien_moi = hoaDonDienNuoc.so_dien_moi;
        dien1.qty = hoaDonDienNuoc.so_luong_dien;
        dien1.price = hoaDonDienNuoc.gia_dien;
        dien1.amount = hoaDonDienNuoc.thanh_tien_dien;

        if (hoaDonDienNuoc.thanh_tien_dien) {
          tongTien += hoaDonDienNuoc.thanh_tien_dien;
        }
      });
    } else if (hoadon.hoadonDetail.dien_nuoc[0]) {
      tongTien += hoadon.hoadonDetail.dien_nuoc[0].thanh_tien_dien;
      dien1.dien_cu = hoadon.hoadonDetail.dien_nuoc[0].so_dien_cu;
      dien1.dien_moi = hoadon.hoadonDetail.dien_nuoc[0].so_dien_moi;
      dien1.qty = hoadon.hoadonDetail.dien_nuoc[0].so_luong_dien;
      dien1.price = hoadon.hoadonDetail.dien_nuoc[0].gia_dien;
      dien1.amount = hoadon.hoadonDetail.dien_nuoc[0].thanh_tien_dien;
    }

    // Điện 2
    if (hoadon.hoadonDetail.dien_nuoc.length > 1) {
      hoadon.hoadonDetail.dien_nuoc.forEach((hoaDonDienNuoc: any) => {
        dien2.dien_cu = hoaDonDienNuoc.so_dien_cu_1;
        dien2.dien_moi = hoaDonDienNuoc.so_dien_moi_1;
        dien2.qty = hoaDonDienNuoc.so_luong_dien_1;
        dien2.price = hoaDonDienNuoc.gia_dien_1;
        dien2.amount = hoaDonDienNuoc.thanh_tien_dien_1;

        if (hoaDonDienNuoc.thanh_tien_dien_1) {
          tongTien += hoaDonDienNuoc.thanh_tien_dien_1;
        }
      });
    } else if (hoadon.hoadonDetail.dien_nuoc[0]) {
      tongTien += hoadon.hoadonDetail.dien_nuoc[0].thanh_tien_dien_1;
      dien2.dien_cu = hoadon.hoadonDetail.dien_nuoc[0].so_dien_cu_1;
      dien2.dien_moi = hoadon.hoadonDetail.dien_nuoc[0].so_dien_moi_1;
      dien2.qty = hoadon.hoadonDetail.dien_nuoc[0].so_luong_dien_1;
      dien2.price = hoadon.hoadonDetail.dien_nuoc[0].gia_dien_1;
      dien2.amount = hoadon.hoadonDetail.dien_nuoc[0].thanh_tien_dien_1;
    }

    // Phạt
    phat.price = hoadon.hoadonDetail.du_no[0] ? hoadon.hoadonDetail.du_no[0].tong_tien_phat : 0;
    phat.amount = hoadon.hoadonDetail.du_no[0] ? hoadon.hoadonDetail.du_no[0].tong_tien_phat : 0;
    tongTien += hoadon.hoadonDetail.du_no[0] ? hoadon.hoadonDetail.du_no[0].tong_tien_phat : 0;

    // Khuyến mãi
    khuyenmai.price = hoadon.hoadonDetail.du_no[0] ? hoadon.hoadonDetail.du_no[0].tong_tien_km : 0;
    khuyenmai.amount = hoadon.hoadonDetail.du_no[0] ? hoadon.hoadonDetail.du_no[0].tong_tien_km : 0;
    tongTien += hoadon.hoadonDetail.du_no[0] ? hoadon.hoadonDetail.du_no[0].tong_tien_km : 0;

    // Dư nợ
    duno.price = hoadon.hoadonDetail.du_no_cu ? Number(hoadon.hoadonDetail.du_no_cu) : 0;
    duno.amount = hoadon.hoadonDetail.du_no_cu ? Number(hoadon.hoadonDetail.du_no_cu) : 0;
    tongTien += hoadon.hoadonDetail.du_no_cu ? Number(hoadon.hoadonDetail.du_no_cu) : 0;
  }

  return [
    { name: "Thuê", qty: thue.qty, price: thue.price, amount: thue.amount },
    { name: "Điện", qty: dien.qty, price: dien.price, amount: dien.amount },
    { name: "Nước", qty: nuoc.qty, price: nuoc.price, amount: nuoc.amount },
    { name: "Net", qty: net.qty, price: net.price, amount: net.amount },
    { name: "Xe", qty: xe.qty, price: xe.price, amount: xe.amount },
    { name: "Rác", qty: rac.qty, price: rac.price, amount: rac.amount },
    { name: "Khác", qty: khac.qty, price: khac.price, amount: khac.amount },
    { name: "Nước 1", nuoc_cu: nuoc1.nuoc_cu, nuoc_moi: nuoc1.nuoc_moi, qty: nuoc1.qty, price: nuoc1.price, amount: nuoc1.amount },
    { name: "Nước 2", nuoc_cu: nuoc2.nuoc_cu, nuoc_moi: nuoc2.nuoc_moi, qty: nuoc2.qty, price: nuoc2.price, amount: nuoc2.amount },
    { name: "Điện 1", dien_cu: dien1.dien_cu, dien_moi: dien1.dien_moi, qty: dien1.qty, price: dien1.price, amount: dien1.amount },
    { name: "Điện 2", dien_cu: dien2.dien_cu, dien_moi: dien2.dien_moi, qty: dien2.qty, price: dien2.price, amount: dien2.amount },
    { name: "Phạt", qty: phat.qty, price: phat.price, amount: phat.amount, class: "text-pink" },
    { name: "Khuyến mãi", qty: khuyenmai.qty, price: khuyenmai.price, amount: khuyenmai.amount, class: "text-red" },
    { name: "Dư nợ", qty: duno.qty, price: duno.price, amount: duno.amount, class: "text-blue" },
  ];
});

watch(activeHoadonId, (val) => {
  tongTien = 0;
  hoadon.hoadonDetail = {};
  hoadon.hopdong = {};
});
</script>
