import axiosClient from './axiosClient';

export interface BaoCaoTongQuan {
    nguoi_dung: {
        tong: number;
        benh_nhan: number;
        bac_si: number;
    };
    dat_lich: {
        tong: number;
        cho_xac_nhan: number;
        da_xac_nhan: number;
        hoan_thanh: number;
        da_huy: number;
    };
    thanh_toan: {
        tong_doanh_thu: number;
        so_giao_dich: number;
    };
    ho_so_benh_an: {
        tong: number;
    };
}

export interface BaoCaoParams {
    tu_ngay?: string;
    den_ngay?: string;
    group_by?: 'day' | 'month' | 'year';
    limit?: number;
}

const baoCaoApi = {
    // Báo cáo tổng quan
    baoCaoTongQuan: (params?: BaoCaoParams) => {
        return axiosClient.get<{ data: BaoCaoTongQuan }>('/bao-cao/tong-quan', { params });
    },

    // Báo cáo đặt lịch theo thời gian
    baoCaoDatLichTheoThoiGian: (params: BaoCaoParams) => {
        return axiosClient.get('/bao-cao/dat-lich-theo-thoi-gian', { params });
    },

    // Báo cáo doanh thu theo thời gian
    baoCaoDoanhThuTheoThoiGian: (params: BaoCaoParams) => {
        return axiosClient.get('/bao-cao/doanh-thu-theo-thoi-gian', { params });
    },

    // Báo cáo theo bác sĩ
    baoCaoTheoBacSi: (params?: BaoCaoParams) => {
        return axiosClient.get('/bao-cao/theo-bac-si', { params });
    },

    // Báo cáo theo chuyên khoa
    baoCaoTheoChuyenKhoa: (params?: BaoCaoParams) => {
        return axiosClient.get('/bao-cao/theo-chuyen-khoa', { params });
    },

    // Báo cáo dịch vụ phổ biến
    baoCaoDichVuPhoBien: (params?: BaoCaoParams) => {
        return axiosClient.get('/bao-cao/dich-vu-pho-bien', { params });
    }
};

export default baoCaoApi;
