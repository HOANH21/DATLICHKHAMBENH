// API cho khám xin việc
import axiosClient from './axiosClient';

interface KhamXinViecPayload {
    loai_kham: string;
    ngay_kham: string;
    gio_kham: string;
    cong_ty_tuyen_dung: string;
    vi_tri_ung_tuyen: string;
    dia_chi_cong_ty?: string;
    email_hr?: string;
    sdt_lien_he?: string;
    yeu_cau_dac_biet?: string;
    ghi_chu?: string;
    bac_si_id?: number;
}

const khamXinViecApi = {
    // Tạo lịch khám xin việc
    taoLichKhamXinViec: (data: KhamXinViecPayload) => {
        return axiosClient.post('/kham-xin-viec', data);
    },

    // Lấy danh sách lịch khám xin việc
    layDanhSachKhamXinViec: () => {
        return axiosClient.get('/kham-xin-viec');
    },

    // Lấy chi tiết lịch khám xin việc
    layChiTietKhamXinViec: (id: number) => {
        return axiosClient.get(`/kham-xin-viec/${id}`);
    },

    // Lấy danh sách bác sĩ theo loại khám
    layBacSiTheoLoaiKham: (loai_kham: string) => {
        return axiosClient.get(`/kham-xin-viec/bac-si?loai_kham=${encodeURIComponent(loai_kham)}`);
    }
};

export default khamXinViecApi;
