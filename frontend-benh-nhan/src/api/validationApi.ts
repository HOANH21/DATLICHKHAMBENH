import axiosClient from './axiosClient';

export interface ValidationResponse {
    success: boolean;
    valid: boolean;
    message: string;
    data?: any;
}

export interface NgayNghi {
    id: number;
    ngay: string;
    ten_ngay_nghi: string;
    loai: string;
}

const validationApi = {
    /**
     * Kiểm tra ngày khám có hợp lệ không
     */
    checkNgayKham: async (ngay: string): Promise<ValidationResponse> => {
        const response = await axiosClient.get('/validation/check-ngay-kham', {
            params: { ngay }
        }) as ValidationResponse; // axiosClient đã unwrap response.data rồi
        return response;
    },

    /**
     * Kiểm tra bác sĩ có làm việc không
     */
    checkBacSiLamViec: async (bacSiId: number, ngay: string, gio?: string): Promise<ValidationResponse> => {
        const params: any = { bac_si_id: bacSiId, ngay };
        if (gio) params.gio = gio;

        const response = await axiosClient.get('/validation/check-bac-si-lam-viec', {
            params
        }) as ValidationResponse; // axiosClient đã unwrap response.data rồi
        return response;
    },

    /**
     * Lấy danh sách bác sĩ làm việc vào ngày cụ thể
     */
    layBacSiLamViec: async (ngay: string, chuyenKhoaId?: number) => {
        const params: any = { ngay };
        if (chuyenKhoaId) params.chuyen_khoa_id = chuyenKhoaId;

        const response = await axiosClient.get('/validation/bac-si-lam-viec', {
            params
        });
        return response; // axiosClient đã unwrap response.data rồi
    },

    /**
     * Lấy danh sách ngày nghỉ
     */
    layDanhSachNgayNghi: async (tuNgay?: string, denNgay?: string): Promise<{ success: boolean; count: number; data: NgayNghi[] }> => {
        const params: any = {};
        if (tuNgay) params.tu_ngay = tuNgay;
        if (denNgay) params.den_ngay = denNgay;

        const response = await axiosClient.get('/validation/ngay-nghi', {
            params
        }) as { success: boolean; count: number; data: NgayNghi[] }; // axiosClient đã unwrap response.data rồi
        return response;
    },

    /**
     * Kiểm tra tất cả validation
     */
    checkAll: async (bacSiId: number, ngayKham: string, gioKham: string): Promise<ValidationResponse & { errors?: string[]; warnings?: string[] }> => {
        const response = await axiosClient.post('/validation/check-all', {
            bac_si_id: bacSiId,
            ngay_kham: ngayKham,
            gio_kham: gioKham
        }) as ValidationResponse & { errors?: string[]; warnings?: string[] }; // axiosClient đã unwrap response.data rồi
        return response;
    }
};

export default validationApi;
