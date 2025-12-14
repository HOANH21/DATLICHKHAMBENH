import axiosClient from './axiosClient';

export interface LichLamViec {
    id: number;
    bac_si_id: number;
    phong_kham_id: number;
    ngay: string;
    thu: number;
    gio_bat_dau: string;
    gio_ket_thuc: string;
    ghi_chu?: string;
    bacSi?: any;
    phongKham?: any;
}

const lichLamViecApi = {
    // Lấy lịch làm việc theo bác sĩ (public)
    layLichTheoBacSi: (bac_si_id: number, params?: { tu_ngay?: string; den_ngay?: string }) => {
        return axiosClient.get(`/lich-lam-viec/bac-si/${bac_si_id}`, { params });
    }
};

export default lichLamViecApi;
