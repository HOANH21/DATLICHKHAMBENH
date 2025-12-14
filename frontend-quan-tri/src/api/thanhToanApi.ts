import axiosClient from './axiosClient';

export interface ThanhToan {
    id: number;
    benh_nhan_id: number;
    dat_lich_id?: number;
    ho_so_benh_an_id?: number;
    tong_tien: number;
    phuong_thuc_thanh_toan: 'tien_mat' | 'chuyen_khoan' | 'the' | 'vi_dien_tu';
    trang_thai: 'chua_thanh_toan' | 'da_thanh_toan' | 'hoan_tien';
    ngay_thanh_toan?: string;
    ghi_chu?: string;
    createdAt: string;
    updatedAt: string;
    benhNhan?: any;
    datLich?: any;
    hoSoBenhAn?: any;
}

export interface ThanhToanParams {
    keyword?: string;
    benh_nhan_id?: number;
    trang_thai?: string;
    phuong_thuc?: string;
    tu_ngay?: string;
    den_ngay?: string;
    page?: number;
    limit?: number;
}

export interface CreateThanhToanData {
    benh_nhan_id: number;
    dat_lich_id?: number;
    ho_so_benh_an_id?: number;
    tong_tien: number;
    phuong_thuc_thanh_toan: 'tien_mat' | 'chuyen_khoan' | 'the' | 'vi_dien_tu';
    trang_thai?: 'chua_thanh_toan' | 'da_thanh_toan' | 'hoan_tien';
    ghi_chu?: string;
}

const thanhToanApi = {
    // Lấy danh sách thanh toán
    layDanhSach: (params?: ThanhToanParams) => {
        return axiosClient.get('/thanh-toan', { params });
    },

    // Lấy chi tiết thanh toán
    layChiTiet: (id: number) => {
        return axiosClient.get(`/thanh-toan/${id}`);
    },

    // Tạo thanh toán mới
    taoMoi: (data: CreateThanhToanData) => {
        return axiosClient.post('/thanh-toan', data);
    },

    // Cập nhật thanh toán
    capNhat: (id: number, data: Partial<CreateThanhToanData>) => {
        return axiosClient.put(`/thanh-toan/${id}`, data);
    },

    // Xác nhận thanh toán
    xacNhanThanhToan: (id: number) => {
        return axiosClient.put(`/thanh-toan/${id}/xac-nhan`);
    },

    // Xóa thanh toán
    xoa: (id: number) => {
        return axiosClient.delete(`/thanh-toan/${id}`);
    },

    // Thống kê doanh thu
    thongKeDoanhThu: (params?: { tu_ngay?: string; den_ngay?: string }) => {
        return axiosClient.get('/thanh-toan/thong-ke-doanh-thu', { params });
    }
};

export default thanhToanApi;
