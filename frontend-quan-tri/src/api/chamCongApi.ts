import axiosClient from './axiosClient';

export interface ChamCong {
    id: number;
    nguoi_dung_id: number;
    ngay: string;
    gio_vao?: string;
    gio_ra?: string;
    tong_gio?: number;
    trang_thai: 'Đúng giờ' | 'Đi muộn' | 'Về sớm' | 'Nghỉ' | 'Khác';
    ghi_chu?: string;
    createdAt: string;
    updatedAt: string;
    nguoiDung?: any;
}

export interface ChamCongParams {
    nguoi_dung_id?: number;
    tu_ngay?: string;
    den_ngay?: string;
    trang_thai?: string;
    page?: number;
    limit?: number;
}

export interface TaoChamCongData {
    nguoi_dung_id: number;
    ngay: string;
    gio_vao?: string;
    gio_ra?: string;
    ghi_chu?: string;
}

const chamCongApi = {
    // Lấy danh sách
    layDanhSach: (params?: ChamCongParams) => {
        return axiosClient.get('/cham-cong', { params });
    },

    // Chấm công (upsert)
    chamCong: (data: TaoChamCongData) => {
        return axiosClient.post('/cham-cong', data);
    },

    // Xóa
    xoa: (id: number) => {
        return axiosClient.delete(`/cham-cong/${id}`);
    },

    // Thống kê theo tháng
    thongKe: (thang?: number, nam?: number) => {
        return axiosClient.get('/cham-cong/thong-ke', {
            params: { thang, nam }
        });
    }
};

export default chamCongApi;
