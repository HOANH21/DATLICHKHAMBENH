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
    benhNhan?: any;
    bacSi?: any;
    datLich?: any;
}

export interface DanhGiaParams {
    keyword?: string;
    bac_si_id?: number;
    benh_nhan_id?: number;
    diem_min?: number;
    diem_max?: number;
    page?: number;
    limit?: number;
}

export interface CreateDanhGiaData {
    benh_nhan_id: number;
    bac_si_id: number;
    dat_lich_id: number;
    diem: number;
    noi_dung?: string;
}

const danhGiaApi = {
    // Lấy danh sách đánh giá
    layDanhSach: (params?: DanhGiaParams) => {
        return axiosClient.get('/danh-gia', { params });
    },

    // Lấy chi tiết đánh giá
    layChiTiet: (id: number) => {
        return axiosClient.get(`/danh-gia/${id}`);
    },

    // Tạo đánh giá mới
    taoMoi: (data: CreateDanhGiaData) => {
        return axiosClient.post('/danh-gia', data);
    },

    // Cập nhật đánh giá
    capNhat: (id: number, data: Partial<CreateDanhGiaData>) => {
        return axiosClient.put(`/danh-gia/${id}`, data);
    },

    // Xóa đánh giá
    xoa: (id: number) => {
        return axiosClient.delete(`/danh-gia/${id}`);
    },

    // Lấy đánh giá theo bác sĩ
    layDanhGiaTheoBacSi: (bac_si_id: number, params?: { page?: number; limit?: number }) => {
        return axiosClient.get(`/danh-gia/bac-si/${bac_si_id}`, { params });
    }
};

export default danhGiaApi;
