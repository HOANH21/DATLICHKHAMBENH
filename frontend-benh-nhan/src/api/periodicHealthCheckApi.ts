import axios from 'axios';

const API_URL = 'http://localhost:5000/api/kham-dinh-ky';

// Lấy token từ localStorage
const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

const periodicHealthCheckApi = {
    // Đăng ký khám định kỳ
    dangKy: async (data: any) => {
        const response = await axios.post(API_URL, data, {
            headers: getAuthHeader()
        });
        return response.data;
    },

    // Lấy danh sách khám định kỳ
    layDanhSach: async (trang_thai?: string) => {
        const params = trang_thai ? { trang_thai } : {};
        const response = await axios.get(API_URL, {
            headers: getAuthHeader(),
            params
        });
        return response.data;
    },

    // Lấy chi tiết khám định kỳ
    layChiTiet: async (id: number) => {
        const response = await axios.get(`${API_URL}/${id}`, {
            headers: getAuthHeader()
        });
        return response.data;
    },

    // Cập nhật khám định kỳ
    capNhat: async (id: number, data: any) => {
        const response = await axios.put(`${API_URL}/${id}`, data, {
            headers: getAuthHeader()
        });
        return response.data;
    },

    // Thay đổi trạng thái
    thayDoiTrangThai: async (id: number, trang_thai: string, ly_do_huy?: string) => {
        const response = await axios.put(
            `${API_URL}/${id}/trang-thai`,
            { trang_thai, ly_do_huy },
            {
                headers: getAuthHeader()
            }
        );
        return response.data;
    },

    // Lấy danh sách gói khám (Public API - không cần token)
    layDanhSachGoiKham: async (loai_kham?: string) => {
        const params = loai_kham ? { loai_kham } : {};
        const response = await axios.get(`${API_URL}/packages`, {
            params
        });
        return response.data;
    },

    // Thống kê
    thongKe: async () => {
        const response = await axios.get(`${API_URL}/thong-ke/benh-nhan`, {
            headers: getAuthHeader()
        });
        return response.data;
    }
};

export default periodicHealthCheckApi;
