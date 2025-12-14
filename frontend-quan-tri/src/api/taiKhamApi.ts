import axiosClient from './axiosClient';

export interface DeXuatTaiKham {
    id: number;
    ho_so_benh_an_id: number;
    dat_lich_goc_id: number;
    benh_nhan_id: number;
    bac_si_id: number;
    chuyen_khoa_id: number;
    ngay_de_xuat: string;
    ly_do_tai_kham: string;
    chan_doan: string;
    ghi_chu_bac_si?: string;
    thoi_gian_khuyen_nghi?: string;
    muc_do_khan: 'Thấp' | 'Trung bình' | 'Cao' | 'Khẩn cấp';
    trang_thai: 'Đang chờ' | 'Đã đặt lịch' | 'Đã hoàn thành' | 'Đã hủy';
    dat_lich_tai_kham_id?: number;
    createdAt: string;
    updatedAt: string;
    benhNhan?: {
        id: number;
        ho_ten: string;
        so_dien_thoai: string;
        email?: string;
    };
    bacSi?: {
        id: number;
        ho_ten: string;
        chuyen_khoa: string;
        avatar?: string;
    };
    chuyenKhoa?: {
        id: number;
        ten_chuyen_khoa: string;
    };
    datLichGoc?: {
        id: number;
        ngay_kham: string;
        gio_kham: string;
    };
    datLichTaiKham?: {
        id: number;
        ngay_kham: string;
        gio_kham: string;
        trang_thai: string;
    };
}

const taiKhamApi = {
    // Lễ tân: Lấy danh sách lịch tái khám cần duyệt
    layDanhSachLichTaiKham: (params?: {
        trang_thai?: string;
        ngay_kham?: string;
        ma_dat_lich?: string;
        ten_benh_nhan?: string;
        page?: number;
        limit?: number;
    }) => {
        return axiosClient.get<{
            danhSach: any[];
            pagination: {
                page: number;
                limit: number;
                total: number;
                totalPages: number;
            };
        }>('/tai-kham/le-tan/danh-sach', { params });
    },

    // Lễ tân: Duyệt lịch tái khám
    duyetLichTaiKham: (datLichId: number, data: { ghi_chu?: string; phong_kham_id?: number }) => {
        return axiosClient.put(`/tai-kham/le-tan/duyet/${datLichId}`, data);
    },

    // Lễ tân: Từ chối lịch tái khám
    tuChoiLichTaiKham: (datLichId: number, data: { ly_do: string }) => {
        return axiosClient.put(`/tai-kham/le-tan/tu-choi/${datLichId}`, data);
    },

    // Bác sĩ: Tạo đề xuất tái khám
    taoDeXuatTaiKham: (data: {
        ho_so_benh_an_id: number;
        ly_do_tai_kham: string;
        chan_doan: string;
        ghi_chu_bac_si?: string;
        thoi_gian_khuyen_nghi?: string;
        muc_do_khan: 'Thấp' | 'Trung bình' | 'Cao' | 'Khẩn cấp';
    }) => {
        return axiosClient.post('/tai-kham/de-xuat', data);
    },

    // Bác sĩ: Lấy danh sách đề xuất đã tạo
    layDanhSachDeXuatCuaBacSi: () => {
        return axiosClient.get<DeXuatTaiKham[]>('/tai-kham/bac-si/de-xuat');
    },

    // Admin: Thống kê tái khám
    thongKeTaiKham: () => {
        return axiosClient.get('/tai-kham/thong-ke');
    },
};

export default taiKhamApi;
