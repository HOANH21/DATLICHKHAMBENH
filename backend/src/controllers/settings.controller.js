const { CaiDat } = require('../models');

// Lấy tất cả cài đặt
exports.layTatCa = async (req, res) => {
    try {
        const settings = await CaiDat.findAll({
            attributes: ['khoa', 'gia_tri', 'mo_ta'],
            order: [['khoa', 'ASC']]
        });

        // Chuyển đổi từ array thành object để dễ sử dụng
        const settingsObject = {};
        settings.forEach(setting => {
            // Parse JSON nếu giá trị là JSON
            let value = setting.gia_tri;
            try {
                // Thử parse JSON cho các giá trị như array, object
                if (value.startsWith('[') || value.startsWith('{')) {
                    value = JSON.parse(value);
                } else if (value === 'true') {
                    value = true;
                } else if (value === 'false') {
                    value = false;
                } else if (!isNaN(value) && value !== '') {
                    value = Number(value);
                }
            } catch (e) {
                // Giữ nguyên giá trị string nếu không parse được
            }

            // Chuyển snake_case thành camelCase cho frontend
            const camelKey = setting.khoa.replace(/_([a-z])/g, (g) => g[1].toUpperCase());
            settingsObject[camelKey] = value;
        });

        res.json({
            success: true,
            data: settingsObject
        });
    } catch (error) {
        console.error('Lỗi lấy cài đặt:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy cài đặt'
        });
    }
};

// Lấy cài đặt theo khóa
exports.layTheoKhoa = async (req, res) => {
    try {
        const { khoa } = req.params;

        const setting = await CaiDat.findOne({
            where: { khoa },
            attributes: ['khoa', 'gia_tri', 'mo_ta']
        });

        if (!setting) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy cài đặt'
            });
        }

        // Parse giá trị
        let value = setting.gia_tri;
        try {
            if (value.startsWith('[') || value.startsWith('{')) {
                value = JSON.parse(value);
            } else if (value === 'true') {
                value = true;
            } else if (value === 'false') {
                value = false;
            } else if (!isNaN(value) && value !== '') {
                value = Number(value);
            }
        } catch (e) {
            // Giữ nguyên string
        }

        res.json({
            success: true,
            data: {
                khoa: setting.khoa,
                gia_tri: value,
                mo_ta: setting.mo_ta
            }
        });
    } catch (error) {
        console.error('Lỗi lấy cài đặt theo khóa:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy cài đặt'
        });
    }
};

// Cập nhật cài đặt (hàng loạt)
exports.capNhat = async (req, res) => {
    try {
        const { settings } = req.body;

        if (!settings || typeof settings !== 'object') {
            return res.status(400).json({
                success: false,
                message: 'Dữ liệu cài đặt không hợp lệ'
            });
        }

        // Chuyển đổi từ camelCase về snake_case và lưu từng cài đặt
        const updatePromises = [];

        for (const [key, value] of Object.entries(settings)) {
            // Chuyển camelCase thành snake_case
            const snakeKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();

            // Chuyển đổi giá trị thành string để lưu
            let stringValue;
            if (typeof value === 'object') {
                stringValue = JSON.stringify(value);
            } else if (typeof value === 'boolean') {
                stringValue = value ? 'true' : 'false';
            } else {
                stringValue = String(value);
            }

            // Upsert (update or insert)
            updatePromises.push(
                CaiDat.upsert({
                    khoa: snakeKey,
                    gia_tri: stringValue,
                    ngay_cap_nhat: new Date()
                })
            );
        }

        await Promise.all(updatePromises);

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

// Cập nhật một cài đặt đơn lẻ
exports.capNhatMot = async (req, res) => {
    try {
        const { khoa } = req.params;
        const { gia_tri, mo_ta } = req.body;

        if (gia_tri === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Giá trị cài đặt là bắt buộc'
            });
        }

        // Chuyển đổi giá trị
        let stringValue;
        if (typeof gia_tri === 'object') {
            stringValue = JSON.stringify(gia_tri);
        } else if (typeof gia_tri === 'boolean') {
            stringValue = gia_tri ? 'true' : 'false';
        } else {
            stringValue = String(gia_tri);
        }

        await CaiDat.upsert({
            khoa,
            gia_tri: stringValue,
            mo_ta: mo_ta || null,
            ngay_cap_nhat: new Date()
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
        const defaultSettings = {
            // Thông tin bệnh viện
            hospital_name: 'Bệnh viện Bình Dương',
            hospital_address: '123 Đường ABC, Phường XYZ, Thành phố Thủ Dầu Một, Bình Dương',
            hospital_phone: '0274 123 4567',
            hospital_email: 'info@benhvienbinhduong.vn',
            hospital_website: 'https://benhvienbinhduong.vn',

            // Cài đặt chung
            timezone: 'Asia/Ho_Chi_Minh',
            language: 'vi',
            date_format: 'DD/MM/YYYY',
            time_format: '24h',
            currency: 'VND',

            // Cấu hình đặt lịch
            appointment_duration: '30',
            max_advance_booking_days: '30',
            min_advance_booking_hours: '2',
            allow_cancellation: 'true',
            cancellation_hours: '24',

            // Thông báo
            enable_email_notification: 'true',
            enable_sms_notification: 'false',
            enable_push_notification: 'true',

            // Bảo mật
            session_timeout: '60',
            password_min_length: '8',
            password_require_special_char: 'true',
            max_login_attempts: '5',

            // Backup
            auto_backup: 'true',
            backup_frequency: 'daily',
            backup_time: '02:00'
        };

        const updatePromises = [];
        for (const [khoa, gia_tri] of Object.entries(defaultSettings)) {
            updatePromises.push(
                CaiDat.upsert({
                    khoa,
                    gia_tri,
                    ngay_cap_nhat: new Date()
                })
            );
        }

        await Promise.all(updatePromises);

        res.json({
            success: true,
            message: 'Đã reset về cài đặt mặc định'
        });
    } catch (error) {
        console.error('Lỗi reset cài đặt:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi reset cài đặt'
        });
    }
};
