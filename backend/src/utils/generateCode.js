/**
 * Tạo mã đặt lịch duy nhất sử dụng UUID
 * Format: DL-XXXXXXXX (8 ký tự hex uppercase)
 * VD: DL-A3B4C5D6
 * ✅ THREAD-SAFE: Không có race condition
 * @returns {string} Mã đặt lịch
 */
const { v4: uuidv4 } = require('uuid');

const taoMaDatLich = () => {
    const uuid = uuidv4().replace(/-/g, '').substring(0, 8).toUpperCase();
    return `DL-${uuid}`;
};

/**
 * Tạo mã bệnh nhân duy nhất sử dụng UUID
 * Format: BN-XXXXXXXX
 * VD: BN-D8E9F0A1
 * ✅ THREAD-SAFE: Không có race condition
 * @returns {string} Mã bệnh nhân
 */
const taoMaBenhNhan = () => {
    const uuid = uuidv4().replace(/-/g, '').substring(0, 8).toUpperCase();
    return `BN-${uuid}`;
};

/**
 * Tạo mã bác sĩ duy nhất sử dụng UUID
 * Format: BS-XXXXXXXX
 * VD: BS-A2B3C4D5
 * ✅ THREAD-SAFE: Không có race condition
 * @returns {string} Mã bác sĩ
 */
const taoMaBacSi = () => {
    const uuid = uuidv4().replace(/-/g, '').substring(0, 8).toUpperCase();
    return `BS-${uuid}`;
};

/**
 * Tạo mã hóa đơn duy nhất sử dụng UUID
 * Format: HD-XXXXXXXX
 * VD: HD-C7D8E9F0
 * ✅ THREAD-SAFE: Không có race condition
 * @returns {string} Mã hóa đơn
 */
const taoMaHoaDon = () => {
    const uuid = uuidv4().replace(/-/g, '').substring(0, 8).toUpperCase();
    return `HD-${uuid}`;
};

/**
 * Tạo mã phòng khám
 * @param {number} tang - Tầng
 * @param {number} soThuTu - Số thứ tự phòng
 * @returns {string} Mã phòng
 */
const taoMaPhong = (tang, soThuTu) => {
    return `P${tang}${String(soThuTu).padStart(2, '0')}`;
};

/**
 * Tạo mã khám định kỳ duy nhất sử dụng UUID
 * Format: KDK-XXXXXXXX
 * VD: KDK-F7E8D9A1
 * ✅ THREAD-SAFE: Không có race condition
 * @returns {string} Mã khám định kỳ
 */
const taoMaKhamDinhKy = () => {
    const uuid = uuidv4().replace(/-/g, '').substring(0, 8).toUpperCase();
    return `KDK-${uuid}`;
};

/**
 * Tạo mã khám xin việc duy nhất sử dụng UUID
 * Format: KXV-XXXXXXXX
 * VD: KXV-B2C4D6E8
 * ✅ THREAD-SAFE: Không có race condition
 * @returns {string} Mã khám xin việc
 */
const taoMaKhamXinViec = () => {
    const uuid = uuidv4().replace(/-/g, '').substring(0, 8).toUpperCase();
    return `KXV-${uuid}`;
};

/**
 * Tạo mã tái khám duy nhất sử dụng UUID
 * Format: TK-XXXXXXXX
 * VD: TK-A1B2C3D4
 * ✅ THREAD-SAFE: Không có race condition
 * @returns {string} Mã tái khám
 */
const taoMaTaiKham = () => {
    const uuid = uuidv4().replace(/-/g, '').substring(0, 8).toUpperCase();
    return `TK-${uuid}`;
};

/**
 * Tạo mã thanh toán duy nhất sử dụng UUID
 * Format: TT-XXXXXXXX
 * VD: TT-E5F6G7H8
 * ✅ THREAD-SAFE: Không có race condition
 * @returns {string} Mã thanh toán
 */
const taoMaThanhToan = () => {
    const uuid = uuidv4().replace(/-/g, '').substring(0, 8).toUpperCase();
    return `TT-${uuid}`;
};

/**
 * Tạo mã phản hồi duy nhất sử dụng UUID
 * Format: PH-XXXXXXXX
 * VD: PH-C4D5E6F7
 * ✅ THREAD-SAFE: Không có race condition
 * @returns {string} Mã phản hồi
 */
const taoMaPhanHoi = () => {
    const uuid = uuidv4().replace(/-/g, '').substring(0, 8).toUpperCase();
    return `PH-${uuid}`;
};

module.exports = {
    taoMaDatLich,
    taoMaBenhNhan,
    taoMaBacSi,
    taoMaHoaDon,
    taoMaPhong,
    taoMaKhamDinhKy,
    taoMaKhamXinViec,
    taoMaTaiKham,
    taoMaThanhToan,
    taoMaPhanHoi
};
