import axiosClient from './axiosClient';

const thanhToanApi = {
    layDanhSach: (params?: { trang_thai?: string; page?: number; limit?: number }) => {
        return axiosClient.get('/thanhtoan', { params });
    },

    layDanhSachHoaDon: (params?: { trang_thai?: string; page?: number; limit?: number }) => {
        return axiosClient.get('/thanhtoan', { params });
    },

    chiTietHoaDon: (id: number) => {
        return axiosClient.get(`/thanhtoan/${id}`);
    },

    thanhToan: (id: number, phuong_thuc: string) => {
        return axiosClient.post(`/thanhtoan/${id}/thanhtoan`, { phuong_thuc_thanh_toan: phuong_thuc });
    },

    taoThanhToanOnline: (id: number) => {
        return axiosClient.post('/thanhtoan/tao-online', { thanh_toan_id: id });
    },

    taoThanhToanOnlineHoaDon: (thanh_toan_id: number) => {
        return axiosClient.post('/thanhtoan/tao-online-hoa-don', { thanh_toan_id });
    },

    kiemTraTrangThai: (ma_thanh_toan: string) => {
        return axiosClient.get(`/thanhtoan/kiem-tra/${ma_thanh_toan}`);
    },

    taiHoaDon: (id: number) => {
        return axiosClient.get(`/thanhtoan/${id}/tai-hoa-don`, {
            responseType: 'blob'
        });
    }
};

export default thanhToanApi;
