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
    nguoiDung?: any;
}

export interface ThongBaoParams {
    nguoi_dung_id?: number;
    loai?: string;
    trang_thai?: string;
    page?: number;
    limit?: number;
}

export interface CreateThongBaoData {
    nguoi_dung_id: number;
    tieu_de: string;
    noi_dung: string;
    loai?: 'thong_tin' | 'canh_bao' | 'quan_trong' | 'hen_kham' | 'thanh_toan';
}

export interface CreateThongBaoHangLoatData {
    nguoi_dung_ids: number[];
    tieu_de: string;
    noi_dung: string;
    loai?: 'thong_tin' | 'canh_bao' | 'quan_trong' | 'hen_kham' | 'thanh_toan';
}

const thongBaoApi = {
    // Lấy danh sách thông báo
    layDanhSach: (params?: ThongBaoParams) => {
        return axiosClient.get('/thong-bao', { params });
    },

    // Lấy thông báo của tôi
    layThongBaoCuaToi: (params?: { page?: number; limit?: number; trang_thai?: string }) => {
        return axiosClient.get('/thong-bao/cua-toi', { params });
    },

    // Lấy chi tiết thông báo
    layChiTiet: (id: number) => {
        return axiosClient.get(`/thong-bao/${id}`);
    },

    // Tạo thông báo mới
    taoMoi: (data: CreateThongBaoData) => {
        return axiosClient.post('/thong-bao', data);
    },

    // Tạo thông báo hàng loạt
    taoHangLoat: (data: CreateThongBaoHangLoatData) => {
        return axiosClient.post('/thong-bao/hang-loat', data);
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
    },

    // Xóa nhiều thông báo
    xoaNhieu: (ids: number[]) => {
        return axiosClient.delete('/thong-bao/nhieu/xoa', { data: { ids } });
    }
};

export default thongBaoApi;
