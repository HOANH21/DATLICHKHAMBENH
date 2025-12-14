import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

const axiosClient = axios.create({
    baseURL: '/api',  // ✅ Dùng proxy của Vite, không cần http://localhost:5000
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
        const token = localStorage.getItem('token');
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
                // Token hết hạn hoặc không hợp lệ - chỉ redirect nếu KHÔNG phải route auth
                const currentPath = window.location.pathname;
                const isAuthRoute = currentPath === '/dang-nhap' || currentPath === '/dang-ky';

                if (!isAuthRoute && error.config?.url && !error.config.url.includes('/auth/')) {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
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
