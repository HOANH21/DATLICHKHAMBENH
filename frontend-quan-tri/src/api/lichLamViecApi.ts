import axiosClient from './axiosClient';

export interface LichLamViec {
    id: number;
    bac_si_id: number;
    phong_kham_id: number;
    ngay_lam_viec: string; // Khớp với database column name
    ca_lam_viec?: string;
    gio_bat_dau: string;
    gio_ket_thuc: string;
    phong_kham?: string; // Có thể có cả field text
    so_benh_nhan_toi_da?: number;
    trang_thai?: string;
    ghi_chu?: string;
    ngay_tao?: string;
    bacSi?: any;
    phongKham?: any;
}

export interface LichLamViecParams {
    bac_si_id?: number;
    phong_kham_id?: number;
    chuyen_khoa_id?: number;
    tu_ngay?: string;
    den_ngay?: string;
    ngay?: string;
    thu?: number;
    page?: number;
    limit?: number;
}

export interface CreateLichLamViecData {
    bac_si_id: number;
    phong_kham_id: number;
    ngay: string;
    thu?: number;
    gio_bat_dau: string;
    gio_ket_thuc: string;
    ghi_chu?: string;
}

export interface CreateLichHangLoatData {
    bac_si_id: number;
    phong_kham_id: number;
    tu_ngay: string;
    den_ngay: string;
    cac_thu: number[]; // [2,3,4,5,6] - Thứ 2 đến thứ 6
    gio_bat_dau: string;
    gio_ket_thuc: string;
    ghi_chu?: string;
}

const lichLamViecApi = {
    // Lấy danh sách lịch làm việc
    layDanhSach: (params?: LichLamViecParams) => {
        return axiosClient.get('/lich-lam-viec', { params });
    },

    // Lấy lịch làm việc theo bác sĩ
    layLichTheoBacSi: (bac_si_id: number, params?: { tu_ngay?: string; den_ngay?: string }) => {
        return axiosClient.get(`/lich-lam-viec/bac-si/${bac_si_id}`, { params });
    },

    // Lấy chi tiết lịch làm việc
    layChiTiet: (id: number) => {
        return axiosClient.get(`/lich-lam-viec/${id}`);
    },

    // Tạo lịch làm việc mới
    taoMoi: (data: CreateLichLamViecData) => {
        return axiosClient.post('/lich-lam-viec', data);
    },

    // Tạo lịch làm việc hàng loạt
    taoHangLoat: (data: CreateLichHangLoatData) => {
        return axiosClient.post('/lich-lam-viec/hang-loat', data);
    },

    // Cập nhật lịch làm việc
    capNhat: (id: number, data: Partial<CreateLichLamViecData>) => {
        return axiosClient.put(`/lich-lam-viec/${id}`, data);
    },

    // Xóa lịch làm việc
    xoa: (id: number) => {
        return axiosClient.delete(`/lich-lam-viec/${id}`);
    }
};

export default lichLamViecApi;
