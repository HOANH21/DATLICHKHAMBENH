import axiosClient from './axiosClient';

export interface NghiPhep {
    id: number;
    nguoi_dung_id: number;
    loai_nghi: 'Nghỉ phép' | 'Nghỉ ốm' | 'Nghỉ không lương' | 'Khác';
    tu_ngay: string;
    den_ngay: string;
    so_ngay: number;
    ly_do: string;
    trang_thai: 'Chờ duyệt' | 'Đã duyệt' | 'Từ chối';
    nguoi_duyet_id?: number;
    ngay_duyet?: string;
    ly_do_tu_choi?: string;
    ghi_chu?: string;
    createdAt: string;
    updatedAt: string;
    nguoiDung?: any;
    nguoiDuyet?: any;
}

export interface NghiPhepParams {
    nguoi_dung_id?: number;
    loai_nghi?: string;
    trang_thai?: string;
    tu_ngay?: string;
    den_ngay?: string;
    page?: number;
    limit?: number;
}

export interface TaoNghiPhepData {
    nguoi_dung_id?: number; // Optional vì backend có thể lấy từ req.user
    loai_nghi: 'Nghỉ phép' | 'Nghỉ ốm' | 'Nghỉ không lương' | 'Khác';
    tu_ngay: string;
    den_ngay: string;
    ly_do: string;
    ghi_chu?: string;
}

export interface DuyetNghiPhepData {
    ly_do_tu_choi?: string;
}

const nghiPhepApi = {
    // Lấy danh sách
    layDanhSach: (params?: NghiPhepParams) => {
        return axiosClient.get('/nghi-phep', { params });
    },

    // Lấy chi tiết
    layChiTiet: (id: number) => {
        return axiosClient.get(`/nghi-phep/${id}`);
    },

    // Thêm mới (nhân viên tự đăng ký)
    themMoi: (data: TaoNghiPhepData) => {
        return axiosClient.post('/nghi-phep', data);
    },

    // Duyệt đơn nghỉ phép
    duyet: (id: number) => {
        return axiosClient.put(`/nghi-phep/${id}/duyet`);
    },

    // Từ chối đơn nghỉ phép
    tuChoi: (id: number, data: DuyetNghiPhepData) => {
        return axiosClient.put(`/nghi-phep/${id}/tu-choi`, data);
    },

    // Xóa (chỉ xóa được nếu chưa duyệt)
    xoa: (id: number) => {
        return axiosClient.delete(`/nghi-phep/${id}`);
    },

    // Thống kê theo năm
    thongKe: (nam?: number) => {
        return axiosClient.get('/nghi-phep/thong-ke', {
            params: { nam }
        });
    }
};

export default nghiPhepApi;
