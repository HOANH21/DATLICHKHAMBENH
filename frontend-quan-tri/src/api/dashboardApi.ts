import axiosClient from './axiosClient';

const dashboardApi = {
    // Lấy thống kê tổng quan (Admin, Ban giám đốc)
    getThongKe: () => {
        return axiosClient.get('/dashboard/thong-ke');
    },

    // Lấy biểu đồ doanh thu 7 ngày
    getBieuDoDoanhThu: () => {
        return axiosClient.get('/dashboard/bieu-do-doanh-thu');
    },

    // Lấy hoạt động gần đây
    getHoatDongGanDay: (limit = 5) => {
        return axiosClient.get(`/dashboard/hoat-dong-gan-day?limit=${limit}`);
    }
};

export default dashboardApi;
