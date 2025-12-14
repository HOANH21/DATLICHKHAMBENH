const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

/**
 * Tạo mã QR dạng Data URL (base64) để nhúng vào email
 * @param {Object} data - Dữ liệu để mã hóa thành QR
 * @returns {Promise<string>} - Data URL của QR code
 */
const generateQRCode = async (data) => {
    try {
        // Chuyển object thành JSON string
        const qrData = typeof data === 'string' ? data : JSON.stringify(data);

        // Tạo QR code dạng Data URL (base64)
        const qrCodeDataURL = await QRCode.toDataURL(qrData, {
            errorCorrectionLevel: 'H', // High error correction
            type: 'image/png',
            quality: 0.95,
            margin: 1,
            width: 300, // Kích thước QR code
            color: {
                dark: '#000000',  // Màu đen cho QR
                light: '#FFFFFF'  // Màu trắng cho nền
            }
        });

        return qrCodeDataURL;
    } catch (error) {
        console.error('❌ Lỗi tạo QR code:', error);
        throw error;
    }
};

/**
 * Tạo mã QR và lưu thành file PNG
 * @param {Object} data - Dữ liệu để mã hóa thành QR
 * @param {string} filename - Tên file (không cần đuôi .png)
 * @returns {Promise<string>} - Đường dẫn file đã lưu
 */
const generateQRCodeFile = async (data, filename) => {
    try {
        const qrData = typeof data === 'string' ? data : JSON.stringify(data);

        // Tạo thư mục temp/qrcodes nếu chưa có
        const qrDir = path.join(__dirname, '../../temp/qrcodes');
        if (!fs.existsSync(qrDir)) {
            fs.mkdirSync(qrDir, { recursive: true });
        }

        const filePath = path.join(qrDir, `${filename}.png`);

        // Tạo QR code và lưu file
        await QRCode.toFile(filePath, qrData, {
            errorCorrectionLevel: 'H',
            type: 'png',
            quality: 0.95,
            margin: 1,
            width: 300,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            }
        });

        return filePath;
    } catch (error) {
        console.error('❌ Lỗi tạo QR code file:', error);
        throw error;
    }
};/**
 * Tạo dữ liệu QR cho lịch khám
 * @param {Object} lichKham - Thông tin lịch khám
 * @returns {Object} - Dữ liệu để mã hóa
 */
const createAppointmentQRData = (lichKham) => {
    return {
        type: 'APPOINTMENT', // Loại QR
        id: lichKham.id,
        maDatLich: lichKham.maDatLich,
        hoTenBenhNhan: lichKham.hoTenBenhNhan,
        ngayKham: lichKham.ngayKham,
        gioKham: lichKham.gioKham,
        bacSi: lichKham.hoTenBacSi,
        timestamp: new Date().toISOString() // Thời gian tạo QR
    };
};

module.exports = {
    generateQRCode,
    generateQRCodeFile,
    createAppointmentQRData
};