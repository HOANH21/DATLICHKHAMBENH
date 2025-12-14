import axiosClient from './axiosClient';

const bacSiApi = {
    layDanhSach: (params?: { chuyen_khoa_id?: number }) => {
        return axiosClient.get('/bac-si', { params });
    },

    chiTiet: (id: number) => {
        return axiosClient.get(`/bac-si/${id}`);
    },

    layLichLamViec: (id: number, ngay: string) => {
        return axiosClient.get(`/bac-si/${id}/lich-lam-viec`, { params: { ngay } });
    },

    layDanhGia: (id: number) => {
        return axiosClient.get(`/bac-si/${id}/danh-gia`);
    }
};

export default bacSiApi;
