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
    bacSi?: {
        id: number;
        ho_ten: string;
        chuyen_khoa: string;
        avatar?: string;
        anh_dai_dien?: string; // ✅ Thêm field này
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
    hoSoBenhAn?: {
        id: number;
        chan_doan: string;
        ket_luan: string;
    };
}

export interface DatLichTaiKham {
    id: number;
    benh_nhan_id: number;
    bac_si_id: number;
    chuyen_khoa_id: number;
    ngay_kham: string;
    gio_kham: string;
    ly_do_kham?: string; // ✅ Thêm field này
    ghi_chu?: string; // ✅ Thêm field này
    trang_thai: string;
    la_tai_kham: boolean;
    de_xuat_tai_kham_id?: number;
    dat_lich_goc_id?: number;
    createdAt: string;
    bacSi?: {
        ho_ten: string;
        chuyen_khoa: string;
        anh_dai_dien?: string; // ✅ Thêm field này
    };
    chuyenKhoa?: {
        ten_chuyen_khoa: string;
    };
}

const taiKhamApi = {
    // Lấy danh sách đề xuất tái khám của bệnh nhân
    layDanhSachDeXuat: () => {
        return axiosClient.get<DeXuatTaiKham[]>('/tai-kham/benh-nhan/de-xuat');
    },

    // Lấy chi tiết đề xuất tái khám
    layChiTietDeXuat: (id: number) => {
        return axiosClient.get<DeXuatTaiKham>(`/tai-kham/benh-nhan/de-xuat/${id}`);
    },

    // Đặt lịch tái khám từ đề xuất
    datLichTaiKham: (deXuatId: number, data: { ngay_kham: string; gio_kham: string }) => {
        return axiosClient.post(`/tai-kham/benh-nhan/dat-lich/${deXuatId}`, data);
    },

    // Lấy danh sách lịch tái khám đã đặt
    layDanhSachLichTaiKham: () => {
        return axiosClient.get<DatLichTaiKham[]>('/tai-kham/benh-nhan/lich-tai-kham');
    },

    // Hủy lịch tái khám
    huyLichTaiKham: (datLichId: number, ly_do: string) => {
        return axiosClient.put(`/tai-kham/benh-nhan/huy-lich/${datLichId}`, { ly_do });
    },
};

export default taiKhamApi;
