const { LichLamViec, BacSi, NguoiDung, ChuyenKhoa, PhongKham } = require('../models');
const { Op, Sequelize } = require('sequelize');

// Lấy danh sách lịch làm việc
exports.layDanhSach = async (req, res) => {
    try {
        const {
            bac_si_id,
            phong_kham_id,
            chuyen_khoa_id,
            tu_ngay,
            den_ngay,
            ngay,
            thu,
            page = 1,
            limit = 20
        } = req.query;

        let whereCondition = {};
        let bacSiWhere = {};

        if (bac_si_id) {
            whereCondition.bac_si_id = bac_si_id;
        }

        if (phong_kham_id) {
            whereCondition.phong_kham_id = phong_kham_id;
        }

        if (chuyen_khoa_id) {
            bacSiWhere.chuyen_khoa_id = chuyen_khoa_id;
        }

        if (ngay) {
            whereCondition.ngay_lam_viec = new Date(ngay);
        } else if (tu_ngay && den_ngay) {
            whereCondition.ngay_lam_viec = {
                [Op.between]: [new Date(tu_ngay), new Date(den_ngay)]
            };
        }

        // Filter theo thứ trong tuần (JavaScript: 0=CN, 1=T2, 2=T3,..., 6=T7)
        // MySQL DAYOFWEEK: 1=CN, 2=T2, 3=T3,..., 7=T7
        // Chuyển đổi: jsDay = mysqlDay - 1
        if (thu !== undefined && thu !== '') {
            const jsDay = parseInt(thu); // 0-6
            const mysqlDay = jsDay + 1; // 1-7
            whereCondition[Op.and] = Sequelize.where(
                Sequelize.fn('DAYOFWEEK', Sequelize.col('ngay_lam_viec')),
                mysqlDay
            );
        }

        const offset = (parseInt(page) - 1) * parseInt(limit);

        const { count, rows } = await LichLamViec.findAndCountAll({
            where: whereCondition,
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    where: Object.keys(bacSiWhere).length > 0 ? bacSiWhere : undefined,
                    required: Object.keys(bacSiWhere).length > 0, // INNER JOIN if filtering by specialty
                    attributes: ['id', 'ma_bac_si', 'hoc_vi', 'chuyen_khoa_id'],
                    include: [
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa',
                            required: false,
                            attributes: ['ten_chuyen_khoa']
                        },
                        {
                            model: NguoiDung,
                            as: 'nguoiDung',
                            required: false,
                            attributes: ['ho_ten', 'email', 'so_dien_thoai']
                        }
                    ]
                },
                {
                    model: PhongKham,
                    as: 'phongKham',
                    required: false,
                    attributes: ['id', 'ma_phong', 'ten_phong', 'tang', 'trang_thai']
                }
            ],
            limit: parseInt(limit),
            offset: offset,
            order: [['ngay_lam_viec', 'ASC'], ['gio_bat_dau', 'ASC']]
        });

        res.json({
            success: true,
            data: {
                lichlamviecs: rows,
                pagination: {
                    current_page: parseInt(page),
                    total_pages: Math.ceil(count / parseInt(limit)),
                    total_items: count,
                    items_per_page: parseInt(limit)
                }
            }
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách lịch làm việc:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách lịch làm việc',
            error: error.message
        });
    }
};

// Lấy lịch làm việc theo bác sĩ
exports.layLichTheoBacSi = async (req, res) => {
    try {
        const { bac_si_id } = req.params;
        const { tu_ngay, den_ngay } = req.query;

        let whereCondition = { bac_si_id };

        if (tu_ngay && den_ngay) {
            whereCondition.ngay_lam_viec = {
                [Op.between]: [new Date(tu_ngay), new Date(den_ngay)]
            };
        } else {
            // Mặc định lấy lịch 7 ngày tới
            const today = new Date();
            const nextWeek = new Date();
            nextWeek.setDate(today.getDate() + 7);
            whereCondition.ngay_lam_viec = {
                [Op.between]: [today, nextWeek]
            };
        }

        const lichLamViec = await LichLamViec.findAll({
            where: whereCondition,
            include: [
                {
                    model: PhongKham,
                    as: 'phongKham',
                    attributes: ['id', 'ten_phong', 'vi_tri']
                }
            ],
            order: [['ngay_lam_viec', 'ASC'], ['gio_bat_dau', 'ASC']]
        });

        res.json({
            success: true,
            data: { lichlamviecs: lichLamViec }
        });
    } catch (error) {
        console.error('Lỗi lấy lịch làm việc theo bác sĩ:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy lịch làm việc theo bác sĩ',
            error: error.message
        });
    }
};

// Lấy chi tiết lịch làm việc
exports.layChiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const lichLamViec = await LichLamViec.findByPk(id, {
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['id', 'ho_ten', 'chuyen_khoa_id'],
                    include: [
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa',
                            attributes: ['ten_chuyen_khoa']
                        }
                    ]
                },
                {
                    model: PhongKham,
                    as: 'phongKham',
                    attributes: ['id', 'ten_phong', 'vi_tri']
                }
            ]
        });

        if (!lichLamViec) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch làm việc'
            });
        }

        res.json({
            success: true,
            data: { lichlamviec: lichLamViec }
        });
    } catch (error) {
        console.error('Lỗi lấy chi tiết lịch làm việc:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy chi tiết lịch làm việc',
            error: error.message
        });
    }
};

// Tạo lịch làm việc mới
exports.taoMoi = async (req, res) => {
    try {
        const { bac_si_id, phong_kham_id, ngay, thu, gio_bat_dau, gio_ket_thuc, ghi_chu } = req.body;

        // Validate
        if (!bac_si_id || !phong_kham_id || !ngay || !gio_bat_dau || !gio_ket_thuc) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp đầy đủ thông tin'
            });
        }

        // Kiểm tra bác sĩ tồn tại
        const bacSi = await BacSi.findByPk(bac_si_id);
        if (!bacSi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy bác sĩ'
            });
        }

        // Kiểm tra phòng khám tồn tại
        const phongKham = await PhongKham.findByPk(phong_kham_id);
        if (!phongKham) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phòng khám'
            });
        }

        // Kiểm tra trùng lịch
        const trungLich = await LichLamViec.findOne({
            where: {
                bac_si_id,
                ngay,
                [Op.or]: [
                    {
                        gio_bat_dau: {
                            [Op.between]: [gio_bat_dau, gio_ket_thuc]
                        }
                    },
                    {
                        gio_ket_thuc: {
                            [Op.between]: [gio_bat_dau, gio_ket_thuc]
                        }
                    }
                ]
            }
        });

        if (trungLich) {
            return res.status(400).json({
                success: false,
                message: 'Bác sĩ đã có lịch làm việc trong khung giờ này'
            });
        }

        const lichLamViec = await LichLamViec.create({
            bac_si_id,
            phong_kham_id,
            ngay,
            thu: thu || new Date(ngay).getDay(),
            gio_bat_dau,
            gio_ket_thuc,
            ghi_chu: ghi_chu || ''
        });

        const lichLamViecWithDetails = await LichLamViec.findByPk(lichLamViec.id, {
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['id', 'ho_ten']
                },
                {
                    model: PhongKham,
                    as: 'phongKham',
                    attributes: ['id', 'ten_phong']
                }
            ]
        });

        res.status(201).json({
            success: true,
            message: 'Tạo lịch làm việc thành công',
            data: { lichlamviec: lichLamViecWithDetails }
        });
    } catch (error) {
        console.error('Lỗi tạo lịch làm việc:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tạo lịch làm việc',
            error: error.message
        });
    }
};

// Cập nhật lịch làm việc
exports.capNhat = async (req, res) => {
    try {
        const { id } = req.params;
        const { phong_kham_id, ngay, thu, gio_bat_dau, gio_ket_thuc, ghi_chu } = req.body;

        const lichLamViec = await LichLamViec.findByPk(id);

        if (!lichLamViec) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch làm việc'
            });
        }

        // Kiểm tra trùng lịch (nếu thay đổi thời gian)
        if (ngay && gio_bat_dau && gio_ket_thuc) {
            const trungLich = await LichLamViec.findOne({
                where: {
                    id: { [Op.ne]: id },
                    bac_si_id: lichLamViec.bac_si_id,
                    ngay: ngay || lichLamViec.ngay,
                    [Op.or]: [
                        {
                            gio_bat_dau: {
                                [Op.between]: [gio_bat_dau, gio_ket_thuc]
                            }
                        },
                        {
                            gio_ket_thuc: {
                                [Op.between]: [gio_bat_dau, gio_ket_thuc]
                            }
                        }
                    ]
                }
            });

            if (trungLich) {
                return res.status(400).json({
                    success: false,
                    message: 'Bác sĩ đã có lịch làm việc trong khung giờ này'
                });
            }
        }

        await lichLamViec.update({
            phong_kham_id: phong_kham_id || lichLamViec.phong_kham_id,
            ngay: ngay || lichLamViec.ngay,
            thu: thu || lichLamViec.thu,
            gio_bat_dau: gio_bat_dau || lichLamViec.gio_bat_dau,
            gio_ket_thuc: gio_ket_thuc || lichLamViec.gio_ket_thuc,
            ghi_chu: ghi_chu !== undefined ? ghi_chu : lichLamViec.ghi_chu
        });

        const lichLamViecUpdated = await LichLamViec.findByPk(id, {
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['id', 'ho_ten']
                },
                {
                    model: PhongKham,
                    as: 'phongKham',
                    attributes: ['id', 'ten_phong']
                }
            ]
        });

        res.json({
            success: true,
            message: 'Cập nhật lịch làm việc thành công',
            data: { lichlamviec: lichLamViecUpdated }
        });
    } catch (error) {
        console.error('Lỗi cập nhật lịch làm việc:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi cập nhật lịch làm việc',
            error: error.message
        });
    }
};

// Xóa lịch làm việc
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        const lichLamViec = await LichLamViec.findByPk(id);

        if (!lichLamViec) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch làm việc'
            });
        }

        await lichLamViec.destroy();

        res.json({
            success: true,
            message: 'Xóa lịch làm việc thành công'
        });
    } catch (error) {
        console.error('Lỗi xóa lịch làm việc:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi xóa lịch làm việc',
            error: error.message
        });
    }
};

// Tạo lịch làm việc hàng loạt
exports.taoHangLoat = async (req, res) => {
    try {
        const { bac_si_id, phong_kham_id, tu_ngay, den_ngay, cac_thu, gio_bat_dau, gio_ket_thuc, ghi_chu } = req.body;

        // Validate
        if (!bac_si_id || !phong_kham_id || !tu_ngay || !den_ngay || !cac_thu || !gio_bat_dau || !gio_ket_thuc) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp đầy đủ thông tin'
            });
        }

        const startDate = new Date(tu_ngay);
        const endDate = new Date(den_ngay);
        const lichLamViecList = [];

        // Tạo lịch cho mỗi ngày
        for (let date = new Date(startDate); date <= endDate; date.setDate(date.getDate() + 1)) {
            const dayOfWeek = date.getDay();

            // Kiểm tra xem ngày này có trong danh sách các thứ không
            if (cac_thu.includes(dayOfWeek)) {
                // Kiểm tra trùng lịch
                const trungLich = await LichLamViec.findOne({
                    where: {
                        bac_si_id,
                        ngay: new Date(date),
                        [Op.or]: [
                            {
                                gio_bat_dau: {
                                    [Op.between]: [gio_bat_dau, gio_ket_thuc]
                                }
                            },
                            {
                                gio_ket_thuc: {
                                    [Op.between]: [gio_bat_dau, gio_ket_thuc]
                                }
                            }
                        ]
                    }
                });

                if (!trungLich) {
                    lichLamViecList.push({
                        bac_si_id,
                        phong_kham_id,
                        ngay: new Date(date),
                        thu: dayOfWeek,
                        gio_bat_dau,
                        gio_ket_thuc,
                        ghi_chu: ghi_chu || ''
                    });
                }
            }
        }

        if (lichLamViecList.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Không có lịch làm việc nào được tạo (có thể bị trùng lịch)'
            });
        }

        await LichLamViec.bulkCreate(lichLamViecList);

        res.status(201).json({
            success: true,
            message: `Tạo thành công ${lichLamViecList.length} lịch làm việc`,
            data: { so_luong: lichLamViecList.length }
        });
    } catch (error) {
        console.error('Lỗi tạo lịch làm việc hàng loạt:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tạo lịch làm việc hàng loạt',
            error: error.message
        });
    }
};

module.exports = exports;
