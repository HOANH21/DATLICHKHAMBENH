import axiosClient from './axiosClient';

const chuyenKhoaApi = {
    layDanhSach: (loaiKham?: 'kham_benh' | 'kham_suc_khoe') => {
        const params = loaiKham ? { loai_kham: loaiKham } : {};
        return axiosClient.get('/chuyen-khoa', { params });
    },

    chiTiet: (id: number) => {
        return axiosClient.get(`/chuyen-khoa/${id}`);
    },

    layBacSiTheoChuyenKhoa: (id: number) => {
        return axiosClient.get(`/chuyen-khoa/${id}/bac-si`);
    }
};

export default chuyenKhoaApi;
