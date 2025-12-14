import axiosClient from './axiosClient';

// =====================================================
// DASHBOARD
// =====================================================
export const truongKhoaApi = {
    // Lấy dữ liệu dashboard
    getDashboard: () => {
        return axiosClient.get('/truong-khoa/dashboard');
    },

    // =====================================================
    // QUẢN LÝ BÁC SĨ
    // =====================================================

    // Lấy danh sách bác sĩ
    getDoctors: () => {
        return axiosClient.get('/truong-khoa/bac-si');
    },

    // Lấy thống kê bác sĩ
    getDoctorStatistics: () => {
        return axiosClient.get('/truong-khoa/bac-si/thong-ke');
    },

    // Cập nhật thông tin bác sĩ
    updateDoctor: (id: number, data: any) => {
        return axiosClient.put(`/truong-khoa/bac-si/${id}`, data);
    },

    // =====================================================
    // QUẢN LÝ CHUYÊN KHOA
    // =====================================================

    // Lấy thông tin chuyên khoa của trưởng khoa
    getDepartmentInfo: () => {
        return axiosClient.get('/truong-khoa/chuyen-khoa');
    },

    // Lấy tất cả chuyên khoa (để xem các khoa khác)
    getAllDepartments: () => {
        return axiosClient.get('/truong-khoa/tat-ca-chuyen-khoa');
    },

    // Lấy thông tin chuyên khoa theo ID
    getDepartmentById: (id: number) => {
        return axiosClient.get(`/truong-khoa/chuyen-khoa/${id}`);
    },

    // Cập nhật thông tin chuyên khoa
    updateDepartment: (data: any) => {
        return axiosClient.put('/truong-khoa/chuyen-khoa', data);
    },

    // Lấy danh sách bệnh nhân khám tại chuyên khoa
    getPatientsByDepartment: () => {
        return axiosClient.get('/truong-khoa/benh-nhan');
    },

    // =====================================================
    // QUẢN LÝ PHÒNG KHÁM
    // =====================================================

    // Lấy danh sách phòng khám
    getRooms: () => {
        return axiosClient.get('/truong-khoa/phong-kham');
    },

    // Cập nhật thông tin phòng khám
    updateRoom: (id: number, data: any) => {
        return axiosClient.put(`/truong-khoa/phong-kham/${id}`, data);
    },

    // Gán bác sĩ cho phòng khám
    assignDoctorToRoom: (roomId: number, doctorId: number) => {
        return axiosClient.post(`/truong-khoa/phong-kham/${roomId}/gan-bac-si`, {
            bac_si_id: doctorId
        });
    },

    // =====================================================
    // QUẢN LÝ DỊCH VỤ
    // =====================================================

    // Lấy danh sách dịch vụ
    getServices: () => {
        return axiosClient.get('/truong-khoa/dich-vu');
    },

    // Thêm dịch vụ mới
    createService: (data: any) => {
        return axiosClient.post('/truong-khoa/dich-vu', data);
    },

    // Cập nhật dịch vụ
    updateService: (id: number, data: any) => {
        return axiosClient.put(`/truong-khoa/dich-vu/${id}`, data);
    },

    // Xóa dịch vụ
    deleteService: (id: number) => {
        return axiosClient.delete(`/truong-khoa/dich-vu/${id}`);
    },

    // =====================================================
    // BÁO CÁO THỐNG KÊ
    // =====================================================

    // Báo cáo tổng hợp (cho trang báo cáo)
    getReports: (params?: { start_date?: string; end_date?: string }) => {
        return axiosClient.get('/truong-khoa/bao-cao/tong-quan', { params });
    },

    // Báo cáo tổng quan
    getOverviewReport: (params?: { start_date?: string; end_date?: string }) => {
        return axiosClient.get('/truong-khoa/bao-cao/tong-quan', { params });
    },

    // Báo cáo hiệu quả bác sĩ
    getDoctorPerformanceReport: (params?: { start_date?: string; end_date?: string }) => {
        return axiosClient.get('/truong-khoa/bao-cao/hieu-qua-bac-si', { params });
    },

    // Báo cáo doanh thu
    getRevenueReport: (params?: {
        start_date?: string;
        end_date?: string;
        group_by?: 'day' | 'month' | 'year'
    }) => {
        return axiosClient.get('/truong-khoa/bao-cao/doanh-thu', { params });
    }
};

export default truongKhoaApi;
