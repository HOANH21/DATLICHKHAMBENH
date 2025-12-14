import axiosClient from './axiosClient';

export interface DichVu {
    id: number;
    ten_dich_vu: string;
    chuyen_khoa_id?: number;
    mo_ta?: string;
    gia_dich_vu: number;
    thoi_gian_thuc_hien?: number;
    trang_thai: 'Hoạt động' | 'Tạm ngưng';
    ngay_tao: string;
    ngay_cap_nhat: string;
    chuyenKhoa?: {
        id: number;
        ten_chuyen_khoa: string;
        icon: string;
    };
}

const dichVuApi = {
    // Lấy danh sách dịch vụ
    layDanhSach: (params?: { chuyen_khoa_id?: number; keyword?: string; trang_thai?: string }) => {
        return axiosClient.get('/dich-vu', { params });
    },

    // Lấy chi tiết dịch vụ
    chiTiet: (id: number) => {
        return axiosClient.get(`/dich-vu/${id}`);
    },

    // Lấy dịch vụ theo chuyên khoa
    layTheoChuyenKhoa: (chuyenKhoaId: number) => {
        return axiosClient.get(`/dich-vu/chuyen-khoa/${chuyenKhoaId}`);
    }
};

export default dichVuApi;
