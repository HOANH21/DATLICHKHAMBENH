const { CaiDatHeThong } = require('../models');

// Lấy tất cả cài đặt (nhóm theo nhóm)
exports.layTatCa = async (req, res) => {
    try {
        const settings = await CaiDatHeThong.findAll({
            order: [['nhom', 'ASC'], ['khoa', 'ASC']]
        });

        // Nhóm theo nhóm cài đặt
        const grouped = {};
        settings.forEach(setting => {
            const nhom = setting.nhom || 'other';
            if (!grouped[nhom]) {
                grouped[nhom] = {};
            }

            // Convert giá trị theo loại dữ liệu
            let giaTriConverted = setting.gia_tri;
            if (setting.loai_du_lieu === 'number') {
                giaTriConverted = parseFloat(setting.gia_tri) || 0;
            } else if (setting.loai_du_lieu === 'boolean') {
                giaTriConverted = setting.gia_tri === 'true' || setting.gia_tri === '1';
            } else if (setting.loai_du_lieu === 'json') {
                try {
                    giaTriConverted = JSON.parse(setting.gia_tri);
                } catch (e) {
                    giaTriConverted = setting.gia_tri;
                }
            }

            grouped[nhom][setting.khoa] = giaTriConverted;
        });

        res.json({
            success: true,
            data: grouped
        });
    } catch (error) {
        console.error('Lỗi lấy cài đặt:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy cài đặt'
        });
    }
};

// Lấy cài đặt theo nhóm
exports.layTheoNhom = async (req, res) => {
    try {
        const { nhom } = req.params;

        const settings = await CaiDatHeThong.findAll({
            where: { nhom },
            order: [['khoa', 'ASC']]
        });

        const result = {};
        settings.forEach(setting => {
            let giaTriConverted = setting.gia_tri;
            if (setting.loai_du_lieu === 'number') {
                giaTriConverted = parseFloat(setting.gia_tri) || 0;
            } else if (setting.loai_du_lieu === 'boolean') {
                giaTriConverted = setting.gia_tri === 'true' || setting.gia_tri === '1';
            } else if (setting.loai_du_lieu === 'json') {
                try {
                    giaTriConverted = JSON.parse(setting.gia_tri);
                } catch (e) {
                    giaTriConverted = setting.gia_tri;
                }
            }
            result[setting.khoa] = giaTriConverted;
        });

        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Lỗi lấy cài đặt theo nhóm:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy cài đặt'
        });
    }
};

// Lấy một cài đặt cụ thể
exports.layMotCaiDat = async (req, res) => {
    try {
        const { khoa } = req.params;

        const setting = await CaiDatHeThong.findOne({
            where: { khoa }
        });

        if (!setting) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy cài đặt'
            });
        }

        let giaTriConverted = setting.gia_tri;
        if (setting.loai_du_lieu === 'number') {
            giaTriConverted = parseFloat(setting.gia_tri) || 0;
        } else if (setting.loai_du_lieu === 'boolean') {
            giaTriConverted = setting.gia_tri === 'true' || setting.gia_tri === '1';
        } else if (setting.loai_du_lieu === 'json') {
            try {
                giaTriConverted = JSON.parse(setting.gia_tri);
            } catch (e) {
                giaTriConverted = setting.gia_tri;
            }
        }

        res.json({
            success: true,
            data: giaTriConverted
        });
    } catch (error) {
        console.error('Lỗi lấy cài đặt:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy cài đặt'
        });
    }
};

// Cập nhật cài đặt (bulk update)
exports.capNhat = async (req, res) => {
    try {
        const settings = req.body; // Object { khoa: gia_tri }

        if (!settings || typeof settings !== 'object') {
            return res.status(400).json({
                success: false,
                message: 'Dữ liệu không hợp lệ'
            });
        }

        // Cập nhật từng cài đặt
        const promises = Object.keys(settings).map(async (khoa) => {
            let giaTriLuu = settings[khoa];

            // Convert về string để lưu
            if (typeof giaTriLuu === 'boolean') {
                giaTriLuu = giaTriLuu ? 'true' : 'false';
            } else if (typeof giaTriLuu === 'number') {
                giaTriLuu = giaTriLuu.toString();
            } else if (typeof giaTriLuu === 'object') {
                giaTriLuu = JSON.stringify(giaTriLuu);
            }

            return CaiDatHeThong.upsert({
                khoa,
                gia_tri: giaTriLuu
            });
        });

        await Promise.all(promises);

        res.json({
            success: true,
            message: 'Cập nhật cài đặt thành công'
        });
    } catch (error) {
        console.error('Lỗi cập nhật cài đặt:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi cập nhật cài đặt'
        });
    }
};

// Cập nhật một cài đặt
exports.capNhatMot = async (req, res) => {
    try {
        const { khoa } = req.params;
        const { gia_tri } = req.body;

        let giaTriLuu = gia_tri;

        // Convert về string để lưu
        if (typeof giaTriLuu === 'boolean') {
            giaTriLuu = giaTriLuu ? 'true' : 'false';
        } else if (typeof giaTriLuu === 'number') {
            giaTriLuu = giaTriLuu.toString();
        } else if (typeof giaTriLuu === 'object') {
            giaTriLuu = JSON.stringify(giaTriLuu);
        }

        await CaiDatHeThong.upsert({
            khoa,
            gia_tri: giaTriLuu
        });

        res.json({
            success: true,
            message: 'Cập nhật cài đặt thành công'
        });
    } catch (error) {
        console.error('Lỗi cập nhật cài đặt:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi cập nhật cài đặt'
        });
    }
};

// Reset về mặc định
exports.resetMacDinh = async (req, res) => {
    try {
        // Xóa tất cả cài đặt hiện tại
        await CaiDatHeThong.destroy({ where: {} });

        // Chạy lại migration để insert dữ liệu mặc định
        // (Trong thực tế nên dùng seeder hoặc file SQL)

        res.json({
            success: true,
            message: 'Đã reset cài đặt về mặc định. Vui lòng chạy lại migration.'
        });
    } catch (error) {
        console.error('Lỗi reset cài đặt:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi reset cài đặt'
        });
    }
};
