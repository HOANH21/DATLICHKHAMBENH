import axiosClient from './axiosClient';

export interface NguoiDung {
    id: number;
    ho_ten: string;
    email: string;
    so_dien_thoai?: string;
    ngay_sinh?: string;
    gioi_tinh?: 'Nam' | 'Nữ' | 'Khác';
    dia_chi?: string;
    avatar?: string;
    vai_tro_id: number;
    vai_tro?: {
        id: number;
        ten_vai_tro: string;
    };
    bacSi?: {
        id: number;
        ma_bac_si: string;
        hoc_vi: string;
        chuyen_khoa_id: number;
        chuyenKhoa?: {
            ten_chuyen_khoa: string;
        };
    };
    trang_thai: 'Hoạt động' | 'Tạm khóa' | 'Đã xóa';
    xac_thuc_email: boolean;
    ngay_tao: string;
    ngay_cap_nhat: string;
}

export interface TaoNguoiDungData {
    ho_ten: string;
    email: string;
    mat_khau: string;
    so_dien_thoai?: string;
    ngay_sinh?: string;
    gioi_tinh?: 'Nam' | 'Nữ' | 'Khác';
    dia_chi?: string;
    vai_tro_id: number;
}

export interface CapNhatNguoiDungData {
    ho_ten?: string;
    so_dien_thoai?: string;
    ngay_sinh?: string;
    gioi_tinh?: 'Nam' | 'Nữ' | 'Khác';
    dia_chi?: string;
    vai_tro_id?: number;
}

export interface NguoiDungFilter {
    keyword?: string;
    vai_tro_id?: number;
    trang_thai?: string;
    tu_ngay?: string;
    den_ngay?: string;
    page?: number;
    limit?: number;
    exclude_benh_nhan?: string;
}

const nguoiDungApi = {
    // Lấy danh sách người dùng
    layDanhSach: (filter?: NguoiDungFilter) => {
        return axiosClient.get('/nguoi-dung', { params: filter });
    },

    // Lấy chi tiết người dùng
    chiTiet: (id: number) => {
        return axiosClient.get(`/nguoi-dung/${id}`);
    },

    // Tạo người dùng mới
    taoMoi: (data: TaoNguoiDungData) => {
        return axiosClient.post('/nguoi-dung', data);
    },

    // Cập nhật người dùng
    capNhat: (id: number, data: CapNhatNguoiDungData) => {
        return axiosClient.put(`/nguoi-dung/${id}`, data);
    },

    // Thay đổi trạng thái
    thayDoiTrangThai: (id: number, trang_thai: string) => {
        return axiosClient.put(`/nguoi-dung/${id}/trang-thai`, { trang_thai });
    },

    // Xóa người dùng
    xoa: (id: number) => {
        return axiosClient.delete(`/nguoi-dung/${id}`);
    },

    // Reset mật khẩu
    resetMatKhau: (id: number) => {
        return axiosClient.post(`/nguoi-dung/${id}/reset-mat-khau`);
    },

    // Thống kê người dùng
    thongKe: () => {
        return axiosClient.get('/nguoi-dung/thong-ke');
    }
};

export default nguoiDungApi;
