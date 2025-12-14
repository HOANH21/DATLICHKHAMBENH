import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * API cho chức năng check-in bằng QR code
 */

/**
 * Xác thực QR code và lấy thông tin lịch khám
 */
export const verifyQRCode = async (qrData: string) => {
    const token = localStorage.getItem('admin_token');
    const response = await axios.post(
        `${API_BASE_URL}/checkin/verify-qr`,
        { qrData },
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return response.data;
};

/**
 * Xác nhận check-in cho bệnh nhân
 */
export const confirmCheckIn = async (maDatLich: string, benhNhanId: number, ghiChu?: string) => {
    const token = localStorage.getItem('admin_token');
    const response = await axios.post(
        `${API_BASE_URL}/checkin/confirm`,
        {
            ma_dat_lich: maDatLich,
            benh_nhan_id: benhNhanId,
            ghi_chu_le_tan: ghiChu,
        },
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    return response.data;
};

/**
 * Lấy lịch sử check-in trong ngày
 */
export const getCheckInHistory = async (ngay?: string) => {
    const token = localStorage.getItem('admin_token');
    const response = await axios.get(`${API_BASE_URL}/checkin/history`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        params: { ngay },
    });
    return response.data;
};

/**
 * Xác thực QR code từ ảnh upload
 */
export const verifyQRCodeImage = async (imageFile: File) => {
    const token = localStorage.getItem('admin_token');
    const formData = new FormData();
    formData.append('qrImage', imageFile);

    const response = await axios.post(
        `${API_BASE_URL}/checkin/verify-qr-image`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'multipart/form-data',
            },
        }
    );
    return response.data;
};

export default {
    verifyQRCode,
    verifyQRCodeImage,
    confirmCheckIn,
    getCheckInHistory,
};
