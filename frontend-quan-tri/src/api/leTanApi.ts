import axiosClient from './axiosClient';

// Interface cho Dashboard
export interface DashboardStats {
    lichKhamHomNay: number;
    lichChoXacNhan: number;
    lichDaXacNhanHomNay: number;
    hoaDonChuaThanhToan: number;
    doanhThuHomNay: string;
}

export interface LichKhamItem {
    id: number;
    ma_dat_lich: string;
    ngay_kham: string;
    gio_kham: string;
    trang_thai: string;
    ly_do_kham: string;
    trieu_chung: string;
    loai_lich_kham?: string; // ✅ Thêm loại lịch khám
    kham_dinh_ky_id?: number; // ✅ Thêm ID khám định kỳ
    benh_nhan_ho_ten?: string;
    benh_nhan_so_dien_thoai?: string;
    nguoi_than_quan_he?: string;
    // ✅ Thông tin khám định kỳ
    khamDinhKy?: {
        id: number;
        loai_kham_dinh_ky: string;
        chu_ky: number;
        ngay_bat_dau: string;
        ngay_kham_tiep_theo?: string;
        trang_thai: string;
    };
    // ✅ Thông tin khám xin việc
    khamXinViec?: {
        id: number;
        cong_ty_tuyen_dung: string;
        vi_tri_ung_tuyen: string;
        loai_kham: string;
        ket_qua_kham?: string;
    };
    benhNhan: {
        nguoi_lien_he_khan_cap?: string;
        sdt_lien_he_khan_cap?: string;
        quan_he_nguoi_lien_he?: string;
        nguoiDung: {
            ho_ten: string;
            so_dien_thoai: string;
        };
    };
    bacSi: {
        nguoiDung: {
            ho_ten: string;
        };
    };
    chuyenKhoa: {
        ten_chuyen_khoa: string;
    };
}

export interface DashboardData {
    thongKe: DashboardStats;
    danhSachLichKham: LichKhamItem[];
}

// Interface cho Hóa đơn
export interface HoaDonItem {
    id: number;
    loai_dich_vu: string;
    ten_dich_vu: string;
    so_luong: number;
    don_gia: string;
    thanh_tien: string;
    ghi_chu: string;
}

export interface HoaDon {
    id: number;
    ma_hoa_don: string;
    ma_thanh_toan: string;
    tong_tien: string;
    giam_gia: string;
    thanh_tien: string;
    benh_nhan_tra: string; // Tiền bệnh nhân đã trả
    tien_kham?: string;
    tien_thuoc?: string;
    tien_dich_vu?: string;
    loai_dich_vu?: string;
    phuong_thuc_thanh_toan: string;
    trang_thai: string;
    ngay_thanh_toan: string;
    ngay_tao: string;
    ghi_chu: string;
    benhNhan: {
        nguoiDung: {
            ho_ten: string;
            so_dien_thoai: string;
            email: string;
        };
    };
    datLich?: {
        bacSi: {
            nguoiDung: {
                ho_ten: string;
            };
        };
        chuyenKhoa: {
            ten_chuyen_khoa: string;
        };
    };
    chiTietHoaDon?: HoaDonItem[];
}

// Interface cho thống kê doanh thu
export interface DoanhThuStats {
    tongDoanhThu: string;
    soHoaDon: number;
    thongKeTheoPhuongThuc: Array<{
        phuong_thuc_thanh_toan: string;
        so_luong: string;
        tong_tien: string;
    }>;
    thongKeTheoNgay: Array<{
        ngay: string;
        so_hoa_don: string;
        doanh_thu: string;
    }>;
}

const leTanApi = {
    // Dashboard
    getDashboard: () => {
        return axiosClient.get<DashboardData>('/le-tan/dashboard');
    },

    // Quản lý lịch khám
    getLichKham: (params?: {
        page?: number;
        limit?: number;
        trang_thai?: string;
        ngay_kham?: string;
        ma_dat_lich?: string;
        ten_benh_nhan?: string;
        so_dien_thoai?: string;
    }) => {
        return axiosClient.get('/le-tan/lich-kham', { params });
    },

    xacNhanLichKham: (id: number, data?: { ghi_chu?: string }) => {
        return axiosClient.put(`/le-tan/lich-kham/${id}/xac-nhan`, data);
    },

    huyLichKham: (id: number, data: { ly_do_huy: string }) => {
        return axiosClient.put(`/le-tan/lich-kham/${id}/huy`, data);
    },

    // Quản lý hóa đơn
    getHoaDon: (params?: {
        page?: number;
        limit?: number;
        trang_thai?: string;
        ma_hoa_don?: string;
        ten_benh_nhan?: string;
        tu_ngay?: string;
        den_ngay?: string;
    }) => {
        return axiosClient.get('/le-tan/hoa-don', { params });
    },

    getChiTietHoaDon: (id: number) => {
        return axiosClient.get<HoaDon>(`/le-tan/hoa-don/${id}`);
    },

    xacNhanThanhToan: (id: number, data: {
        phuong_thuc_thanh_toan?: string;
        ghi_chu?: string;
    }) => {
        return axiosClient.put(`/le-tan/hoa-don/${id}/thanh-toan`, data);
    },

    // Thống kê doanh thu
    getDoanhThu: (params?: {
        tu_ngay?: string;
        den_ngay?: string;
    }) => {
        return axiosClient.get<DoanhThuStats>('/le-tan/doanh-thu', { params });
    },

    // Quản lý bệnh nhân
    getBenhNhan: (params?: {
        page?: number;
        limit?: number;
        search?: string;
    }) => {
        return axiosClient.get('/le-tan/benh-nhan', { params });
    },
};

export default leTanApi;
