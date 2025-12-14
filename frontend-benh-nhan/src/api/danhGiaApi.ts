import axiosClient from './axiosClient';

export interface DanhGia {
    id: number;
    benh_nhan_id: number;
    bac_si_id: number;
    dat_lich_id: number;
    diem: number;
    noi_dung: string;
    createdAt: string;
    updatedAt: string;
    bacSi?: any;
}

export interface CreateDanhGiaData {
    benh_nhan_id: number;
    bac_si_id: number;
    dat_lich_id: number;
    diem: number;
    noi_dung?: string;
}

const danhGiaApi = {
    // Lấy đánh giá theo bác sĩ (public)
    layDanhGiaTheoBacSi: (bac_si_id: number, params?: { page?: number; limit?: number }) => {
        return axiosClient.get(`/danh-gia/bac-si/${bac_si_id}`, { params });
    },

    // Tạo đánh giá mới
    taoMoi: (data: CreateDanhGiaData) => {
        return axiosClient.post('/danh-gia', data);
    },

    // Cập nhật đánh giá của tôi
    capNhat: (id: number, data: { diem?: number; noi_dung?: string }) => {
        return axiosClient.put(`/danh-gia/${id}`, data);
    }
};

export default danhGiaApi;
