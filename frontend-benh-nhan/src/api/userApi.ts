import axiosClient from './axiosClient';

export interface CapNhatThongTinData {
    ho_ten?: string;
    so_dien_thoai?: string;
    ngay_sinh?: string;
    gioi_tinh?: 'Nam' | 'Nữ' | 'Khác';
    dia_chi?: string;
    nhom_mau?: 'A' | 'B' | 'AB' | 'O';
    tien_su_benh?: string;
    di_ung?: string;
}

export interface DoiMatKhauData {
    mat_khau_cu: string;
    mat_khau_moi: string;
    xac_nhan_mat_khau: string;
}

const userApi = {
    layThongTin: () => {
        return axiosClient.get('/nguoi-dung/thong-tin');
    },

    capNhatThongTin: (data: CapNhatThongTinData) => {
        return axiosClient.put('/nguoi-dung/cap-nhat', data);
    },

    doiMatKhau: (data: DoiMatKhauData) => {
        return axiosClient.post('/auth/doi-mat-khau', data);
    },

    capNhatAvatar: (formData: FormData) => {
        return axiosClient.post('/nguoi-dung/upload-avatar', formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
    }
};

export default userApi;
