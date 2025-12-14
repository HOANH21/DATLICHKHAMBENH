const jwt = require('jsonwebtoken');
const { NguoiDung, VaiTro, BenhNhan, BacSi } = require('../models');

// Xác thực token
const verifyToken = async (req, res, next) => {
    try {
        console.log('🔐 Middleware auth - URL:', req.method, req.originalUrl);
        const token = req.headers.authorization?.split(' ')[1];
        console.log('🔑 Token:', token ? 'Có' : 'Không có');

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Không tìm thấy token xác thực'
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log('✅ Token decoded:', decoded.id);

        const nguoiDung = await NguoiDung.findOne({
            where: { id: decoded.id, trang_thai: 'Hoạt động' },
            include: [
                {
                    model: VaiTro,
                    as: 'vaiTro'
                },
                {
                    model: BenhNhan,
                    as: 'benhNhan'
                },
                {
                    model: BacSi,
                    as: 'bacSi'
                }
            ],
            attributes: { exclude: ['mat_khau'] }
        });

        console.log('👤 Người dùng:', nguoiDung?.ho_ten, '- Vai trò:', nguoiDung?.vaiTro?.ten_vai_tro);

        if (!nguoiDung) {
            return res.status(401).json({
                success: false,
                message: 'Người dùng không tồn tại hoặc đã bị khóa'
            });
        }

        // Tạo đối tượng user với thông tin cần thiết
        req.user = {
            id: nguoiDung.id,
            vai_tro: nguoiDung.vaiTro?.ten_vai_tro,
            // Ưu tiên lấy chuyen_khoa_id từ nguoidung (cho Trưởng khoa), nếu không có thì lấy từ bacsi
            chuyen_khoa_id: nguoiDung.chuyen_khoa_id || nguoiDung.bacSi?.chuyen_khoa_id || null
        };

        req.nguoiDung = nguoiDung;
        console.log('✅ Auth success - Next()');
        next();
    } catch (error) {
        console.error('❌ Auth error:', error.message);
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Token đã hết hạn'
            });
        }

        return res.status(401).json({
            success: false,
            message: 'Token không hợp lệ'
        });
    }
};

// Export với tên khác để tương thích
module.exports = {
    verifyToken,
    authenticateToken: verifyToken
};
