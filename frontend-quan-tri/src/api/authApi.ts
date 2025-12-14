import axiosClient from './axiosClient';

export interface DangNhapData {
    email: string;
    mat_khau: string;
    vai_tro_chon?: string; // ✅ Thêm vai trò đã chọn
}

export interface DoiMatKhauData {
    mat_khau_cu: string;
    mat_khau_moi: string;
}

const authApi = {
    // ✅ Đăng nhập cho hệ thống QUẢN TRỊ (chỉ nhân viên)
    dangNhap: (data: DangNhapData) => {
        return axiosClient.post('/auth/dang-nhap-quan-tri', data);
    },

    // Đăng nhập cho bệnh nhân (sử dụng ở frontend-benh-nhan)
    dangNhapBenhNhan: (data: DangNhapData) => {
        return axiosClient.post('/auth/dang-nhap-benh-nhan', data);
    },

    doiMatKhau: (data: DoiMatKhauData) => {
        return axiosClient.post('/auth/doi-mat-khau', data);
    },

    layThongTinCaNhan: () => {
        return axiosClient.get('/auth/me');
    }
};

export default authApi;
