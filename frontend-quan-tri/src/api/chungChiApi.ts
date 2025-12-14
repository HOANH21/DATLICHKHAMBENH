import axiosClient from './axiosClient';

export interface ChungChi {
    id: number;
    nguoi_dung_id: number;
    ten_chung_chi: string;
    loai_chung_chi: string;
    noi_cap: string;
    ngay_cap: string;
    ngay_het_han?: string;
    file_dinh_kem?: string;
    ghi_chu?: string;
    createdAt: string;
    updatedAt: string;
    nguoiDung?: any;
}

export interface ChungChiParams {
    nguoi_dung_id?: number;
    loai_chung_chi?: string;
    sap_het_han?: boolean;
    page?: number;
    limit?: number;
}

export interface TaoChungChiData {
    nguoi_dung_id: number;
    ten_chung_chi: string;
    loai_chung_chi: string;
    noi_cap: string;
    ngay_cap: string;
    ngay_het_han?: string;
    file_dinh_kem?: string;
    ghi_chu?: string;
}

const chungChiApi = {
    // Lấy danh sách
    layDanhSach: (params?: ChungChiParams) => {
        return axiosClient.get('/chung-chi', { params });
    },

    // Lấy chi tiết
    layChiTiet: (id: number) => {
        return axiosClient.get(`/chung-chi/${id}`);
    },

    // Thêm mới
    themMoi: (data: TaoChungChiData) => {
        return axiosClient.post('/chung-chi', data);
    },

    // Cập nhật
    capNhat: (id: number, data: Partial<TaoChungChiData>) => {
        return axiosClient.put(`/chung-chi/${id}`, data);
    },

    // Xóa
    xoa: (id: number) => {
        return axiosClient.delete(`/chung-chi/${id}`);
    },

    // Thống kê
    thongKe: () => {
        return axiosClient.get('/chung-chi/thong-ke');
    }
};

export default chungChiApi;
