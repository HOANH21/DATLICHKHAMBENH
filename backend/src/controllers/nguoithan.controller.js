const { NguoiThan } = require('../models');

// Lấy danh sách người thân của người dùng
exports.layDanhSach = async (req, res) => {
    try {
        const nguoi_dung_id = req.user?.id || req.nguoiDung?.id;

        if (!nguoi_dung_id) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        const danhSach = await NguoiThan.findAll({
            where: {
                nguoi_dung_id,
                trang_thai: 'Hoạt động'
            },
            order: [['created_at', 'DESC']]
        });

        return res.status(200).json({
            success: true,
            data: danhSach
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách người thân:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Thêm người thân mới
exports.themMoi = async (req, res) => {
    try {
        const nguoi_dung_id = req.user?.id || req.nguoiDung?.id;

        if (!nguoi_dung_id) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        const {
            ho_ten,
            ngay_sinh,
            gioi_tinh,
            so_dien_thoai,
            dia_chi,
            cccd,
            quan_he,
            ghi_chu
        } = req.body;

        // Validation
        if (!ho_ten || !quan_he) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập đầy đủ họ tên và quan hệ'
            });
        }

        const nguoiThan = await NguoiThan.create({
            nguoi_dung_id,
            ho_ten,
            ngay_sinh: ngay_sinh || null,
            gioi_tinh: gioi_tinh || 'Khác',
            so_dien_thoai: so_dien_thoai || null,
            dia_chi: dia_chi || null,
            cccd: cccd || null,
            quan_he,
            ghi_chu: ghi_chu || null,
            trang_thai: 'Hoạt động'
        });

        return res.status(201).json({
            success: true,
            message: 'Thêm người thân thành công',
            data: nguoiThan
        });
    } catch (error) {
        console.error('Lỗi thêm người thân:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Cập nhật thông tin người thân
exports.capNhat = async (req, res) => {
    try {
        const nguoi_dung_id = req.user?.id || req.nguoiDung?.id;
        const { id } = req.params;

        if (!nguoi_dung_id) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Kiểm tra người thân có thuộc về người dùng không
        const nguoiThan = await NguoiThan.findOne({
            where: {
                id,
                nguoi_dung_id,
                trang_thai: 'Hoạt động'
            }
        });

        if (!nguoiThan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người thân'
            });
        }

        const {
            ho_ten,
            ngay_sinh,
            gioi_tinh,
            so_dien_thoai,
            dia_chi,
            cccd,
            quan_he,
            ghi_chu
        } = req.body;

        await nguoiThan.update({
            ho_ten: ho_ten || nguoiThan.ho_ten,
            ngay_sinh: ngay_sinh !== undefined ? ngay_sinh : nguoiThan.ngay_sinh,
            gioi_tinh: gioi_tinh || nguoiThan.gioi_tinh,
            so_dien_thoai: so_dien_thoai !== undefined ? so_dien_thoai : nguoiThan.so_dien_thoai,
            dia_chi: dia_chi !== undefined ? dia_chi : nguoiThan.dia_chi,
            cccd: cccd !== undefined ? cccd : nguoiThan.cccd,
            quan_he: quan_he || nguoiThan.quan_he,
            ghi_chu: ghi_chu !== undefined ? ghi_chu : nguoiThan.ghi_chu
        });

        return res.status(200).json({
            success: true,
            message: 'Cập nhật thông tin người thân thành công',
            data: nguoiThan
        });
    } catch (error) {
        console.error('Lỗi cập nhật người thân:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Xóa người thân (soft delete)
exports.xoa = async (req, res) => {
    try {
        const nguoi_dung_id = req.user?.id || req.nguoiDung?.id;
        const { id } = req.params;

        if (!nguoi_dung_id) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Kiểm tra người thân có thuộc về người dùng không
        const nguoiThan = await NguoiThan.findOne({
            where: {
                id,
                nguoi_dung_id,
                trang_thai: 'Hoạt động'
            }
        });

        if (!nguoiThan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người thân'
            });
        }

        // Soft delete
        await nguoiThan.update({ trang_thai: 'Đã xóa' });

        return res.status(200).json({
            success: true,
            message: 'Xóa người thân thành công'
        });
    } catch (error) {
        console.error('Lỗi xóa người thân:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Lấy thông tin chi tiết 1 người thân
exports.layChiTiet = async (req, res) => {
    try {
        const nguoi_dung_id = req.user?.id || req.nguoiDung?.id;
        const { id } = req.params;

        if (!nguoi_dung_id) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        const nguoiThan = await NguoiThan.findOne({
            where: {
                id,
                nguoi_dung_id,
                trang_thai: 'Hoạt động'
            }
        });

        if (!nguoiThan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người thân'
            });
        }

        return res.status(200).json({
            success: true,
            data: nguoiThan
        });
    } catch (error) {
        console.error('Lỗi lấy thông tin người thân:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};
