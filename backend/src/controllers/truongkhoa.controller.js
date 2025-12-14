const { BacSi, NguoiDung, ChuyenKhoa, DichVu, DatLich, BenhNhan, ThanhToan, LichLamViec } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/db');

// =====================================================
// QUẢN LÝ BÁC SĨ
// =====================================================

// Lấy danh sách bác sĩ theo chuyên khoa của trưởng khoa
exports.getDoctorsByDepartment = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user; // Lấy từ thông tin đăng nhập

        console.log('🔍 Get Doctors - User:', req.user);
        console.log('🔍 Get Doctors - ChuyenKhoaId:', chuyen_khoa_id);

        const doctors = await BacSi.findAll({
            where: { chuyen_khoa_id },
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai', 'ngay_sinh', 'gioi_tinh', 'dia_chi', 'avatar', 'trang_thai']
                },
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa']
                }
            ],
            order: [['ngay_tao', 'DESC']]
        });

        console.log('📊 Found doctors:', doctors.length);

        res.json({
            success: true,
            data: doctors
        });
    } catch (error) {
        console.error('Error getting doctors:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách bác sĩ',
            error: error.message
        });
    }
};

// Lấy thống kê bác sĩ
exports.getDoctorStatistics = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user;

        const stats = await BacSi.findAll({
            where: { chuyen_khoa_id },
            attributes: [
                'trang_thai',
                [sequelize.fn('COUNT', sequelize.col('id')), 'count']
            ],
            group: ['trang_thai']
        });

        const totalDoctors = await BacSi.count({ where: { chuyen_khoa_id } });

        const avgRating = await BacSi.findOne({
            where: { chuyen_khoa_id },
            attributes: [
                [sequelize.fn('AVG', sequelize.col('danh_gia_trung_binh')), 'avg_rating'],
                [sequelize.fn('SUM', sequelize.col('so_luot_danh_gia')), 'total_reviews']
            ]
        });

        res.json({
            success: true,
            data: {
                total: totalDoctors,
                by_status: stats,
                avg_rating: avgRating?.dataValues.avg_rating || 0,
                total_reviews: avgRating?.dataValues.total_reviews || 0
            }
        });
    } catch (error) {
        console.error('Error getting doctor statistics:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy thống kê bác sĩ',
            error: error.message
        });
    }
};

// Cập nhật thông tin bác sĩ
exports.updateDoctor = async (req, res) => {
    try {
        const { id } = req.params;
        const { chuyen_khoa_id } = req.user;
        const updateData = req.body;

        // Kiểm tra bác sĩ có thuộc chuyên khoa của trưởng khoa không
        const doctor = await BacSi.findOne({
            where: { id, chuyen_khoa_id }
        });

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy bác sĩ hoặc bác sĩ không thuộc chuyên khoa của bạn'
            });
        }

        // ✅ KIỂM TRA LỊCH HẸN KHI CHUYỂN SANG NGHỈ PHÉP
        let lichHenCanXuLy = [];
        if (updateData.trang_thai === 'Nghỉ phép' && doctor.trang_thai !== 'Nghỉ phép') {
            // Lấy lịch hẹn trong tương lai của bác sĩ
            const today = new Date().toISOString().split('T')[0];
            lichHenCanXuLy = await DatLich.findAll({
                where: {
                    bac_si_id: id,
                    ngay_kham: { [Op.gte]: today },
                    trang_thai: { [Op.notIn]: ['Đã hủy', 'Không đến', 'Hoàn thành'] }
                },
                include: [{
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'so_dien_thoai', 'email']
                    }]
                }],
                order: [['ngay_kham', 'ASC'], ['gio_kham', 'ASC']]
            });

            // Cập nhật lịch làm việc sang Nghỉ phép
            await LichLamViec.update(
                { trang_thai: 'Nghỉ phép' },
                {
                    where: {
                        bac_si_id: id,
                        ngay_lam_viec: { [Op.gte]: today }
                    }
                }
            );
        }

        // ✅ KHÔI PHỤC LỊCH LÀM VIỆC KHI QUAY LẠI LÀM VIỆC
        if (updateData.trang_thai === 'Đang làm việc' && doctor.trang_thai === 'Nghỉ phép') {
            await LichLamViec.update(
                { trang_thai: 'Đang làm việc' },
                {
                    where: {
                        bac_si_id: id,
                        ngay_lam_viec: { [Op.gte]: new Date().toISOString().split('T')[0] }
                    }
                }
            );
        }

        await doctor.update(updateData);

        const updatedDoctor = await BacSi.findByPk(id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai', 'trang_thai']
                },
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa']
                }
            ]
        });

        res.json({
            success: true,
            message: 'Cập nhật thông tin bác sĩ thành công',
            data: updatedDoctor,
            warning: lichHenCanXuLy.length > 0 ? {
                so_lich_hen: lichHenCanXuLy.length,
                message: `Có ${lichHenCanXuLy.length} lịch hẹn cần xử lý`,
                lich_hen: lichHenCanXuLy.map(lich => ({
                    ma_dat_lich: lich.ma_dat_lich,
                    benh_nhan: lich.benhNhan?.nguoiDung?.ho_ten || 'Không rõ',
                    ngay_kham: lich.ngay_kham,
                    gio_kham: lich.gio_kham,
                    so_dien_thoai: lich.benhNhan?.nguoiDung?.so_dien_thoai
                }))
            } : null
        });
    } catch (error) {
        console.error('Error updating doctor:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi cập nhật thông tin bác sĩ',
            error: error.message
        });
    }
};

// =====================================================
// QUẢN LÝ CHUYÊN KHOA
// =====================================================

// Lấy thông tin chuyên khoa của trưởng khoa
exports.getDepartmentInfo = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user;

        console.log('=== getDepartmentInfo ===');
        console.log('req.user:', req.user);
        console.log('chuyen_khoa_id:', chuyen_khoa_id);

        const department = await ChuyenKhoa.findByPk(chuyen_khoa_id, {
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'email', 'so_dien_thoai']
                    }]
                },
                {
                    model: DichVu,
                    as: 'dichVu'
                }
            ]
        });

        console.log('department found:', department ? 'YES' : 'NO');
        if (department) {
            console.log('department.id:', department.id);
            console.log('department.ten_chuyen_khoa:', department.ten_chuyen_khoa);
        }

        if (!department) {
            console.log('❌ Không tìm thấy chuyên khoa với ID:', chuyen_khoa_id);
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin chuyên khoa'
            });
        }

        console.log('✅ Trả về dữ liệu chuyên khoa');
        res.json({
            success: true,
            data: department
        });
    } catch (error) {
        console.error('Error getting department info:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy thông tin chuyên khoa',
            error: error.message
        });
    }
};

// Cập nhật thông tin chuyên khoa
exports.updateDepartment = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user;
        const { mo_ta, thu_tu_hien_thi } = req.body;

        const department = await ChuyenKhoa.findByPk(chuyen_khoa_id);

        if (!department) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy chuyên khoa'
            });
        }

        await department.update({
            mo_ta: mo_ta || department.mo_ta,
            thu_tu_hien_thi: thu_tu_hien_thi || department.thu_tu_hien_thi
        });

        res.json({
            success: true,
            message: 'Cập nhật thông tin chuyên khoa thành công',
            data: department
        });
    } catch (error) {
        console.error('Error updating department:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi cập nhật thông tin chuyên khoa',
            error: error.message
        });
    }
};

// Lấy tất cả chuyên khoa (cho trưởng khoa xem toàn bộ)
exports.getAllDepartments = async (req, res) => {
    try {
        const departments = await ChuyenKhoa.findAll({
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'email', 'so_dien_thoai']
                    }]
                },
                {
                    model: DichVu,
                    as: 'dichVu'
                }
            ],
            order: [['thu_tu_hien_thi', 'ASC'], ['ten_chuyen_khoa', 'ASC']]
        });

        res.json({
            success: true,
            data: departments
        });
    } catch (error) {
        console.error('Error getting all departments:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách chuyên khoa',
            error: error.message
        });
    }
};

// Lấy thông tin chuyên khoa theo ID
exports.getDepartmentById = async (req, res) => {
    try {
        const { id } = req.params;

        const department = await ChuyenKhoa.findByPk(id, {
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'email', 'so_dien_thoai']
                    }]
                },
                {
                    model: DichVu,
                    as: 'dichVu'
                }
            ]
        });

        if (!department) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy chuyên khoa'
            });
        }

        res.json({
            success: true,
            data: department
        });
    } catch (error) {
        console.error('Error getting department by id:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy thông tin chuyên khoa',
            error: error.message
        });
    }
};

// Lấy danh sách bệnh nhân khám tại chuyên khoa
exports.getPatientsByDepartment = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user;

        // Lấy danh sách bệnh nhân đã khám tại chuyên khoa
        const appointments = await DatLich.findAll({
            include: [
                {
                    model: BacSi,
                    as: 'bacSi',
                    where: { chuyen_khoa_id },
                    attributes: ['id', 'ma_bac_si'],
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten']
                    }]
                },
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai', 'ngay_sinh', 'gioi_tinh']
                    }]
                }
            ],
            attributes: ['id', 'ngay_kham', 'gio_kham', 'trang_thai', 'ly_do_kham'],
            order: [['ngay_kham', 'DESC']],
            limit: 100 // Giới hạn 100 bệnh nhân gần nhất
        });

        // Lọc unique bệnh nhân
        const uniquePatients = [];
        const patientIds = new Set();

        appointments.forEach(appointment => {
            if (appointment.benhNhan && !patientIds.has(appointment.benhNhan.id)) {
                patientIds.add(appointment.benhNhan.id);
                uniquePatients.push({
                    ...appointment.benhNhan.toJSON(),
                    latest_appointment: {
                        ngay_kham: appointment.ngay_kham,
                        gio_kham: appointment.gio_kham,
                        trang_thai: appointment.trang_thai,
                        bac_si: appointment.bacSi?.nguoiDung?.ho_ten,
                        ly_do_kham: appointment.ly_do_kham
                    }
                });
            }
        });

        res.json({
            success: true,
            data: uniquePatients,
            total: uniquePatients.length
        });
    } catch (error) {
        console.error('Error getting patients by department:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách bệnh nhân',
            error: error.message
        });
    }
};

// =====================================================
// QUẢN LÝ PHÒNG KHÁM
// =====================================================

// Lấy danh sách phòng khám theo chuyên khoa
// =====================================================
// QUẢN LÝ PHÒNG KHÁM (ĐÃ TẠM NGƯNG SỬ DỤNG)
// =====================================================
/*
exports.getRoomsByDepartment = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user;

        const rooms = await PhongKham.findAll({
            where: { chuyen_khoa_id },
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa']
                }
            ],
            order: [['ma_phong', 'ASC']]
        });

        res.json({
            success: true,
            data: rooms
        });
    } catch (error) {
        console.error('Error getting rooms:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách phòng khám',
            error: error.message
        });
    }
};

// Gán bác sĩ cho phòng khám
exports.assignDoctorToRoom = async (req, res) => {
    try {
        const { room_id } = req.params;
        const { bac_si_id } = req.body;
        const { chuyen_khoa_id } = req.user;

        // Kiểm tra phòng khám thuộc chuyên khoa
        const room = await PhongKham.findOne({
            where: { id: room_id, chuyen_khoa_id }
        });

        if (!room) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phòng khám'
            });
        }

        // Kiểm tra bác sĩ thuộc chuyên khoa
        const doctor = await BacSi.findOne({
            where: { id: bac_si_id, chuyen_khoa_id }
        });

        if (!doctor) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy bác sĩ hoặc bác sĩ không thuộc chuyên khoa'
            });
        }

        console.log('🔧 Updating room:', room_id, 'with doctor:', bac_si_id);

        // Cập nhật bác sĩ phụ trách (nếu có field này trong DB)
        // Nếu DB không có field bac_si_phu_trach, bỏ qua bước này
        try {
            await room.update({ bac_si_phu_trach: bac_si_id });
        } catch (updateError) {
            console.warn('⚠️ Cannot update bac_si_phu_trach field:', updateError.message);
        }

        // Lấy lại thông tin room với thông tin bác sĩ
        const updatedRoom = await PhongKham.findByPk(room_id, {
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa']
                }
            ]
        });

        // Lấy thông tin bác sĩ riêng
        const doctorInfo = await BacSi.findByPk(bac_si_id, {
            include: [{
                model: NguoiDung,
                as: 'nguoiDung',
                attributes: ['ho_ten', 'email']
            }]
        });

        res.json({
            success: true,
            message: 'Gán bác sĩ cho phòng khám thành công',
            data: {
                ...updatedRoom.toJSON(),
                bacSi: doctorInfo
            }
        });
    } catch (error) {
        console.error('Error assigning doctor to room:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi gán bác sĩ cho phòng khám',
            error: error.message
        });
    }
};

// Cập nhật thông tin phòng khám
exports.updateRoom = async (req, res) => {
    try {
        const { id } = req.params;
        const { chuyen_khoa_id } = req.user;
        const updateData = req.body;

        const room = await PhongKham.findOne({
            where: { id, chuyen_khoa_id }
        });

        if (!room) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy phòng khám'
            });
        }

        await room.update(updateData);

        const updatedRoom = await PhongKham.findByPk(id, {
            include: [{
                model: BacSi,
                as: 'bacSi',
                include: [{
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['ho_ten']
                }]
            }]
        });

        res.json({
            success: true,
            message: 'Cập nhật thông tin phòng khám thành công',
            data: updatedRoom
        });
    } catch (error) {
        console.error('Error updating room:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi cập nhật thông tin phòng khám',
            error: error.message
        });
    }
};
*/

// =====================================================
// QUẢN LÝ DỊCH VỤ
// =====================================================

// Lấy danh sách dịch vụ theo chuyên khoa
exports.getServicesByDepartment = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user;

        const services = await DichVu.findAll({
            where: { chuyen_khoa_id },
            include: [{
                model: ChuyenKhoa,
                as: 'chuyenKhoa',
                attributes: ['id', 'ten_chuyen_khoa']
            }],
            order: [['ten_dich_vu', 'ASC']]
        });

        res.json({
            success: true,
            data: services
        });
    } catch (error) {
        console.error('Error getting services:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách dịch vụ',
            error: error.message
        });
    }
};

// Thêm dịch vụ mới
exports.createService = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user;
        const serviceData = {
            ...req.body,
            chuyen_khoa_id
        };

        const service = await DichVu.create(serviceData);

        res.status(201).json({
            success: true,
            message: 'Thêm dịch vụ mới thành công',
            data: service
        });
    } catch (error) {
        console.error('Error creating service:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi thêm dịch vụ mới',
            error: error.message
        });
    }
};

// Cập nhật dịch vụ
exports.updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const { chuyen_khoa_id } = req.user;
        const updateData = req.body;

        const service = await DichVu.findOne({
            where: { id, chuyen_khoa_id }
        });

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy dịch vụ'
            });
        }

        await service.update(updateData);

        res.json({
            success: true,
            message: 'Cập nhật dịch vụ thành công',
            data: service
        });
    } catch (error) {
        console.error('Error updating service:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi cập nhật dịch vụ',
            error: error.message
        });
    }
};

// Xóa dịch vụ
exports.deleteService = async (req, res) => {
    try {
        const { id } = req.params;
        const { chuyen_khoa_id } = req.user;

        const service = await DichVu.findOne({
            where: { id, chuyen_khoa_id }
        });

        if (!service) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy dịch vụ'
            });
        }

        await service.destroy();

        res.json({
            success: true,
            message: 'Xóa dịch vụ thành công'
        });
    } catch (error) {
        console.error('Error deleting service:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi xóa dịch vụ',
            error: error.message
        });
    }
};

// =====================================================
// BÁO CÁO THỐNG KÊ
// =====================================================

// Báo cáo tổng quan
exports.getOverviewReport = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user;
        const { start_date, end_date } = req.query;

        // Thống kê bác sĩ
        const totalDoctors = await BacSi.count({
            where: { chuyen_khoa_id }
        });

        // Thống kê dịch vụ
        const totalServices = await DichVu.count({
            where: { chuyen_khoa_id, trang_thai: 'Hoạt động' }
        });

        // Thống kê lịch khám
        const whereClause = {
            '$bacSi.chuyen_khoa_id$': chuyen_khoa_id
        };

        if (start_date && end_date) {
            whereClause.ngay_kham = {
                [Op.between]: [start_date, end_date]
            };
        }

        const appointments = await DatLich.findAll({
            where: whereClause,
            include: [{
                model: BacSi,
                as: 'bacSi',
                attributes: []
            }],
            attributes: [
                'trang_thai',
                [sequelize.fn('COUNT', sequelize.col('DatLich.id')), 'count']
            ],
            group: ['trang_thai']
        });

        // Tổng số bệnh nhân
        const totalPatients = await DatLich.count({
            where: whereClause,
            include: [{
                model: BacSi,
                as: 'bacSi',
                attributes: []
            }],
            distinct: true,
            col: 'benh_nhan_id'
        });

        // Tính tổng số lịch khám và hoàn thành
        const totalAppointments = await DatLich.count({
            where: whereClause,
            include: [{
                model: BacSi,
                as: 'bacSi',
                attributes: []
            }]
        });

        const completedAppointments = await DatLich.count({
            where: {
                ...whereClause,
                trang_thai: 'Hoàn thành'
            },
            include: [{
                model: BacSi,
                as: 'bacSi',
                attributes: []
            }]
        });

        // Tính doanh thu - Sửa query để tránh lỗi JOIN
        const revenueQuery = `
            SELECT COALESCE(SUM(tt.tong_tien), 0) as total
            FROM thanhtoan tt
            INNER JOIN datlich dl ON tt.dat_lich_id = dl.id
            INNER JOIN bacsi bs ON dl.bac_si_id = bs.id
            WHERE tt.trang_thai = 'Đã thanh toán'
            AND bs.chuyen_khoa_id = :chuyen_khoa_id
            ${start_date && end_date ? 'AND dl.ngay_kham BETWEEN :start_date AND :end_date' : ''}
        `;

        const revenueResult = await sequelize.query(revenueQuery, {
            replacements: {
                chuyen_khoa_id,
                start_date,
                end_date
            },
            type: sequelize.QueryTypes.SELECT
        });

        const totalRevenue = parseFloat(revenueResult[0]?.total || 0);
        const avgRevenue = totalAppointments > 0 ? totalRevenue / totalAppointments : 0;

        // Top bác sĩ
        const topDoctors = await DatLich.findAll({
            where: whereClause,
            include: [{
                model: BacSi,
                as: 'bacSi',
                where: { chuyen_khoa_id },
                include: [{
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['ho_ten']
                }]
            }],
            attributes: [
                'bac_si_id',
                [sequelize.fn('COUNT', sequelize.col('DatLich.id')), 'total_appointments'],
                [sequelize.fn('SUM', sequelize.literal("CASE WHEN DatLich.trang_thai = 'Hoàn thành' THEN 1 ELSE 0 END")), 'completed_appointments']
            ],
            group: ['bac_si_id', 'bacSi.id', 'bacSi->nguoiDung.id'],
            order: [[sequelize.literal('completed_appointments'), 'DESC']],
            limit: 5,
            raw: false
        });

        const formattedTopDoctors = topDoctors.map(item => {
            const total = parseInt(item.get('total_appointments'));
            const completed = parseInt(item.get('completed_appointments'));
            return {
                doctor_name: item.bacSi?.nguoiDung?.ho_ten || 'N/A',
                total_appointments: total,
                completed_appointments: completed,
                completion_rate: total > 0 ? (completed / total) * 100 : 0
            };
        });

        res.json({
            success: true,
            data: {
                doctors: totalDoctors,
                rooms: 0, // Không dùng phòng khám nữa
                patients: totalPatients,
                services: totalServices,
                totalAppointments: totalAppointments,
                completedAppointments: completedAppointments,
                totalRevenue: parseFloat(totalRevenue),
                avgRevenue: parseFloat(avgRevenue),
                topDoctors: formattedTopDoctors
            }
        });
    } catch (error) {
        console.error('Error getting overview report:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy báo cáo tổng quan',
            error: error.message
        });
    }
};

// Báo cáo hiệu quả khám theo bác sĩ
exports.getDoctorPerformanceReport = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user;
        const { start_date, end_date } = req.query;

        const whereClause = {
            chuyen_khoa_id
        };

        const appointmentWhere = {};
        if (start_date && end_date) {
            appointmentWhere.ngay_kham = {
                [Op.between]: [start_date, end_date]
            };
        }

        const doctors = await BacSi.findAll({
            where: whereClause,
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['ho_ten', 'email']
                },
                {
                    model: DatLich,
                    as: 'datLich',
                    where: appointmentWhere,
                    required: false,
                    attributes: []
                }
            ],
            attributes: [
                'id',
                'ma_bac_si',
                'danh_gia_trung_binh',
                'so_luot_danh_gia',
                [sequelize.fn('COUNT', sequelize.col('datLich.id')), 'total_appointments'],
                [sequelize.fn('SUM', sequelize.literal("CASE WHEN `datLich`.`trang_thai` = 'Hoàn thành' THEN 1 ELSE 0 END")), 'completed_appointments']
            ],
            group: ['BacSi.id', 'nguoiDung.id']
        });

        res.json({
            success: true,
            data: doctors
        });
    } catch (error) {
        console.error('Error getting doctor performance report:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy báo cáo hiệu quả bác sĩ',
            error: error.message
        });
    }
};

// Báo cáo doanh thu
exports.getRevenueReport = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user;
        const { start_date, end_date, group_by = 'day' } = req.query;

        const whereClause = {
            '$bacSi.chuyen_khoa_id$': chuyen_khoa_id,
            '$DatLich.trang_thai$': 'Hoàn thành'
        };

        if (start_date && end_date) {
            whereClause['$DatLich.ngay_kham$'] = {
                [Op.between]: [start_date, end_date]
            };
        }

        let dateFormat;
        switch (group_by) {
            case 'month':
                dateFormat = '%Y-%m';
                break;
            case 'year':
                dateFormat = '%Y';
                break;
            default:
                dateFormat = '%Y-%m-%d';
        }

        // Sử dụng raw SQL để lấy doanh thu từ bảng ThanhToan
        const revenueQuery = `
            SELECT 
                DATE_FORMAT(dl.ngay_kham, '${dateFormat}') as period,
                COUNT(DISTINCT dl.id) as total_appointments,
                COALESCE(SUM(tt.tong_tien), 0) as total_revenue
            FROM datlich dl
            INNER JOIN bacsi bs ON dl.bac_si_id = bs.id
            LEFT JOIN thanhtoan tt ON dl.id = tt.dat_lich_id AND tt.trang_thai = 'Đã thanh toán'
            WHERE bs.chuyen_khoa_id = :chuyen_khoa_id
            AND dl.trang_thai = 'Hoàn thành'
            ${start_date && end_date ? 'AND dl.ngay_kham BETWEEN :start_date AND :end_date' : ''}
            GROUP BY period
            ORDER BY period ASC
        `;

        const revenue = await sequelize.query(revenueQuery, {
            replacements: {
                chuyen_khoa_id,
                start_date,
                end_date
            },
            type: sequelize.QueryTypes.SELECT
        });

        res.json({
            success: true,
            data: revenue
        });
    } catch (error) {
        console.error('Error getting revenue report:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy báo cáo doanh thu',
            error: error.message
        });
    }
};

// =====================================================
// DASHBOARD - THỐNG KÊ TỔNG QUAN
// =====================================================

exports.getDashboard = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.user;

        // Ngày hôm nay
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // 1. Tổng số bác sĩ trong khoa
        const totalDoctors = await BacSi.count({
            where: { chuyen_khoa_id }
        });

        // Số bác sĩ đang hoạt động
        const activeDoctors = await BacSi.count({
            where: {
                chuyen_khoa_id,
                trang_thai: 'Đang hoạt động'
            }
        });

        // 2. Tổng lịch làm việc (tổng lịch khám)
        const totalAppointments = await DatLich.count({
            include: [{
                model: BacSi,
                as: 'bacSi',
                where: { chuyen_khoa_id },
                attributes: []
            }]
        });

        // Lịch khám hôm nay
        const todayAppointments = await DatLich.count({
            where: {
                ngay_kham: {
                    [Op.gte]: today,
                    [Op.lt]: tomorrow
                }
            },
            include: [{
                model: BacSi,
                as: 'bacSi',
                where: { chuyen_khoa_id },
                attributes: []
            }]
        });

        // 3. Thông tin chuyên khoa
        const department = await ChuyenKhoa.findByPk(chuyen_khoa_id, {
            attributes: ['id', 'ten_chuyen_khoa', 'mo_ta']
        });

        // Số dịch vụ
        const totalServices = await DichVu.count({
            where: { chuyen_khoa_id }
        });

        // 4. Hiệu suất (tỷ lệ hoàn thành lịch khám)
        const completedAppointments = await DatLich.count({
            where: {
                trang_thai: 'Hoàn thành'
            },
            include: [{
                model: BacSi,
                as: 'bacSi',
                where: { chuyen_khoa_id },
                attributes: []
            }]
        });

        const efficiency = totalAppointments > 0
            ? Math.round((completedAppointments / totalAppointments) * 100)
            : 0;

        // 5. Đánh giá trung bình của các bác sĩ
        const avgRating = await BacSi.findOne({
            where: { chuyen_khoa_id },
            attributes: [
                [sequelize.fn('AVG', sequelize.col('danh_gia_trung_binh')), 'avg_rating']
            ]
        });

        const averageRating = avgRating?.dataValues.avg_rating
            ? parseFloat(avgRating.dataValues.avg_rating).toFixed(1)
            : '0.0';

        res.json({
            success: true,
            data: {
                stats: {
                    totalDoctors,
                    activeDoctors,
                    totalAppointments,
                    todayAppointments,
                    totalRooms: 0, // Không dùng phòng khám
                    totalServices,
                    efficiency,
                    averageRating
                },
                department: {
                    id: department?.id,
                    name: department?.ten_chuyen_khoa,
                    description: department?.mo_ta
                }
            }
        });

    } catch (error) {
        console.error('Error getting dashboard:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy thống kê dashboard',
            error: error.message
        });
    }
};

module.exports = exports;
