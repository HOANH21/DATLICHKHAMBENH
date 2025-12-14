import axiosClient from './axiosClient';

export interface SystemSettings {
    // Thông tin bệnh viện
    hospitalName: string;
    hospitalAddress: string;
    hospitalPhone: string;
    hospitalEmail: string;
    hospitalWebsite: string;

    // Cấu hình email
    emailHost: string;
    emailPort: string;
    emailUser: string;
    emailFromName: string;
    emailFromAddress: string;

    // Cấu hình thanh toán
    paymentMethods: string[];
    vnpayTmnCode: string;
    momoPartnerCode: string;

    // Cài đặt chung
    timezone: string;
    language: string;
    dateFormat: string;
    timeFormat: string;
    currency: string;

    // Cấu hình đặt lịch
    appointmentDuration: number;
    maxAdvanceBookingDays: number;
    minAdvanceBookingHours: number;
    allowCancellation: boolean;
    cancellationHours: number;

    // Thông báo
    enableEmailNotification: boolean;
    enableSMSNotification: boolean;
    enablePushNotification: boolean;

    // Bảo mật
    sessionTimeout: number;
    passwordMinLength: number;
    passwordRequireSpecialChar: boolean;
    maxLoginAttempts: number;

    // Backup
    autoBackup: boolean;
    backupFrequency: string;
    backupTime: string;
}

const settingsApi = {
    // Lấy tất cả cài đặt
    getAll: () => {
        return axiosClient.get('/settings');
    },

    // Lấy cài đặt theo khóa
    getByKey: (key: string) => {
        return axiosClient.get(`/settings/${key}`);
    },

    // Cập nhật hàng loạt cài đặt
    updateAll: (settings: Partial<SystemSettings>) => {
        return axiosClient.put('/settings', { settings });
    },

    // Cập nhật một cài đặt
    updateOne: (key: string, value: any, description?: string) => {
        return axiosClient.put(`/settings/${key}`, {
            gia_tri: value,
            mo_ta: description
        });
    },

    // Reset về mặc định
    reset: () => {
        return axiosClient.post('/settings/reset');
    }
};

export default settingsApi;
