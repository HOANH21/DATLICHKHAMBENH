import axiosClient from './axiosClient';

const hoSoBenhAnApi = {
    layDanhSach: (params?: {
        benh_nhan_id?: number;
        tu_ngay?: string;
        den_ngay?: string;
        bac_si_id?: number;
        chuyen_khoa_id?: number;
        keyword?: string;
        page?: number;
        limit?: number;
    }) => {
        return axiosClient.get('/ho-so-benh-an', { params });
    },

    chiTiet: (id: number) => {
        return axiosClient.get(`/ho-so-benh-an/${id}`);
    },

    layDonThuoc: (id: number) => {
        return axiosClient.get(`/ho-so-benh-an/${id}/don-thuoc`);
    }
};

export default hoSoBenhAnApi;
