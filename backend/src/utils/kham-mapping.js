// Mapping loại khám → chuyên khoa
// Giúp tự động xác định chuyên khoa khi chọn loại khám
// ✅ SỬ DỤNG TÊN thay vì ID để linh hoạt hơn

const LOAI_KHAM_TO_CHUYEN_KHOA_NAME = {
    // ========== KHÁM ĐỊNH KỲ ==========
    'Khám sức khỏe tổng quát': 'Nội Khoa Tổng Quát',
    'Khám tim mạch định kỳ': 'Tim Mạch',
    'Khám gan mật định kỳ': 'Gan Mật',
    'Khám tiểu đường định kỳ': 'Nội Tiết',
    'Khám phụ khoa định kỳ': 'Phụ Khoa',
    'Khám răng định kỳ': 'Răng Hàm Mặt',
    'Khám mắt định kỳ': 'Mắt',
    'Khám da liễu định kỳ': 'Da Liễu',
    'Khám xương khớp định kỳ': 'Cơ Xương Khớp',
    'Khám ung thư định kỳ': 'Ung Bướu',

    // ========== KHÁM XIN VIỆC ==========
    'Khám sức khỏe xin việc tổng quát': 'Nội Khoa Tổng Quát',
    'Khám sức khỏe lái xe': 'Giao Thông Vận Tải',
    'Khám sức khỏe xuất khẩu lao động': 'Nội Khoa Tổng Quát',
    'Khám sức khỏe ngành thực phẩm': 'Y Tế Công Cộng',
    'Khám sức khỏe công nhân': 'Nội Khoa Tổng Quát',
    'Khám sức khỏe giáo viên': 'Nội Khoa Tổng Quát',
    'Khám sức khỏe bảo vệ': 'Nội Khoa Tổng Quát',
};

// OLD - Để backward compatibility
const LOAI_KHAM_TO_CHUYEN_KHOA = {
    // ========== KHÁM ĐỊNH KỲ ==========
    'Khám sức khỏe tổng quát': 17,     // Nội Khoa Tổng Quát
    'Khám tim mạch định kỳ': 1,        // Tim Mạch
    'Khám gan mật định kỳ': 10,        // Gan Mật
    'Khám tiểu đường định kỳ': 11,     // Nội Tiết
    'Khám phụ khoa định kỳ': 12,       // Phụ Khoa
    'Khám răng định kỳ': 13,           // Răng Hàm Mặt
    'Khám mắt định kỳ': 8,             // Mắt
    'Khám da liễu định kỳ': 7,         // Da Liễu
    'Khám xương khớp định kỳ': 9,      // Cơ Xương Khớp
    'Khám ung thư định kỳ': 5,         // Ung Bướu

    // ========== KHÁM XIN VIỆC ==========
    'Khám sức khỏe xin việc tổng quát': 17,  // Nội Khoa Tổng Quát
    'Khám sức khỏe lái xe': 15,              // Giao Thông Vận Tải
    'Khám sức khỏe xuất khẩu lao động': 17,  // Nội Khoa Tổng Quát
    'Khám sức khỏe ngành thực phẩm': 16,     // Y Tế Công Cộng
    'Khám sức khỏe công nhân': 17,           // Nội Khoa Tổng Quát
    'Khám sức khỏe giáo viên': 17,           // Nội Khoa Tổng Quát
    'Khám sức khỏe bảo vệ': 17,              // Nội Khoa Tổng Quát
};

/**
 * Lấy ID chuyên khoa từ loại khám
 * @param {string} loaiKham - Tên loại khám
 * @returns {number} - ID chuyên khoa (mặc định 17 - Nội Khoa Tổng Quát)
 */
const getChuyenKhoaFromLoaiKham = (loaiKham) => {
    return LOAI_KHAM_TO_CHUYEN_KHOA[loaiKham] || 17; // Default: Nội Khoa Tổng Quát
};

/**
 * Kiểm tra loại khám có hợp lệ không
 * @param {string} loaiKham - Tên loại khám
 * @returns {boolean}
 */
const isValidLoaiKham = (loaiKham) => {
    return loaiKham in LOAI_KHAM_TO_CHUYEN_KHOA;
};

/**
 * Lấy danh sách tất cả loại khám định kỳ
 * @returns {string[]}
 */
const getLoaiKhamDinhKy = () => {
    return Object.keys(LOAI_KHAM_TO_CHUYEN_KHOA).filter(
        key => key.includes('định kỳ')
    );
};

/**
 * Lấy danh sách tất cả loại khám xin việc
 * @returns {string[]}
 */
const getLoaiKhamXinViec = () => {
    return Object.keys(LOAI_KHAM_TO_CHUYEN_KHOA).filter(
        key => key.includes('xin việc') || key.includes('lái xe') ||
            key.includes('xuất khẩu') || key.includes('thực phẩm') ||
            key.includes('công nhân') || key.includes('giáo viên') ||
            key.includes('bảo vệ')
    );
};

module.exports = {
    LOAI_KHAM_TO_CHUYEN_KHOA,
    LOAI_KHAM_TO_CHUYEN_KHOA_NAME,
    getChuyenKhoaFromLoaiKham,
    isValidLoaiKham,
    getLoaiKhamDinhKy,
    getLoaiKhamXinViec
};
