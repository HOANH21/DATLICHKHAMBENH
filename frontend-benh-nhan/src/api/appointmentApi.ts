import axiosClient from './axiosClient';

export interface DatLichData {
    bac_si_id: number;
    chuyen_khoa_id: number;
    ngay_kham: string;
    gio_kham: string;
    ly_do_kham?: string;
    trieu_chung?: string;
}

export interface KhungGioSlot {
    gio_kham: string;
    so_da_dat: number;
    so_con_lai: number;
    kha_dung: boolean;
    muc_do_day: 'Trống' | 'Còn chỗ' | 'Sắp đầy' | 'Đầy';
}

export interface AvailableSlotsResponse {
    success: boolean;
    data: {
        bac_si_id: string;
        ngay_kham: string;
        max_benh_nhan_moi_khung_gio: number;
        khung_gio: KhungGioSlot[];
        tong_so_khung_gio: number;
        so_khung_gio_con_cho: number;
    };
}

const appointmentApi = {
    datLich: (data: DatLichData) => {
        return axiosClient.post('/dat-lich', data);
    },

    layLichSuDatLich: (params?: { trang_thai?: string; dat_cho_ai?: string; page?: number; limit?: number }) => {
        return axiosClient.get('/dat-lich/lich-su', { params });
    },

    chiTietDatLich: (id: number) => {
        return axiosClient.get(`/dat-lich/${id}`);
    },

    huyLich: (id: number, ly_do_huy: string) => {
        return axiosClient.put(`/dat-lich/${id}/huy`, { ly_do_huy });
    },

    // ===== API MỚI: Lấy khung giờ khả dụng của bác sĩ =====
    layKhungGioKhaDung: (bacSiId: number, ngayKham: string): Promise<AvailableSlotsResponse> => {
        return axiosClient.get(`/dat-lich/bac-si/${bacSiId}/available-slots`, {
            params: { ngay_kham: ngayKham }
        });
    }
};

export default appointmentApi;
