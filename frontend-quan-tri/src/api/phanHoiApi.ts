import axiosClient from './axiosClient';

export interface PhanHoi {
    id: number;
    ma_phan_hoi: string;
    nguoi_dung_id: number;
    tieu_de: string;
    noi_dung: string;
    loai_phan_hoi: 'Khiếu nại' | 'Góp ý' | 'Câu hỏi' | 'Kỹ thuật';
    do_uu_tien: 'Thấp' | 'Trung bình' | 'Cao' | 'Khẩn cấp';
    trang_thai: 'Mới' | 'Đang xử lý' | 'Đã giải quyết' | 'Đã đóng';
    noi_dung_tra_loi?: string;
    nguoi_tra_loi_id?: number;
    ngay_tra_loi?: string;
    danh_gia?: number;
    nhan_xet_danh_gia?: string;
    hinh_anh?: string;
    ngay_tao: string;
    ngay_cap_nhat: string;
    nguoiGui?: {
        id: number;
        ho_ten: string;
        email: string;
        so_dien_thoai?: string;
        avatar?: string;
        vaiTro?: {
            ten_vai_tro: string;
        };
    };
    nguoiTraLoi?: {
        id: number;
        ho_ten: string;
        email: string;
    };
}

export interface PhanHoiThongKe {
    tong_phan_hoi: number;
    phan_hoi_moi: number;
    dang_xu_ly: number;
    da_giai_quyet: number;
    da_dong: number;
    danh_gia_trung_binh: string;
}

export interface TaoPhanHoiDto {
    tieu_de: string;
    noi_dung: string;
    loai_phan_hoi?: 'Khiếu nại' | 'Góp ý' | 'Câu hỏi' | 'Kỹ thuật';
    do_uu_tien?: 'Thấp' | 'Trung bình' | 'Cao' | 'Khẩn cấp';
}

export interface TraLoiPhanHoiDto {
    noi_dung_tra_loi: string;
    trang_thai?: 'Đang xử lý' | 'Đã giải quyết' | 'Đã đóng';
}

export interface DanhGiaPhanHoiDto {
    danh_gia: number;
    nhan_xet_danh_gia?: string;
}

const phanHoiApi = {
    // Admin APIs
    layDanhSach: (params?: {
        trang_thai?: string;
        loai_phan_hoi?: string;
        do_uu_tien?: string;
        keyword?: string;
        tu_ngay?: string;
        den_ngay?: string;
        page?: number;
        limit?: number;
    }) => {
        return axiosClient.get('/phan-hoi/danh-sach', { params });
    },

    thongKe: () => {
        return axiosClient.get<{ data: PhanHoiThongKe }>('/phan-hoi/thong-ke');
    },

    traLoi: (id: number, data: TraLoiPhanHoiDto) => {
        return axiosClient.post(`/phan-hoi/${id}/tra-loi`, data);
    },

    capNhatTrangThai: (id: number, trang_thai: string) => {
        return axiosClient.put(`/phan-hoi/${id}/trang-thai`, { trang_thai });
    },

    xoa: (id: number) => {
        return axiosClient.delete(`/phan-hoi/${id}`);
    },

    // User APIs
    layPhanHoiCuaToi: (params?: {
        page?: number;
        limit?: number;
        trang_thai?: string;
    }) => {
        return axiosClient.get('/phan-hoi/cua-toi', { params });
    },

    taoMoi: (data: TaoPhanHoiDto) => {
        return axiosClient.post('/phan-hoi/tao-moi', data);
    },

    danhGia: (id: number, data: DanhGiaPhanHoiDto) => {
        return axiosClient.post(`/phan-hoi/${id}/danh-gia`, data);
    },

    // Common APIs
    chiTiet: (id: number) => {
        return axiosClient.get<{ data: PhanHoi }>(`/phan-hoi/${id}`);
    },
};

export default phanHoiApi;
