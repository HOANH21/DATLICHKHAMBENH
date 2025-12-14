const { DatLich, BenhNhan, BacSi, ChuyenKhoa, NguoiDung, ThanhToan, KhamDinhKy, KhamXinViec } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/db');
const { sendMail } = require('../utils/sendMail');
const { xacNhanLichKhamTemplate, huyLichKhamTemplate } = require('../utils/emailTemplates');
const { generateQRCodeFile, createAppointmentQRData } = require('../utils/qrCodeGenerator');
const fs = require('fs');

// Dashboard Lễ tân - Thống kê tổng quan
exports.layThongKeDashboard = async (req, res) => {
    try {
        const homNay = new Date().toISOString().split('T')[0];

        // Đếm lịch khám hôm nay
        const lichKhamHomNay = await DatLich.count({
            where: {
                ngay_kham: homNay,
                trang_thai: {
                    [Op.notIn]: ['Đã hủy', 'Không đến']
                }
            }
        });

        // Đếm lịch chờ xác nhận (tất cả)
        const lichChoXacNhan = await DatLich.count({
            where: {
                trang_thai: 'Chờ xác nhận'
            }
        });

        // Đếm lịch đã xác nhận hôm nay
        const lichDaXacNhanHomNay = await DatLich.count({
            where: {
                ngay_kham: homNay,
                trang_thai: 'Đã xác nhận'
            }
        });

        // Đếm hóa đơn chưa thanh toán
        const hoaDonChuaThanhToan = await ThanhToan.count({
            where: {
                trang_thai: 'Chưa thanh toán'
            }
        });

        // Tổng doanh thu hôm nay
        const doanhThuHomNay = await ThanhToan.sum('benh_nhan_tra', {
            where: {
                ngay_thanh_toan: {
                    [Op.gte]: new Date(new Date().setHours(0, 0, 0, 0)),
                    [Op.lte]: new Date(new Date().setHours(23, 59, 59, 999))
                },
                trang_thai: 'Đã thanh toán'
            }
        }) || 0;

        // Danh sách lịch chờ xác nhận (ưu tiên) + lịch hôm nay
        const danhSachLichKham = await DatLich.findAll({
            where: {
                [Op.or]: [
                    { trang_thai: 'Chờ xác nhận' }, // Tất cả lịch chờ xác nhận
                    { ngay_kham: homNay } // Hoặc lịch hôm nay
                ]
            },
            attributes: [
                'id', 'ma_dat_lich', 'ngay_kham', 'gio_kham', 'trang_thai', 'ly_do_kham',
                'benh_nhan_ho_ten', 'benh_nhan_so_dien_thoai', 'benh_nhan_dia_chi',
                'benh_nhan_ngay_sinh', 'benh_nhan_gioi_tinh', 'benh_nhan_cccd'
            ],
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    attributes: [
                        'id', 'ma_benh_nhan', 'nguoi_dung_id',
                        'bao_hiem_y_te', 'nguoi_lien_he_khan_cap', 'sdt_lien_he_khan_cap', 'quan_he_nguoi_lien_he'
                    ],
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'so_dien_thoai', 'cccd']
                    }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten']
                    }]
                },
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['ten_chuyen_khoa']
                }
            ],
            order: [
                ['trang_thai', 'ASC'], // Chờ xác nhận lên đầu
                ['ngay_kham', 'ASC'],  // Ngày gần nhất
                ['gio_kham', 'ASC']
            ],
            limit: 100 // Tăng lên 100 lịch
        });

        res.json({
            success: true,
            data: {
                thongKe: {
                    lichKhamHomNay,
                    lichChoXacNhan,
                    lichDaXacNhanHomNay,
                    hoaDonChuaThanhToan,
                    doanhThuHomNay: parseFloat(doanhThuHomNay).toFixed(2)
                },
                danhSachLichKham
            }
        });

    } catch (error) {
        console.error('Lỗi lấy thống kê dashboard:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy thống kê'
        });
    }
};

// Quản lý lịch khám - Lấy danh sách với filter
exports.layDanhSachLichKham = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            trang_thai,
            ngay_kham,
            ma_dat_lich,
            ten_benh_nhan,
            so_dien_thoai,
            loai_lich_kham
        } = req.query;

        const offset = (page - 1) * limit;

        // Xây dựng điều kiện where
        const whereConditions = {};

        if (trang_thai) {
            whereConditions.trang_thai = trang_thai;
        }

        if (ngay_kham) {
            whereConditions.ngay_kham = ngay_kham;
        }

        if (ma_dat_lich) {
            whereConditions.ma_dat_lich = {
                [Op.like]: `%${ma_dat_lich}%`
            };
        }

        if (loai_lich_kham) {
            whereConditions.loai_lich_kham = loai_lich_kham;
        }

        // Điều kiện tìm kiếm bệnh nhân
        const includeConditions = [
            {
                model: BenhNhan,
                as: 'benhNhan',
                required: false, // ✅ LEFT JOIN - luôn lấy benhNhan dù không có nguoiDung
                attributes: [
                    'id', 'ma_benh_nhan', 'nguoi_dung_id',
                    'bao_hiem_y_te', 'nguoi_lien_he_khan_cap', 'sdt_lien_he_khan_cap', 'quan_he_nguoi_lien_he' // ✅ Thêm các trường mới
                ],
                include: [{
                    model: NguoiDung,
                    as: 'nguoiDung',
                    required: false, // ✅ LEFT JOIN - cho phép nguoiDung NULL (người thân)
                    attributes: ['ho_ten', 'so_dien_thoai', 'email', 'cccd'], // ✅ Thêm cccd
                    where: {}
                }]
            },
            {
                model: BacSi,
                as: 'bacSi',
                include: [{
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['ho_ten']
                }]
            },
            {
                model: ChuyenKhoa,
                as: 'chuyenKhoa',
                attributes: ['ten_chuyen_khoa']
            },
            {
                model: KhamDinhKy,
                as: 'khamDinhKy',
                required: false, // LEFT JOIN - không bắt buộc phải có
                attributes: ['id', 'loai_kham_dinh_ky', 'chu_ky', 'ngay_bat_dau', 'ngay_kham_tiep_theo', 'trang_thai']
            },
            {
                model: KhamXinViec,
                as: 'khamXinViec',
                required: false, // LEFT JOIN - không bắt buộc phải có
                attributes: ['id', 'cong_ty_tuyen_dung', 'vi_tri_ung_tuyen', 'loai_kham', 'ket_qua_kham']
            }
        ];

        if (ten_benh_nhan) {
            includeConditions[0].include[0].where.ho_ten = {
                [Op.like]: `%${ten_benh_nhan}%`
            };
        }

        if (so_dien_thoai) {
            includeConditions[0].include[0].where.so_dien_thoai = {
                [Op.like]: `%${so_dien_thoai}%`
            };
        }

        const { count, rows } = await DatLich.findAndCountAll({
            where: whereConditions,
            include: includeConditions,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['ngay_kham', 'DESC'], ['gio_kham', 'DESC']],
            distinct: true
        });

        // Giữ nguyên format từ Sequelize để frontend dễ sử dụng
        const formattedRows = rows.map(row => row.toJSON());

        res.json({
            success: true,
            data: {
                danhSach: formattedRows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit)
                }
            }
        });

    } catch (error) {
        console.error('Lỗi lấy danh sách lịch khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách lịch khám'
        });
    }
};

// Xác nhận lịch khám
exports.xacNhanLichKham = async (req, res) => {
    try {
        const { id } = req.params;
        const { ghi_chu } = req.body;

        const datLich = await DatLich.findByPk(id);

        if (!datLich) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch khám'
            });
        }

        if (datLich.trang_thai !== 'Chờ xác nhận') {
            return res.status(400).json({
                success: false,
                message: 'Chỉ có thể xác nhận lịch đang chờ xác nhận'
            });
        }

        await datLich.update({
            trang_thai: 'Đã xác nhận',
            ghi_chu: ghi_chu || datLich.ghi_chu
        });

        // Lấy thông tin chi tiết để trả về và gửi email
        const lichKhamDaXacNhan = await DatLich.findByPk(id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    required: false,
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        required: false,
                        attributes: ['ho_ten', 'email', 'so_dien_thoai']
                    }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten']
                    }]
                },
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['ten_chuyen_khoa']
                }
            ]
        });

        // ✅ Lấy email người đăng ký để gửi thông báo
        let emailNguoiNhan = null;
        let tenNguoiNhan = null;

        console.log('🔍 DEBUG - Thông tin lịch khám:', {
            id: lichKhamDaXacNhan.id,
            ma_dat_lich: lichKhamDaXacNhan.ma_dat_lich,
            nguoi_dat_lich_id: lichKhamDaXacNhan.nguoi_dat_lich_id,
            benhnhan_email: lichKhamDaXacNhan.benhNhan?.nguoiDung?.email,
            benhnhan_nguoidung_id: lichKhamDaXacNhan.benhNhan?.nguoi_dung_id
        });

        // Nếu đặt cho bản thân: gửi cho bệnh nhân
        if (lichKhamDaXacNhan.benhNhan?.nguoiDung?.email) {
            emailNguoiNhan = lichKhamDaXacNhan.benhNhan.nguoiDung.email;
            tenNguoiNhan = lichKhamDaXacNhan.benhNhan.nguoiDung.ho_ten;
            console.log('📧 Gửi email cho BẢN THÂN:', emailNguoiNhan);
        }
        // Nếu đặt cho người thân: gửi cho người đăng ký
        else if (lichKhamDaXacNhan.nguoi_dat_lich_id) {
            const nguoiDangKy = await NguoiDung.findByPk(lichKhamDaXacNhan.nguoi_dat_lich_id);
            console.log('🔍 Tìm người đăng ký:', nguoiDangKy ? {
                id: nguoiDangKy.id,
                ho_ten: nguoiDangKy.ho_ten,
                email: nguoiDangKy.email
            } : 'KHÔNG TÌM THẤY');

            if (nguoiDangKy?.email) {
                emailNguoiNhan = nguoiDangKy.email;
                tenNguoiNhan = nguoiDangKy.ho_ten;
                console.log('📧 Gửi email cho NGƯỜI ĐĂNG KÝ:', emailNguoiNhan);
            }
        }

        if (!emailNguoiNhan) {
            console.log('⚠️ KHÔNG CÓ EMAIL ĐỂ GỬI!');
        }

        // Gửi email xác nhận
        try {
            const tenBenhNhan = lichKhamDaXacNhan.benh_nhan_ho_ten || lichKhamDaXacNhan.benhNhan?.nguoiDung?.ho_ten;
            const sdtBenhNhan = lichKhamDaXacNhan.benh_nhan_so_dien_thoai || lichKhamDaXacNhan.benhNhan?.nguoiDung?.so_dien_thoai;

            // ✅ Thông tin liên hệ khẩn cấp (để hiển thị trong email)
            const nguoiLienHe = lichKhamDaXacNhan.benhNhan?.nguoi_lien_he_khan_cap;
            const sdtLienHe = lichKhamDaXacNhan.benhNhan?.sdt_lien_he_khan_cap;

            if (emailNguoiNhan) {
                const emailData = {
                    hoTenNguoiNhan: tenNguoiNhan, // Người nhận email (bản thân hoặc người đăng ký)
                    hoTenBenhNhan: tenBenhNhan, // Tên bệnh nhân (có thể là người thân)
                    sdtBenhNhan: sdtBenhNhan,
                    nguoiLienHe: nguoiLienHe,
                    sdtLienHe: sdtLienHe,
                    maDatLich: lichKhamDaXacNhan.ma_dat_lich,
                    hoTenBacSi: lichKhamDaXacNhan.bacSi?.nguoiDung?.ho_ten || 'Chưa phân công',
                    chuyenKhoa: lichKhamDaXacNhan.chuyenKhoa?.ten_chuyen_khoa || 'Chưa xác định',
                    ngayKham: new Date(lichKhamDaXacNhan.ngay_kham).toLocaleDateString('vi-VN'),
                    gioKham: lichKhamDaXacNhan.gio_kham,
                    phongKham: lichKhamDaXacNhan.phong_kham,
                    lyDoKham: lichKhamDaXacNhan.ly_do_kham,
                    laDatChoNguoiThan: !!lichKhamDaXacNhan.nguoi_than_quan_he // Flag để email template biết
                };

                // Tạo QR code cho lịch khám
                const qrData = createAppointmentQRData({
                    id: lichKhamDaXacNhan.id,
                    maDatLich: emailData.maDatLich,
                    hoTenBenhNhan: emailData.hoTenBenhNhan,
                    ngayKham: emailData.ngayKham,
                    gioKham: emailData.gioKham,
                    hoTenBacSi: emailData.hoTenBacSi
                });

                const qrFilePath = await generateQRCodeFile(qrData, emailData.maDatLich);
                console.log(`📱 QR code đã tạo: ${qrFilePath}`);

                // Tạo email template (sử dụng template có cid:qrcode)
                const { subject, html, text } = xacNhanLichKhamTemplate(emailData);

                // Gửi email với QR code đính kèm
                const emailResult = await sendMail(
                    emailNguoiNhan, // ✅ Gửi tới người đăng ký (nếu đặt cho người thân) hoặc bệnh nhân (nếu đặt cho bản thân)
                    subject,
                    text,
                    html,
                    [{
                        filename: 'qr-checkin.png',
                        path: qrFilePath,
                        cid: 'qrcode' // Content ID để hiển thị trong email
                    }]
                );

                // Xóa file QR sau khi gửi
                if (fs.existsSync(qrFilePath)) {
                    fs.unlinkSync(qrFilePath);
                    console.log('🗑️  Đã xóa file QR tạm');
                }

                if (emailResult.success) {
                    console.log(`✅ Đã gửi email với QR code đến ${emailNguoiNhan}`);
                } else {
                    console.error(`❌ Gửi email thất bại đến ${emailNguoiNhan}: ${emailResult.error}`);
                }
            } else {
                console.warn('⚠️ Không có email để gửi - bỏ qua gửi email');
            }
        } catch (emailError) {
            console.error('❌ Lỗi khi gửi email:', emailError);
            console.error('Stack trace:', emailError.stack);
            // Không throw error để không ảnh hưởng đến việc xác nhận lịch
        }

        res.json({
            success: true,
            message: 'Xác nhận lịch khám thành công',
            data: lichKhamDaXacNhan
        });

    } catch (error) {
        console.error('Lỗi xác nhận lịch khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi xác nhận lịch khám'
        });
    }
};

// Hủy lịch khám
exports.huyLichKham = async (req, res) => {
    try {
        const { id } = req.params;
        const { ly_do_huy } = req.body;

        const datLich = await DatLich.findByPk(id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'email']
                    }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten']
                    }]
                }
            ]
        });

        if (!datLich) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch khám'
            });
        }

        if (datLich.trang_thai === 'Đã hủy') {
            return res.status(400).json({
                success: false,
                message: 'Lịch khám đã bị hủy trước đó'
            });
        }

        await datLich.update({
            trang_thai: 'Đã hủy',
            ly_do_huy: ly_do_huy || 'Hủy bởi lễ tân'
        });

        // Gửi email thông báo hủy lịch cho bệnh nhân (hoặc người đăng ký)
        try {
            // ✅ Lấy email người nhận (giống logic xác nhận)
            let emailNguoiNhan = null;
            let tenNguoiNhan = null;

            // Nếu đặt cho bản thân: gửi cho bệnh nhân
            if (datLich.benhNhan?.nguoiDung?.email) {
                emailNguoiNhan = datLich.benhNhan.nguoiDung.email;
                tenNguoiNhan = datLich.benhNhan.nguoiDung.ho_ten;
            }
            // Nếu đặt cho người thân: gửi cho người đăng ký
            else if (datLich.nguoi_dat_lich_id) {
                const nguoiDangKy = await NguoiDung.findByPk(datLich.nguoi_dat_lich_id);
                if (nguoiDangKy?.email) {
                    emailNguoiNhan = nguoiDangKy.email;
                    tenNguoiNhan = nguoiDangKy.ho_ten;
                }
            }

            const tenBenhNhan = datLich.benh_nhan_ho_ten || datLich.benhNhan?.nguoiDung?.ho_ten;

            if (emailNguoiNhan) {
                const emailData = {
                    hoTenNguoiNhan: tenNguoiNhan,
                    hoTenBenhNhan: tenBenhNhan,
                    maDatLich: datLich.ma_dat_lich,
                    hoTenBacSi: datLich.bacSi?.nguoiDung?.ho_ten || 'Chưa phân công',
                    ngayKham: new Date(datLich.ngay_kham).toLocaleDateString('vi-VN'),
                    gioKham: datLich.gio_kham,
                    lyDoHuy: ly_do_huy,
                    laDatChoNguoiThan: !!datLich.nguoi_than_quan_he
                };

                const { subject, html, text } = huyLichKhamTemplate(emailData);

                const emailResult = await sendMail(emailNguoiNhan, subject, text, html);

                if (emailResult.success) {
                    console.log(`✅ Đã gửi email thông báo hủy đến ${emailNguoiNhan}`);
                } else {
                    console.error(`❌ Gửi email thất bại: ${emailResult.error}`);
                }
            }
        } catch (emailError) {
            console.error('❌ Lỗi khi gửi email:', emailError);
        }

        res.json({
            success: true,
            message: 'Hủy lịch khám thành công'
        });

    } catch (error) {
        console.error('Lỗi hủy lịch khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi hủy lịch khám'
        });
    }
};

// Quản lý hóa đơn - Lấy danh sách
exports.layDanhSachHoaDon = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            trang_thai,
            ma_hoa_don,
            ten_benh_nhan,
            tu_ngay,
            den_ngay
        } = req.query;

        const offset = (page - 1) * limit;

        // Xây dựng điều kiện where
        const whereConditions = {};

        if (trang_thai) {
            whereConditions.trang_thai = trang_thai;
        }

        if (ma_hoa_don) {
            whereConditions.ma_thanh_toan = {
                [Op.like]: `%${ma_hoa_don}%`
            };
        }

        if (tu_ngay || den_ngay) {
            whereConditions.ngay_tao = {};
            if (tu_ngay) whereConditions.ngay_tao[Op.gte] = new Date(tu_ngay);
            if (den_ngay) whereConditions.ngay_tao[Op.lte] = new Date(den_ngay);
        }

        // Điều kiện tìm kiếm bệnh nhân
        const includeConditions = [
            {
                model: BenhNhan,
                as: 'benhNhan',
                include: [{
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['ho_ten', 'so_dien_thoai'],
                    where: {}
                }]
            },
            {
                model: DatLich,
                as: 'datLich',
                required: false,
                include: [
                    {
                        model: BacSi,
                        as: 'bacSi',
                        include: [{
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['ho_ten']
                        }]
                    }
                ]
            }
        ];

        if (ten_benh_nhan) {
            includeConditions[0].include[0].where.ho_ten = {
                [Op.like]: `%${ten_benh_nhan}%`
            };
        }

        const { count, rows } = await ThanhToan.findAndCountAll({
            where: whereConditions,
            include: includeConditions,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['ngay_tao', 'DESC']],
            distinct: true
        });

        res.json({
            success: true,
            data: {
                danhSach: rows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit)
                }
            }
        });

    } catch (error) {
        console.error('Lỗi lấy danh sách hóa đơn:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách hóa đơn'
        });
    }
};

// Xem chi tiết hóa đơn
exports.layChiTietHoaDon = async (req, res) => {
    try {
        const { id } = req.params;

        const hoaDon = await ThanhToan.findByPk(id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'so_dien_thoai', 'email']
                    }]
                },
                {
                    model: DatLich,
                    as: 'datLich',
                    required: false,
                    include: [
                        {
                            model: BacSi,
                            as: 'bacSi',
                            include: [{
                                model: NguoiDung,
                                as: 'nguoiDung',
                                attributes: ['ho_ten']
                            }]
                        },
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa',
                            attributes: ['ten_chuyen_khoa']
                        }
                    ]
                }
            ]
        });

        if (!hoaDon) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy hóa đơn'
            });
        }

        res.json({
            success: true,
            data: hoaDon
        });

    } catch (error) {
        console.error('Lỗi lấy chi tiết hóa đơn:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy chi tiết hóa đơn'
        });
    }
};

// Xác nhận thanh toán
exports.xacNhanThanhToan = async (req, res) => {
    try {
        const { id } = req.params;
        const { phuong_thuc_thanh_toan, ghi_chu } = req.body;
        const nguoiThu = req.nguoiDungId; // ID từ token

        const hoaDon = await ThanhToan.findByPk(id);

        if (!hoaDon) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy hóa đơn'
            });
        }

        if (hoaDon.trang_thai === 'Đã thanh toán') {
            return res.status(400).json({
                success: false,
                message: 'Hóa đơn đã được thanh toán'
            });
        }

        await hoaDon.update({
            trang_thai: 'Đã thanh toán',
            phuong_thuc_thanh_toan: phuong_thuc_thanh_toan || hoaDon.phuong_thuc_thanh_toan,
            ngay_thanh_toan: new Date(),
            nguoi_thu: nguoiThu,
            ghi_chu: ghi_chu || hoaDon.ghi_chu
        });

        // Lấy thông tin chi tiết để trả về
        const hoaDonDaThanhToan = await ThanhToan.findByPk(id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'so_dien_thoai']
                    }]
                }
            ]
        });

        res.json({
            success: true,
            message: 'Xác nhận thanh toán thành công',
            data: hoaDonDaThanhToan
        });

    } catch (error) {
        console.error('Lỗi xác nhận thanh toán:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi xác nhận thanh toán'
        });
    }
};

// Thống kê doanh thu
exports.layThongKeDoanhThu = async (req, res) => {
    try {
        const { tu_ngay, den_ngay } = req.query;

        const whereConditions = {
            trang_thai: 'Đã thanh toán'
        };

        if (tu_ngay || den_ngay) {
            whereConditions.ngay_thanh_toan = {};
            if (tu_ngay) whereConditions.ngay_thanh_toan[Op.gte] = new Date(tu_ngay);
            if (den_ngay) whereConditions.ngay_thanh_toan[Op.lte] = new Date(den_ngay);
        }

        // Tổng doanh thu
        const tongDoanhThu = await ThanhToan.sum('benh_nhan_tra', {
            where: whereConditions
        }) || 0;

        // Số hóa đơn đã thanh toán
        const soHoaDon = await ThanhToan.count({
            where: whereConditions
        });

        // Thống kê theo phương thức thanh toán
        const thongKeTheoPhuongThuc = await ThanhToan.findAll({
            where: whereConditions,
            attributes: [
                'phuong_thuc_thanh_toan',
                [sequelize.fn('COUNT', sequelize.col('id')), 'so_luong'],
                [sequelize.fn('SUM', sequelize.col('benh_nhan_tra')), 'tong_tien']
            ],
            group: ['phuong_thuc_thanh_toan']
        });

        // Thống kê theo ngày
        const thongKeTheoNgay = await ThanhToan.findAll({
            where: whereConditions,
            attributes: [
                [sequelize.fn('DATE', sequelize.col('ngay_thanh_toan')), 'ngay'],
                [sequelize.fn('COUNT', sequelize.col('id')), 'so_hoa_don'],
                [sequelize.fn('SUM', sequelize.col('benh_nhan_tra')), 'doanh_thu']
            ],
            group: [sequelize.fn('DATE', sequelize.col('ngay_thanh_toan'))],
            order: [[sequelize.fn('DATE', sequelize.col('ngay_thanh_toan')), 'ASC']]
        });

        res.json({
            success: true,
            data: {
                tongDoanhThu: parseFloat(tongDoanhThu).toFixed(2),
                soHoaDon,
                thongKeTheoPhuongThuc,
                thongKeTheoNgay
            }
        });

    } catch (error) {
        console.error('Lỗi lấy thống kê doanh thu:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy thống kê doanh thu'
        });
    }
};

// Lấy danh sách bệnh nhân với phân trang
exports.layDanhSachBenhNhan = async (req, res) => {
    try {
        const { page = 1, limit = 10, search } = req.query;
        const offset = (page - 1) * limit;

        // Điều kiện tìm kiếm
        const whereConditions = {};
        const nguoiDungWhere = {};

        if (search) {
            nguoiDungWhere[Op.or] = [
                { ho_ten: { [Op.like]: `%${search}%` } },
                { so_dien_thoai: { [Op.like]: `%${search}%` } },
                { email: { [Op.like]: `%${search}%` } },
                { cccd: { [Op.like]: `%${search}%` } }
            ];
        }

        // Lấy danh sách bệnh nhân
        const { count, rows } = await BenhNhan.findAndCountAll({
            where: whereConditions,
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    where: Object.keys(nguoiDungWhere).length > 0 ? nguoiDungWhere : undefined,
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai', 'ngay_sinh', 'gioi_tinh', 'dia_chi', 'cccd'],
                    required: false // LEFT JOIN thay vì INNER JOIN
                }
            ],
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['ngay_tao', 'DESC']],
            distinct: true
        });

        console.log('📊 Tìm thấy bệnh nhân:', count, 'bản ghi');
        console.log('📝 Dữ liệu trang hiện tại:', rows.length, 'bản ghi');
        console.log('🔍 Sample data:', JSON.stringify(rows[0], null, 2));

        res.json({
            success: true,
            data: {
                danhSach: rows,
                tongSo: count,
                trang: parseInt(page),
                tongSoTrang: Math.ceil(count / limit)
            }
        });

    } catch (error) {
        console.error('Lỗi lấy danh sách bệnh nhân:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách bệnh nhân'
        });
    }
};

module.exports = exports;
