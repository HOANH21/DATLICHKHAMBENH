const { ChuyenKhoa } = require('../models');

// Lấy danh sách tất cả chuyên khoa
const layDanhSach = async (req, res) => {
    try {
        console.log('[API] Nhận request lấy danh sách chuyên khoa');

        const { loai_kham } = req.query; // Lọc theo loại: 'kham_benh', 'kham_suc_khoe', hoặc không lọc

        const whereCondition = { trang_thai: 'Hoạt động' };

        // Nếu có tham số loai_kham, lọc theo loại
        if (loai_kham) {
            if (loai_kham === 'kham_benh') {
                // Hiển thị chuyên khoa khám bệnh và chuyên khoa "tat_ca"
                whereCondition.loai_kham = ['kham_benh', 'tat_ca'];
            } else if (loai_kham === 'kham_suc_khoe') {
                // Hiển thị chuyên khoa khám sức khỏe và chuyên khoa "tat_ca"
                whereCondition.loai_kham = ['kham_suc_khoe', 'tat_ca'];
            }
            console.log(`[API] Lọc theo loại khám: ${loai_kham}`);
        }

        const chuyenKhoas = await ChuyenKhoa.findAll({
            where: whereCondition,
            order: [['thu_tu_hien_thi', 'ASC']],
            raw: true
        });

        console.log(`[API] Tìm thấy ${chuyenKhoas.length} chuyên khoa`);

        return res.status(200).json({
            success: true,
            data: chuyenKhoas
        });
    } catch (error) {
        console.error('[API] Lỗi lấy danh sách chuyên khoa:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách chuyên khoa',
            error: error.message
        });
    }
};

// Lấy chi tiết một chuyên khoa
const chiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const chuyenKhoa = await ChuyenKhoa.findByPk(id);

        if (!chuyenKhoa) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy chuyên khoa'
            });
        }

        return res.status(200).json({
            success: true,
            data: chuyenKhoa
        });
    } catch (error) {
        console.error('Lỗi lấy chi tiết chuyên khoa:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

module.exports = {
    layDanhSach,
    chiTiet
};
