import axiosClient from './axiosClient';

export interface DangKyData {
    ho_ten: string;
    email: string;
    mat_khau: string;
    so_dien_thoai: string;
    ngay_sinh?: string;
    gioi_tinh?: 'Nam' | 'Nữ' | 'Khác';
    dia_chi?: string;
}

export interface DangNhapData {
    email: string;
    mat_khau: string;
}

export interface DoiMatKhauData {
    mat_khau_cu: string;
    mat_khau_moi: string;
}

const authApi = {
    dangKy: (data: DangKyData) => {
        return axiosClient.post('/auth/dang-ky', data);
    },

    // ✅ Đăng nhập cho BỆNH NHÂN
    dangNhap: (data: DangNhapData) => {
        return axiosClient.post('/auth/dang-nhap-benh-nhan', data);
    },

    xacThucEmail: (token: string) => {
        return axiosClient.post('/auth/xac-thuc-email', { token });
    },

    quenMatKhau: (email: string) => {
        return axiosClient.post('/auth/quen-mat-khau', { email });
    },

    datLaiMatKhau: (token: string, mat_khau_moi: string) => {
        return axiosClient.post('/auth/dat-lai-mat-khau', { token, mat_khau_moi });
    },

    doiMatKhau: (data: DoiMatKhauData) => {
        return axiosClient.post('/auth/doi-mat-khau', data);
    }
};

export default authApi;
