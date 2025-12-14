import axiosClient from './axiosClient';

export interface BacSi {
    id: number;
    nguoi_dung_id: number;
    ma_bac_si: string;
    ho_ten: string;
    hoc_vi: string;
    chuyen_khoa_id: number;
    kinh_nghiem: number;
    gia_kham: number;
    mo_ta?: string;
    trang_thai: string;
    avatar?: string;
    chuyenKhoa?: {
        id: number;
        ten_chuyen_khoa: string;
    };
    nguoiDung?: {
        email: string;
        so_dien_thoai: string;
    };
}

export interface BacSiFilter {
    keyword?: string;
    chuyen_khoa_id?: number;
    trang_thai?: string;
    page?: number;
    limit?: number;
}

const bacSiApi = {
    // Lấy danh sách bác sĩ
    layDanhSach: (filter?: BacSiFilter) => {
        return axiosClient.get('/bac-si', { params: filter });
    },

    // Lấy chi tiết bác sĩ
    chiTiet: (id: number) => {
        return axiosClient.get(`/bac-si/${id}`);
    },

    // Tạo bác sĩ mới (chỉ admin)
    taoMoi: (data: any) => {
        return axiosClient.post('/bac-si', data);
    },

    // Cập nhật bác sĩ
    capNhat: (id: number, data: any) => {
        return axiosClient.put(`/bac-si/${id}`, data);
    },

    // Xóa bác sĩ
    xoa: (id: number) => {
        return axiosClient.delete(`/bac-si/${id}`);
    },

    // Tạo hồ sơ bệnh án
    taoHoSoBenhAn: (data: {
        dat_lich_id: number;
        benh_nhan_id: number;
        trieu_chung: string;
        chan_doan: string;
        ket_luan: string;
        ghi_chu?: string;
    }) => {
        return axiosClient.post('/bac-si/ho-so-benh-an', data);
    }
};

export default bacSiApi;
