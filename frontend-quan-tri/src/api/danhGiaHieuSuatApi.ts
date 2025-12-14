import axiosClient from './axiosClient';

interface DanhGiaHieuSuatData {
    nguoi_dung_id: number;
    ky_danh_gia: string;
    diem_chuyen_mon: number;
    diem_thai_do: number;
    diem_ky_luat: number;
    diem_dong_gop: number;
    nhan_xet?: string;
}

const danhGiaHieuSuatApi = {
    // Lấy danh sách đánh giá
    layDanhSach: (params?: {
        page?: number;
        limit?: number;
        search?: string;
        ky_danh_gia?: string;
        xep_loai?: string;
    }) => {
        return axiosClient.get('/danh-gia-hieu-suat', { params });
    },

    // Lấy chi tiết đánh giá
    layChiTiet: (id: number) => {
        return axiosClient.get(`/danh-gia-hieu-suat/${id}`);
    },

    // Thêm đánh giá mới
    themMoi: (data: DanhGiaHieuSuatData) => {
        return axiosClient.post('/danh-gia-hieu-suat', data);
    },

    // Cập nhật đánh giá
    capNhat: (id: number, data: Partial<DanhGiaHieuSuatData>) => {
        return axiosClient.put(`/danh-gia-hieu-suat/${id}`, data);
    },

    // Xóa đánh giá
    xoa: (id: number) => {
        return axiosClient.delete(`/danh-gia-hieu-suat/${id}`);
    },

    // Thống kê đánh giá
    thongKe: (params?: { ky_danh_gia?: string }) => {
        return axiosClient.get('/danh-gia-hieu-suat/thong-ke', { params });
    }
};

export default danhGiaHieuSuatApi;
