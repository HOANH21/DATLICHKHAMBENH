import axiosClient from './axiosClient';

export interface KhenThuongKyLuat {
    id: number;
    nguoi_dung_id: number;
    loai: 'Khen thưởng' | 'Kỷ luật';
    hinh_thuc: string;
    ly_do: string;
    ngay_ap_dung: string;
    gia_tri?: number;
    nguoi_quyet_dinh_id: number;
    ghi_chu?: string;
    createdAt: string;
    updatedAt: string;
    nguoiDung?: any;
    nguoiQuyetDinh?: any;
}

export interface KhenThuongKyLuatParams {
    nguoi_dung_id?: number;
    loai?: 'Khen thưởng' | 'Kỷ luật';
    tu_ngay?: string;
    den_ngay?: string;
    page?: number;
    limit?: number;
}

export interface TaoKhenThuongKyLuatData {
    nguoi_dung_id: number;
    loai: 'Khen thưởng' | 'Kỷ luật';
    hinh_thuc: string;
    ly_do: string;
    ngay_ap_dung: string;
    gia_tri?: number;
    ghi_chu?: string;
}

const khenThuongKyLuatApi = {
    // Lấy danh sách
    layDanhSach: (params?: KhenThuongKyLuatParams) => {
        return axiosClient.get('/khen-thuong-ky-luat', { params });
    },

    // Lấy chi tiết
    layChiTiet: (id: number) => {
        return axiosClient.get(`/khen-thuong-ky-luat/${id}`);
    },

    // Thêm mới
    themMoi: (data: TaoKhenThuongKyLuatData) => {
        return axiosClient.post('/khen-thuong-ky-luat', data);
    },

    // Cập nhật
    capNhat: (id: number, data: Partial<TaoKhenThuongKyLuatData>) => {
        return axiosClient.put(`/khen-thuong-ky-luat/${id}`, data);
    },

    // Xóa
    xoa: (id: number) => {
        return axiosClient.delete(`/khen-thuong-ky-luat/${id}`);
    },

    // Thống kê theo năm
    thongKe: (nam?: number) => {
        return axiosClient.get('/khen-thuong-ky-luat/thong-ke', {
            params: { nam }
        });
    }
};

export default khenThuongKyLuatApi;
