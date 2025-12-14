import axiosClient from './axiosClient';

export interface ThongBao {
    id: number;
    nguoi_dung_id: number;
    tieu_de: string;
    noi_dung: string;
    loai: 'thong_tin' | 'canh_bao' | 'quan_trong' | 'hen_kham' | 'thanh_toan';
    trang_thai: 'chua_doc' | 'da_doc';
    createdAt: string;
    updatedAt: string;
}

const thongBaoApi = {
    // Lấy thông báo của tôi
    layThongBaoCuaToi: (params?: { page?: number; limit?: number; trang_thai?: string }) => {
        return axiosClient.get('/thong-bao/cua-toi', { params });
    },

    // Lấy chi tiết thông báo
    layChiTiet: (id: number) => {
        return axiosClient.get(`/thong-bao/${id}`);
    },

    // Đánh dấu đã đọc
    danhDauDaDoc: (id: number) => {
        return axiosClient.put(`/thong-bao/${id}/da-doc`);
    },

    // Đánh dấu tất cả đã đọc
    danhDauTatCaDaDoc: () => {
        return axiosClient.put('/thong-bao/tat-ca/da-doc');
    },

    // Xóa thông báo
    xoa: (id: number) => {
        return axiosClient.delete(`/thong-bao/${id}`);
    }
};

export default thongBaoApi;
