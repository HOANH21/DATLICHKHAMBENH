import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
    }
});

// Request interceptor
axiosClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem('admin_token');
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        // Thêm timestamp để tránh cache
        if (config.method?.toLowerCase() === 'get') {
            const separator = config.url?.includes('?') ? '&' : '?';
            config.url = `${config.url}${separator}_t=${Date.now()}`;
        }

        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    }
);

// Response interceptor
axiosClient.interceptors.response.use(
    (response: any) => {
        return response.data;
    },
    (error: AxiosError) => {
        if (error.response) {
            // Xử lý lỗi từ server
            if (error.response.status === 401) {
                // Token hết hạn hoặc không hợp lệ
                const currentPath = window.location.pathname;
                if (currentPath !== '/dang-nhap' && currentPath !== '/login') {
                    // Xóa TẤT CẢ token có thể
                    localStorage.removeItem('admin_token');
                    localStorage.removeItem('admin_user');
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    localStorage.clear(); // Xóa toàn bộ để chắc chắn

                    console.warn('🔐 Token không hợp lệ - Đang đăng xuất...');
                    window.location.href = '/dang-nhap';
                }
            }
        }
        // QUAN TRỌNG: Reject error gốc, không phải error.response.data
        // Để AuthContext có thể truy cập error.response
        return Promise.reject(error);
    }
);

export default axiosClient;
