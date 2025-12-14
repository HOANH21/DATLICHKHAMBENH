import axiosClient from './axiosClient';

export interface PhongKham {
    id: number;
    ten_phong: string;
    vi_tri: string;
    mo_ta?: string;
    trang_thai: 'hoat_dong' | 'bao_tri' | 'ngung_hoat_dong';
    createdAt: string;
    updatedAt: string;
}

export interface PhongKhamParams {
    keyword?: string;
    trang_thai?: string;
    page?: number;
    limit?: number;
}

export interface CreatePhongKhamData {
    ten_phong: string;
    vi_tri: string;
    mo_ta?: string;
    trang_thai?: 'hoat_dong' | 'bao_tri' | 'ngung_hoat_dong';
}

const phongKhamApi = {
    // Lấy danh sách phòng khám
    layDanhSach: (params?: PhongKhamParams) => {
        return axiosClient.get('/phong-kham', { params });
    },

    // Lấy tất cả phòng khám (không phân trang)
    layTatCa: () => {
        return axiosClient.get('/phong-kham/tat-ca');
    },

    // Lấy chi tiết phòng khám
    layChiTiet: (id: number) => {
        return axiosClient.get(`/phong-kham/${id}`);
    },

    // Tạo phòng khám mới
    taoMoi: (data: CreatePhongKhamData) => {
        return axiosClient.post('/phong-kham', data);
    },

    // Cập nhật phòng khám
    capNhat: (id: number, data: Partial<CreatePhongKhamData>) => {
        return axiosClient.put(`/phong-kham/${id}`, data);
    },

    // Thay đổi trạng thái phòng khám
    thayDoiTrangThai: (id: number, trang_thai: string) => {
        return axiosClient.put(`/phong-kham/${id}/trang-thai`, { trang_thai });
    },

    // Xóa phòng khám
    xoa: (id: number) => {
        return axiosClient.delete(`/phong-kham/${id}`);
    }
};

export default phongKhamApi;
