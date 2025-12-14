const { ThanhToan, DatLich, BenhNhan, NguoiDung } = require('../models');
const { Op } = require('sequelize');
const { taoMaThanhToan } = require('../utils/generateCode');

// Lấy danh sách thanh toán
exports.layDanhSach = async (req, res) => {
    try {
        const {
            keyword,
            benh_nhan_id,
            trang_thai,
            phuong_thuc,
            tu_ngay,
            den_ngay,
            page = 1,
            limit = 20
        } = req.query;

        let whereCondition = {};
        let benhNhanWhere = {};

        // KIỂM TRA QUYỀN TRUY CẬP - Bệnh nhân chỉ xem được dữ liệu của mình
        const userRole = req.user.vai_tro;
        const userId = req.user.id;

        // Nếu là bệnh nhân, chỉ lấy thanh toán của chính họ
        if (userRole === 'Bệnh nhân') {
            benhNhanWhere.nguoi_dung_id = userId;
        }

        // Admin/Lễ tân/Kế toán có thể lọc theo benh_nhan_id
        if (benh_nhan_id && userRole !== 'Bệnh nhân') {
            whereCondition.benh_nhan_id = benh_nhan_id;
        }

        if (trang_thai) {
            whereCondition.trang_thai = trang_thai;
        }

        if (phuong_thuc) {
            whereCondition.phuong_thuc_thanh_toan = phuong_thuc;
        }

        if (tu_ngay && den_ngay) {
            whereCondition.ngay_thanh_toan = {
                [Op.between]: [new Date(tu_ngay), new Date(den_ngay)]
            };
        }

        const offset = (parseInt(page) - 1) * parseInt(limit);

        // Build search condition for BenhNhan
        if (keyword) {
            benhNhanWhere[Op.or] = [
                { '$benhNhan.nguoiDung.ho_ten$': { [Op.like]: `%${keyword}%` } }
            ];
        }

        const { count, rows } = await ThanhToan.findAndCountAll({
            where: whereCondition,
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    attributes: ['id', 'ma_benh_nhan', 'nhom_mau', 'nguoi_dung_id'],
                    where: benhNhanWhere,
                    required: true,
                    include: [
                        {
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['ho_ten', 'email', 'so_dien_thoai', 'ngay_sinh', 'gioi_tinh']
                        }
                    ]
                },
                {
                    model: DatLich,
                    as: 'datLich',
                    attributes: ['id', 'ma_dat_lich', 'ngay_kham', 'gio_kham', 'ly_do_kham']
                }
            ],
            limit: parseInt(limit),
            offset: offset,
            order: [['ngay_thanh_toan', 'DESC']],
            subQuery: false
        });

        res.json({
            success: true,
            data: {
                thanhtoans: rows,
                pagination: {
                    current_page: parseInt(page),
                    total_pages: Math.ceil(count / parseInt(limit)),
                    total_items: count,
                    items_per_page: parseInt(limit)
                }
            }
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách thanh toán:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy danh sách thanh toán',
            error: error.message
        });
    }
};

// Lấy chi tiết thanh toán
exports.layChiTiet = async (req, res) => {
    try {
        const { id } = req.params;
        const userRole = req.user.vai_tro;
        const userId = req.user.id;

        const thanhToan = await ThanhToan.findByPk(id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    attributes: ['id', 'ma_benh_nhan', 'nhom_mau', 'nguoi_dung_id'],
                    include: [
                        {
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['ho_ten', 'email', 'so_dien_thoai', 'ngay_sinh', 'gioi_tinh']
                        }
                    ]
                },
                {
                    model: DatLich,
                    as: 'datLich',
                    attributes: ['id', 'ma_dat_lich', 'ngay_kham', 'gio_kham', 'ly_do_kham']
                }
            ]
        });

        if (!thanhToan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin thanh toán'
            });
        }

        // KIỂM TRA QUYỀN TRUY CẬP - Bệnh nhân chỉ xem được thanh toán của mình
        if (userRole === 'Bệnh nhân') {
            if (thanhToan.benhNhan.nguoi_dung_id !== userId) {
                return res.status(403).json({
                    success: false,
                    message: 'Bạn không có quyền xem thông tin thanh toán này'
                });
            }
        }

        res.json({
            success: true,
            data: { thanhtoan: thanhToan }
        });
    } catch (error) {
        console.error('Lỗi lấy chi tiết thanh toán:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi lấy chi tiết thanh toán',
            error: error.message
        });
    }
};

// Tạo thanh toán mới
exports.taoMoi = async (req, res) => {
    try {
        const {
            benh_nhan_id,
            dat_lich_id,
            ho_so_benh_an_id,
            tong_tien,
            tien_kham,
            tien_thuoc,
            tien_dich_vu,
            giam_gia,
            bao_hiem_chi_tra,
            phuong_thuc_thanh_toan,
            trang_thai,
            ghi_chu
        } = req.body;

        // Validate
        if (!benh_nhan_id || !tong_tien || !phuong_thuc_thanh_toan) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp đầy đủ thông tin thanh toán'
            });
        }

        // Kiểm tra bệnh nhân tồn tại
        const benhNhan = await BenhNhan.findByPk(benh_nhan_id);
        if (!benhNhan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy bệnh nhân'
            });
        }

        // ✅ Kiểm tra đặt lịch tồn tại (nếu có)
        if (dat_lich_id) {
            const datLich = await DatLich.findByPk(dat_lich_id);
            if (!datLich) {
                return res.status(404).json({
                    success: false,
                    message: 'Không tìm thấy lịch khám'
                });
            }
        }

        // ✅ Tạo mã thanh toán tự động
        const ma_thanh_toan = taoMaThanhToan();
        console.log('✅ Mã thanh toán được tạo:', ma_thanh_toan);

        // ✅ Tính số tiền bệnh nhân phải trả
        const giamGiaValue = parseFloat(giam_gia || 0);
        const baoHiemValue = parseFloat(bao_hiem_chi_tra || 0);
        const benh_nhan_tra = parseFloat(tong_tien) - giamGiaValue - baoHiemValue;

        if (benh_nhan_tra < 0) {
            return res.status(400).json({
                success: false,
                message: 'Số tiền bệnh nhân trả không hợp lệ (âm)'
            });
        }

        const thanhToan = await ThanhToan.create({
            ma_thanh_toan, // ✅ Thêm mã thanh toán
            benh_nhan_id,
            dat_lich_id: dat_lich_id || null,
            ho_so_benh_an_id: ho_so_benh_an_id || null,
            tong_tien: parseFloat(tong_tien),
            tien_kham: parseFloat(tien_kham || 0),
            tien_thuoc: parseFloat(tien_thuoc || 0),
            tien_dich_vu: parseFloat(tien_dich_vu || 0),
            giam_gia: giamGiaValue,
            bao_hiem_chi_tra: baoHiemValue,
            benh_nhan_tra: benh_nhan_tra, // ✅ Tính và lưu
            phuong_thuc_thanh_toan,
            trang_thai: trang_thai || 'Chưa thanh toán', // ✅ Sửa enum đúng
            ngay_thanh_toan: trang_thai === 'Đã thanh toán' ? new Date() : null, // ✅ Sửa enum đúng
            nguoi_thu: req.user?.id || null, // ✅ Lưu ID nhân viên thu tiền
            ghi_chu: ghi_chu || ''
        });

        // Cập nhật trạng thái đặt lịch nếu đã thanh toán
        if (dat_lich_id && trang_thai === 'Đã thanh toán') {
            await DatLich.update(
                { trang_thai: 'Hoàn thành' },
                { where: { id: dat_lich_id } }
            );
        }

        const thanhToanWithDetails = await ThanhToan.findByPk(thanhToan.id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'email', 'so_dien_thoai']
                    }]
                },
                {
                    model: DatLich,
                    as: 'datLich',
                    attributes: ['id', 'ma_dat_lich', 'ngay_kham', 'gio_kham']
                }
            ]
        });

        console.log('✅ Tạo thanh toán thành công:', ma_thanh_toan, '- Bệnh nhân trả:', benh_nhan_tra);

        res.status(201).json({
            success: true,
            message: 'Tạo thanh toán thành công',
            data: { thanhtoan: thanhToanWithDetails }
        });
    } catch (error) {
        console.error('Lỗi tạo thanh toán:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tạo thanh toán',
            error: error.message
        });
    }
};

// Cập nhật thanh toán
exports.capNhat = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            tong_tien,
            tien_kham,
            tien_thuoc,
            tien_dich_vu,
            giam_gia,
            bao_hiem_chi_tra,
            phuong_thuc_thanh_toan,
            trang_thai,
            ghi_chu
        } = req.body;

        const thanhToan = await ThanhToan.findByPk(id);

        if (!thanhToan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin thanh toán'
            });
        }

        // ✅ Tính lại số tiền bệnh nhân trả nếu có thay đổi
        let benh_nhan_tra = thanhToan.benh_nhan_tra;
        if (tong_tien !== undefined || giam_gia !== undefined || bao_hiem_chi_tra !== undefined) {
            const tongTienValue = parseFloat(tong_tien !== undefined ? tong_tien : thanhToan.tong_tien);
            const giamGiaValue = parseFloat(giam_gia !== undefined ? giam_gia : thanhToan.giam_gia);
            const baoHiemValue = parseFloat(bao_hiem_chi_tra !== undefined ? bao_hiem_chi_tra : thanhToan.bao_hiem_chi_tra);
            benh_nhan_tra = tongTienValue - giamGiaValue - baoHiemValue;

            if (benh_nhan_tra < 0) {
                return res.status(400).json({
                    success: false,
                    message: 'Số tiền bệnh nhân trả không hợp lệ (âm)'
                });
            }
        }

        // Nếu chuyển sang đã thanh toán, cập nhật ngày thanh toán
        const updateData = {
            tong_tien: tong_tien !== undefined ? parseFloat(tong_tien) : thanhToan.tong_tien,
            tien_kham: tien_kham !== undefined ? parseFloat(tien_kham) : thanhToan.tien_kham,
            tien_thuoc: tien_thuoc !== undefined ? parseFloat(tien_thuoc) : thanhToan.tien_thuoc,
            tien_dich_vu: tien_dich_vu !== undefined ? parseFloat(tien_dich_vu) : thanhToan.tien_dich_vu,
            giam_gia: giam_gia !== undefined ? parseFloat(giam_gia) : thanhToan.giam_gia,
            bao_hiem_chi_tra: bao_hiem_chi_tra !== undefined ? parseFloat(bao_hiem_chi_tra) : thanhToan.bao_hiem_chi_tra,
            benh_nhan_tra, // ✅ Lưu số tiền đã tính
            phuong_thuc_thanh_toan: phuong_thuc_thanh_toan || thanhToan.phuong_thuc_thanh_toan,
            trang_thai: trang_thai || thanhToan.trang_thai,
            ghi_chu: ghi_chu !== undefined ? ghi_chu : thanhToan.ghi_chu
        };

        // ✅ Sửa ENUM value và thêm nguoi_thu
        if (trang_thai === 'Đã thanh toán' && thanhToan.trang_thai !== 'Đã thanh toán') {
            updateData.ngay_thanh_toan = new Date();
            updateData.nguoi_thu = req.user?.id || null; // ✅ Lưu ID nhân viên thu tiền

            // Cập nhật trạng thái đặt lịch nếu có
            if (thanhToan.dat_lich_id) {
                await DatLich.update(
                    { trang_thai: 'Hoàn thành' },
                    { where: { id: thanhToan.dat_lich_id } }
                );
            }
        }

        await thanhToan.update(updateData);

        const thanhToanUpdated = await ThanhToan.findByPk(id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'email', 'so_dien_thoai']
                    }]
                },
                {
                    model: DatLich,
                    as: 'datLich',
                    attributes: ['id', 'ma_dat_lich', 'ngay_kham', 'gio_kham']
                }
            ]
        });

        console.log('✅ Cập nhật thanh toán:', thanhToan.ma_thanh_toan, '- Bệnh nhân trả:', benh_nhan_tra);

        res.json({
            success: true,
            message: 'Cập nhật thanh toán thành công',
            data: { thanhtoan: thanhToanUpdated }
        });
    } catch (error) {
        console.error('Lỗi cập nhật thanh toán:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi cập nhật thanh toán',
            error: error.message
        });
    }
};

// Xác nhận thanh toán
exports.xacNhanThanhToan = async (req, res) => {
    try {
        const { id } = req.params;

        const thanhToan = await ThanhToan.findByPk(id);

        if (!thanhToan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin thanh toán'
            });
        }

        // ✅ Sửa ENUM value
        if (thanhToan.trang_thai === 'Đã thanh toán') {
            return res.status(400).json({
                success: false,
                message: 'Thanh toán này đã được xác nhận'
            });
        }

        // ✅ Sửa ENUM value và thêm nguoi_thu
        await thanhToan.update({
            trang_thai: 'Đã thanh toán',
            ngay_thanh_toan: new Date(),
            nguoi_thu: req.user?.id || null // ✅ Lưu ID nhân viên thu tiền
        });

        // Cập nhật trạng thái đặt lịch nếu có
        if (thanhToan.dat_lich_id) {
            await DatLich.update(
                { trang_thai: 'Hoàn thành' },
                { where: { id: thanhToan.dat_lich_id } }
            );
        }

        console.log('✅ Xác nhận thanh toán:', thanhToan.ma_thanh_toan, '- Người thu:', req.user?.id);

        res.json({
            success: true,
            message: 'Xác nhận thanh toán thành công',
            data: { thanhtoan: thanhToan }
        });
    } catch (error) {
        console.error('Lỗi xác nhận thanh toán:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi xác nhận thanh toán',
            error: error.message
        });
    }
};

// Xóa thanh toán
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        const thanhToan = await ThanhToan.findByPk(id);

        if (!thanhToan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin thanh toán'
            });
        }

        if (thanhToan.trang_thai === 'da_thanh_toan') {
            return res.status(400).json({
                success: false,
                message: 'Không thể xóa thanh toán đã được xác nhận'
            });
        }

        await thanhToan.destroy();

        res.json({
            success: true,
            message: 'Xóa thanh toán thành công'
        });
    } catch (error) {
        console.error('Lỗi xóa thanh toán:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi xóa thanh toán',
            error: error.message
        });
    }
};

// Thống kê doanh thu
exports.thongKeDoanhThu = async (req, res) => {
    try {
        const { tu_ngay, den_ngay } = req.query;

        let whereCondition = {
            trang_thai: 'da_thanh_toan'
        };

        if (tu_ngay && den_ngay) {
            whereCondition.ngay_thanh_toan = {
                [Op.between]: [new Date(tu_ngay), new Date(den_ngay)]
            };
        }

        const sequelize = require('../config/db');
        const result = await ThanhToan.findOne({
            where: whereCondition,
            attributes: [
                [sequelize.fn('SUM', sequelize.col('tong_tien')), 'tong_doanh_thu'],
                [sequelize.fn('COUNT', sequelize.col('id')), 'so_giao_dich']
            ],
            raw: true
        });

        res.json({
            success: true,
            data: {
                tong_doanh_thu: parseFloat(result.tong_doanh_thu) || 0,
                so_giao_dich: parseInt(result.so_giao_dich) || 0
            }
        });
    } catch (error) {
        console.error('Lỗi thống kê doanh thu:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi thống kê doanh thu',
            error: error.message
        });
    }
};

// ==================== THANH TOÁN ONLINE ====================

const vnpayService = require('../services/vnpay.service');
const db = require('../config/db'); // Sequelize instance
const { QueryTypes } = require('sequelize'); // ✅ Cần QueryTypes để query
const KhamXinViec = require('../models/khamxinviec.model');

/**
 * Tạo thanh toán online cho khám xin việc
 * POST /api/thanhtoan/tao-online
 */
exports.taoThanhToanOnline = async (req, res) => {
    try {
        const {
            goi_kham_id,
            loai_dich_vu,
            thong_tin_bo_sung // Thông tin thêm (công ty, vị trí, etc.)
        } = req.body;

        // ✅ BẢO MẬT: Lấy benh_nhan_id từ JWT token thay vì từ request body
        const nguoi_dung_id = req.user.id;
        const benhNhanRecord = await BenhNhan.findOne({
            where: { nguoi_dung_id },
            include: [{
                model: NguoiDung,
                as: 'nguoiDung',
                attributes: ['ho_ten', 'email', 'so_dien_thoai']
            }]
        });

        if (!benhNhanRecord) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bệnh nhân'
            });
        }

        const benh_nhan_id = benhNhanRecord.id;

        console.log('📥 Request thanh toán online:', { goi_kham_id, benh_nhan_id, loai_dich_vu, nguoi_dung_id });

        // Validate
        if (!goi_kham_id || !loai_dich_vu) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp đầy đủ thông tin: goi_kham_id, loai_dich_vu'
            });
        }

        // Sử dụng benhNhanRecord đã có thay vì query lại
        const benhNhan = benhNhanRecord;

        // Lấy thông tin gói khám và giá
        let goiKham, amount, orderInfo;

        if (loai_dich_vu === 'Khám xin việc') {
            // ✅ Sequelize query với replacements
            const rows = await db.query(
                'SELECT * FROM goi_kham_xin_viec WHERE id = ? LIMIT 1',
                {
                    replacements: [goi_kham_id],
                    type: QueryTypes.SELECT
                }
            );

            if (!rows || rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Không tìm thấy gói khám xin việc với ID: ' + goi_kham_id
                });
            }

            goiKham = rows[0];
            amount = parseFloat(goiKham.gia_goi);
            orderInfo = `Thanh toan goi kham xin viec - ${goiKham.ten_goi}`;

            console.log('✅ Tìm thấy gói khám:', goiKham.ten_goi, '- Giá:', amount);
        } else {
            return res.status(400).json({
                success: false,
                message: 'Loại dịch vụ không hợp lệ'
            });
        }

        // ✅ TẠO LỊCH KHÁM NGAY (TRƯỚC KHI THANH TOÁN) - CHỈ NẾU CHƯA CÓ
        let datLichId = req.body.dat_lich_id || null; // ✅ Nhận từ request nếu đã tạo trước
        let khamXinViecId = req.body.kham_xin_viec_id || null; // ✅ Nhận từ request nếu đã tạo trước

        if (loai_dich_vu === 'Khám xin việc' && !datLichId) {
            // ⚠️ CHỈ TẠO MỚI NẾU CHƯA CÓ (frontend chưa tạo)
            console.log('⚠️ Chưa có lịch khám - Tạo mới trong taoThanhToanOnline');
            try {
                // LẤY CHUYÊN KHOA TỪ GÓI KHÁM
                let chuyen_khoa_id = 17; // Default: Nội Khoa Tổng Quát
                const [chuyenKhoas] = await db.query(
                    'SELECT chuyen_khoa_id FROM goi_kham_chuyen_khoa WHERE goi_kham_id = ? ORDER BY thu_tu ASC LIMIT 1',
                    [goi_kham_id]
                );
                if (chuyenKhoas.length > 0) {
                    chuyen_khoa_id = chuyenKhoas[0].chuyen_khoa_id;
                }

                // TẠO MÃ ĐẶT LỊCH
                const generateMaDatLich = () => {
                    const now = new Date();
                    const year = now.getFullYear().toString().slice(-2);
                    const month = String(now.getMonth() + 1).padStart(2, '0');
                    const day = String(now.getDate()).padStart(2, '0');
                    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
                    return `DL${year}${month}${day}${random}`;
                };

                // TẠO ĐẶT LỊCH
                const DatLich = require('../models/DatLich');
                const datLich = await DatLich.create({
                    ma_dat_lich: generateMaDatLich(),
                    benh_nhan_id: benh_nhan_id,
                    bac_si_id: null,
                    chuyen_khoa_id: chuyen_khoa_id,
                    ngay_kham: thong_tin_bo_sung?.ngay_kham || null,
                    gio_kham: thong_tin_bo_sung?.gio_kham || null,
                    trang_thai: 'Chờ thanh toán', // ✅ Trạng thái mới
                    li_do_kham: `Khám xin việc - Gói: ${thong_tin_bo_sung?.ten_goi || 'Không xác định'}`,
                    loai_lich_kham_id: 4,
                    ghi_chu: 'Chờ thanh toán online'
                });
                datLichId = datLich.id;
                console.log('✅ Đã tạo đặt lịch ID:', datLichId);

                // TẠO RECORD KHÁM XIN VIỆC
                const KhamXinViec = require('../models/khamxinviec.model');
                const khamXinViec = await KhamXinViec.create({
                    dat_lich_id: datLichId,
                    benh_nhan_id: benh_nhan_id,
                    loai_kham: thong_tin_bo_sung?.loai_kham || 'Khám sức khỏe xin việc tổng quát',
                    cong_ty_tuyen_dung: thong_tin_bo_sung?.cong_ty || 'Chưa cung cấp',
                    vi_tri_ung_tuyen: thong_tin_bo_sung?.vi_tri || 'Chưa cung cấp',
                    ghi_chu_bac_si: 'Chờ thanh toán online'
                });
                khamXinViecId = khamXinViec.id;
                console.log('✅ Đã tạo lịch khám xin việc ID:', khamXinViecId);
            } catch (createError) {
                console.error('❌ Lỗi tạo lịch khám:', createError);
                // Không throw error - vẫn cho phép tạo thanh toán
            }
        } else if (loai_dich_vu === 'Khám xin việc' && datLichId) {
            // ✅ ĐÃ CÓ LỊCH KHÁM - Chỉ log thông tin
            console.log('✅ Sử dụng lịch khám đã tồn tại:');
            console.log(`   DatLich ID: ${datLichId}`);
            console.log(`   KhamXinViec ID: ${khamXinViecId || 'Chưa có'}`);
        }

        // Tạo record thanh toán
        try {
            const thanhToan = await ThanhToan.create({
                ma_thanh_toan: taoMaThanhToan(),
                benh_nhan_id,
                tong_tien: amount,
                benh_nhan_tra: amount,
                phuong_thuc_thanh_toan: 'Ví điện tử',
                loai_thanh_toan: 'Online',
                loai_dich_vu: loai_dich_vu,
                trang_thai: 'Chưa thanh toán',
                payment_gateway: 'VNPay',
                ghi_chu: JSON.stringify(thong_tin_bo_sung || {}),
                dat_lich_id: datLichId, // ✅ Link ngay với đặt lịch
                kham_xin_viec_id: khamXinViecId // ✅ Link ngay với khám xin việc
            });

            console.log('✅ Tạo thanh toán online:', thanhToan.ma_thanh_toan, '- Số tiền:', amount);

            // Tạo URL thanh toán VNPay
            const paymentUrl = vnpayService.createPaymentUrl({
                amount: amount,
                orderInfo: orderInfo,
                orderId: thanhToan.ma_thanh_toan,
                ipAddr: req.ip || req.connection.remoteAddress || '127.0.0.1'
            });

            console.log('🔗 Payment URL:', paymentUrl);

            const responseData = {
                success: true,
                message: 'Vui lòng thanh toán để hoàn tất đặt lịch',
                data: {
                    thanh_toan_id: thanhToan.id,
                    ma_thanh_toan: thanhToan.ma_thanh_toan,
                    so_tien: amount,
                    goi_kham: goiKham.ten_goi,
                    payment_url: paymentUrl,
                    expire_in: '15 phút'
                }
            };

            console.log('📤 Response gửi về frontend:', JSON.stringify(responseData, null, 2));
            res.json(responseData);
        } catch (dbError) {
            console.error('❌ Lỗi tạo record thanh toán:', dbError);
            throw new Error('Không thể tạo record thanh toán: ' + dbError.message);
        }
    } catch (error) {
        console.error('❌ Lỗi tạo thanh toán online:', error);
        console.error('❌ Stack:', error.stack);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tạo thanh toán online: ' + error.message,
            error: error.message
        });
    }
};

/**
 * Tạo thanh toán online cho hóa đơn đã tồn tại
 * POST /api/thanh-toan/tao-online-hoa-don
 */
exports.taoThanhToanOnlineHoaDon = async (req, res) => {
    try {
        const { thanh_toan_id } = req.body;
        const nguoi_dung_id = req.user.id;

        console.log('📥 Request thanh toán online hóa đơn:', { thanh_toan_id, nguoi_dung_id });

        // Validate
        if (!thanh_toan_id) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp thanh_toan_id'
            });
        }

        // Lấy thông tin thanh toán
        const thanhToan = await ThanhToan.findOne({
            where: { id: thanh_toan_id },
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung'
                    }]
                },
                {
                    model: DatLich,
                    as: 'datLich'
                }
            ]
        });

        if (!thanhToan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy hóa đơn'
            });
        }

        // Kiểm tra quyền sở hữu
        if (thanhToan.benhNhan.nguoi_dung_id !== nguoi_dung_id) {
            return res.status(403).json({
                success: false,
                message: 'Bạn không có quyền thanh toán hóa đơn này'
            });
        }

        // Kiểm tra trạng thái
        if (thanhToan.trang_thai === 'Đã thanh toán') {
            return res.status(400).json({
                success: false,
                message: 'Hóa đơn này đã được thanh toán'
            });
        }

        // Cập nhật phương thức thanh toán
        await thanhToan.update({
            phuong_thuc_thanh_toan: 'Ví điện tử',
            loai_thanh_toan: 'Online',
            payment_gateway: 'VNPay'
        });

        const amount = parseFloat(thanhToan.tong_tien);
        const orderInfo = `Thanh toan hoa don #${thanhToan.id} - ${thanhToan.loai_dich_vu || 'Kham benh'}`;

        // Tạo URL thanh toán VNPay
        const paymentUrl = vnpayService.createPaymentUrl({
            amount: amount,
            orderInfo: orderInfo,
            orderId: thanhToan.ma_thanh_toan,
            ipAddr: req.ip || req.connection.remoteAddress || '127.0.0.1'
        });

        console.log('✅ Tạo link thanh toán cho hóa đơn:', thanhToan.ma_thanh_toan, '- Số tiền:', amount);
        console.log('🔗 Payment URL:', paymentUrl);

        res.json({
            success: true,
            message: 'Vui lòng thanh toán để hoàn tất',
            paymentUrl: paymentUrl,
            data: {
                thanh_toan_id: thanhToan.id,
                ma_thanh_toan: thanhToan.ma_thanh_toan,
                so_tien: amount,
                expire_in: '15 phút'
            }
        });
    } catch (error) {
        console.error('❌ Lỗi tạo thanh toán online hóa đơn:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi tạo thanh toán online: ' + error.message
        });
    }
};

/**
 * Callback từ VNPay sau khi thanh toán
 * GET /api/thanhtoan/vnpay-callback
 */
exports.vnpayCallback = async (req, res) => {
    try {
        const vnp_Params = req.query;

        console.log('🔔 VNPay callback received:', vnp_Params.vnp_TxnRef);

        // 1. Verify chữ ký (BỎ QUA NẾU LÀ MOCK HASH)
        const isMockHash = vnp_Params.vnp_SecureHash?.startsWith('mock_hash_');

        if (!isMockHash) {
            const isValid = vnpayService.verifyReturnUrl(vnp_Params);
            if (!isValid) {
                console.error('❌ VNPay signature invalid');
                return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3001'}/thanh-toan-ket-qua?${new URLSearchParams(vnp_Params).toString()}`);
            }
        } else {
            console.log('🧪 Mock payment detected - skip signature validation');
        }

        // 2. Lấy thông tin thanh toán
        const thanhToan = await ThanhToan.findOne({
            where: { ma_thanh_toan: vnp_Params.vnp_TxnRef }
        });

        if (!thanhToan) {
            console.error('❌ Không tìm thấy thanh toán:', vnp_Params.vnp_TxnRef);
            return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3001'}/thanh-toan-ket-qua?${new URLSearchParams(vnp_Params).toString()}`);
        }

        // 3. Parse response code
        const result = vnpayService.parseResponseCode(vnp_Params.vnp_ResponseCode);

        if (result.success && vnp_Params.vnp_ResponseCode === '00') {
            // ✅ THANH TOÁN THÀNH CÔNG

            // Cập nhật trạng thái thanh toán
            await thanhToan.update({
                trang_thai: 'Đã thanh toán',
                ngay_thanh_toan: new Date(),
                transaction_id: vnp_Params.vnp_TransactionNo,
                payment_metadata: JSON.stringify(vnp_Params)
            });

            console.log('✅ Thanh toán thành công:', thanhToan.ma_thanh_toan);

            // ✅ CHỈ CẬP NHẬT TRẠNG THÁI CHO KHÁM XIN VIỆC (KHÔNG TẠO MỚI)
            if (thanhToan.loai_dich_vu === 'Khám xin việc') {
                try {
                    // ✅ KIỂM TRA XEM ĐÃ CÓ LỊCH KHÁM CHƯA
                    if (thanhToan.dat_lich_id && thanhToan.kham_xin_viec_id) {
                        // ✅ ĐÃ CÓ - CHỈ CẬP NHẬT TRẠNG THÁI
                        console.log('✅ Lịch khám đã tồn tại - Chỉ cập nhật trạng thái');
                        console.log(`   DatLich ID: ${thanhToan.dat_lich_id}`);
                        console.log(`   KhamXinViec ID: ${thanhToan.kham_xin_viec_id}`);

                        // Cập nhật trạng thái đặt lịch thành "Chờ xác nhận"
                        const DatLich = require('../models/DatLich');
                        await DatLich.update(
                            { trang_thai: 'Chờ xác nhận' },
                            { where: { id: thanhToan.dat_lich_id } }
                        );

                        console.log('✅ Đã cập nhật trạng thái lịch khám thành "Chờ xác nhận"');
                        console.log('✅ Đã liên kết thanh toán với lịch khám');
                    } else {
                        // ⚠️ CHƯA CÓ - TẠO MỚI (trường hợp thanh toán trước)
                        console.log('⚠️ Chưa có lịch khám - Tạo mới từ callback');

                        // Parse thông tin từ ghi_chu
                        const thongTinBoSung = JSON.parse(thanhToan.ghi_chu || '{}');

                        // ✅ LẤY CHUYÊN KHOA TỪ GÓI KHÁM
                        let chuyen_khoa_id = 17; // Default: Nội Khoa Tổng Quát

                        if (thanhToan.goi_kham_id) {
                            const db = require('../config/db');
                            const [chuyenKhoas] = await db.query(`
                                SELECT chuyen_khoa_id 
                                FROM goi_kham_chuyen_khoa 
                                WHERE goi_kham_id = ?
                                ORDER BY thu_tu ASC
                                LIMIT 1
                            `, [thanhToan.goi_kham_id]);

                            if (chuyenKhoas.length > 0) {
                                chuyen_khoa_id = chuyenKhoas[0].chuyen_khoa_id;
                                console.log(`✅ Lấy được chuyên khoa ID ${chuyen_khoa_id} từ gói khám`);
                            }
                        }

                        // TẠO MÃ ĐẶT LỊCH TỰ ĐỘNG
                        const generateMaDatLich = () => {
                            const now = new Date();
                            const year = now.getFullYear().toString().slice(-2);
                            const month = String(now.getMonth() + 1).padStart(2, '0');
                            const day = String(now.getDate()).padStart(2, '0');
                            const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
                            return `DL${year}${month}${day}${random}`;
                        };

                        // 1. TẠO ĐẶT LỊCH
                        const DatLich = require('../models/DatLich');
                        const datLich = await DatLich.create({
                            ma_dat_lich: generateMaDatLich(),
                            benh_nhan_id: thanhToan.benh_nhan_id,
                            bac_si_id: null,
                            chuyen_khoa_id: chuyen_khoa_id,
                            ngay_kham: thongTinBoSung.ngay_kham || null,
                            gio_kham: thongTinBoSung.gio_kham || null,
                            trang_thai: 'Chờ xác nhận',
                            li_do_kham: `Khám xin việc - Gói: ${thongTinBoSung.ten_goi || 'Không xác định'}`,
                            loai_lich_kham_id: 4,
                            ghi_chu: `Thanh toán online - Mã: ${thanhToan.ma_thanh_toan}`
                        });

                        console.log('✅ Đã tạo đặt lịch ID:', datLich.id);

                        // 2. TẠO KHÁM XIN VIỆC
                        const KhamXinViec = require('../models/khamxinviec.model');
                        const khamXinViec = await KhamXinViec.create({
                            dat_lich_id: datLich.id,
                            benh_nhan_id: thanhToan.benh_nhan_id,
                            loai_kham: thongTinBoSung.loai_kham || 'Khám sức khỏe xin việc tổng quát',
                            cong_ty_tuyen_dung: thongTinBoSung.cong_ty || 'Chưa cung cấp',
                            vi_tri_ung_tuyen: thongTinBoSung.vi_tri || 'Chưa cung cấp',
                            ghi_chu_bac_si: `Thanh toán online - Mã: ${thanhToan.ma_thanh_toan}`
                        });

                        console.log('✅ Đã tạo lịch khám xin việc ID:', khamXinViec.id);

                        // 3. LINK THANH TOÁN
                        await thanhToan.update({
                            kham_xin_viec_id: khamXinViec.id,
                            dat_lich_id: datLich.id
                        });

                        console.log('✅ Đã liên kết thanh toán với lịch khám');
                    }

                } catch (createError) {
                    console.log('❌ Chi tiết lỗi tạo lịch:', createError.message);
                    console.log('Stack:', createError.stack);
                    // Không block callback
                }
            }

            // Redirect về frontend - trang kết quả đã có sẵn
            return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3001'}/thanh-toan-ket-qua?ma=${thanhToan.ma_thanh_toan}&status=success`);
        } else {
            // ❌ THANH TOÁN THẤT BẠI

            await thanhToan.update({
                trang_thai: 'Thất bại',
                ghi_chu: `Thanh toán thất bại: ${result.message}`,
                payment_metadata: JSON.stringify(vnp_Params)
            });

            console.log('❌ Thanh toán thất bại:', result.message);

            return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3001'}/thanh-toan-ket-qua?ma=${thanhToan.ma_thanh_toan}&status=failed`);
        }
    } catch (error) {
        console.error('❌ VNPay callback error:', error);
        return res.redirect(`${process.env.FRONTEND_URL || 'http://localhost:3001'}/thanh-toan-ket-qua?error=system-error`);
    }
};

/**
 * Kiểm tra trạng thái thanh toán
 * GET /api/thanhtoan/kiem-tra/:ma_thanh_toan
 */
exports.kiemTraTrangThai = async (req, res) => {
    try {
        const { ma_thanh_toan } = req.params;

        const thanhToan = await ThanhToan.findOne({
            where: { ma_thanh_toan },
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'email', 'so_dien_thoai']
                    }]
                }
            ]
        });

        if (!thanhToan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thanh toán'
            });
        }

        res.json({
            success: true,
            data: {
                thanhtoan: thanhToan,
                is_paid: thanhToan.trang_thai === 'Đã thanh toán'
            }
        });
    } catch (error) {
        console.error('Lỗi kiểm tra trạng thái:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi khi kiểm tra trạng thái thanh toán',
            error: error.message
        });
    }
};

module.exports = exports;

