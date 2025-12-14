const { BacSi, NguoiDung, ChuyenKhoa, BenhNhan, HoSoBenhAn, DatLich, DeXuatTaiKham } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách bác sĩ
const layDanhSach = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.query;

        const whereCondition = {};
        if (chuyen_khoa_id) {
            whereCondition.chuyen_khoa_id = chuyen_khoa_id;
        }

        const bacSis = await BacSi.findAll({
            where: whereCondition,
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai', 'gioi_tinh']
                },
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa']
                }
            ]
        });

        // Merge thông tin bác sĩ với thông tin người dùng
        const result = bacSis.map(bs => ({
            id: bs.id,
            ma_bac_si: bs.ma_bac_si,
            chuyen_khoa_id: bs.chuyen_khoa_id,
            ho_ten: bs.nguoiDung ? bs.nguoiDung.ho_ten : null,
            anh_dai_dien: bs.anh_dai_dien,
            nguoiDung: bs.nguoiDung ? {
                id: bs.nguoiDung.id,
                ho_ten: bs.nguoiDung.ho_ten,
                email: bs.nguoiDung.email,
                so_dien_thoai: bs.nguoiDung.so_dien_thoai,
                gioi_tinh: bs.nguoiDung.gioi_tinh
            } : null,
            chuyenKhoa: bs.chuyenKhoa ? {
                id: bs.chuyenKhoa.id,
                ten_chuyen_khoa: bs.chuyenKhoa.ten_chuyen_khoa
            } : null,
            hoc_vi: bs.hoc_vi,
            hoc_van: bs.hoc_vi,
            chung_chi: bs.chung_chi,
            kinh_nghiem: bs.kinh_nghiem,
            mo_ta: bs.mo_ta,
            gia_kham: bs.gia_kham,
            danh_gia_trung_binh: bs.danh_gia_trung_binh || 0,
            so_luot_danh_gia: bs.so_luot_danh_gia || 0,
            trang_thai: bs.trang_thai
        }));

        return res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách bác sĩ:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách bác sĩ',
            error: error.message
        });
    }
};

// Lấy chi tiết bác sĩ
const chiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const bacSi = await BacSi.findByPk(id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai']
                },
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa']
                }
            ]
        });

        if (!bacSi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy bác sĩ'
            });
        }

        const result = {
            id: bacSi.id,
            ma_bac_si: bacSi.ma_bac_si,
            chuyen_khoa_id: bacSi.chuyen_khoa_id,
            ho_ten: bacSi.nguoiDung ? bacSi.nguoiDung.ho_ten : null,
            anh_dai_dien: bacSi.anh_dai_dien,
            nguoiDung: bacSi.nguoiDung ? {
                id: bacSi.nguoiDung.id,
                ho_ten: bacSi.nguoiDung.ho_ten,
                email: bacSi.nguoiDung.email,
                so_dien_thoai: bacSi.nguoiDung.so_dien_thoai
            } : null,
            chuyenKhoa: bacSi.chuyenKhoa ? {
                id: bacSi.chuyenKhoa.id,
                ten_chuyen_khoa: bacSi.chuyenKhoa.ten_chuyen_khoa
            } : null,
            hoc_vi: bacSi.hoc_vi,
            hoc_van: bacSi.hoc_vi,
            chung_chi: bacSi.chung_chi,
            kinh_nghiem: bacSi.kinh_nghiem,
            mo_ta: bacSi.mo_ta,
            gia_kham: bacSi.gia_kham,
            danh_gia_trung_binh: bacSi.danh_gia_trung_binh || 0,
            so_luot_danh_gia: bacSi.so_luot_danh_gia || 0,
            trang_thai: bacSi.trang_thai
        };

        return res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Lỗi lấy chi tiết bác sĩ:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Lấy danh sách bệnh nhân đã khám của bác sĩ
const layDanhSachBenhNhan = async (req, res) => {
    try {
        const nguoiDungId = req.nguoiDung?.id; // Lấy từ token (middleware auth)

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm bác sĩ theo nguoi_dung_id
        const bacSi = await BacSi.findOne({
            where: { nguoi_dung_id: nguoiDungId }
        });

        if (!bacSi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bác sĩ'
            });
        }

        // Lấy danh sách bệnh nhân đã khám qua bảng DatLich
        const danhSachBenhNhan = await BenhNhan.findAll({
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai', 'ngay_sinh', 'gioi_tinh', 'dia_chi', 'cccd'] // ✅ Thêm cccd
                },
                {
                    model: DatLich,
                    as: 'datLich', // ✅ Sửa từ 'datLichs' thành 'datLich'
                    where: {
                        bac_si_id: bacSi.id,
                        trang_thai: {
                            [Op.in]: ['Hoàn thành', 'Đang khám']
                        }
                    },
                    required: true,
                    attributes: ['id', 'ngay_kham', 'trang_thai'],
                    order: [['ngay_kham', 'DESC']]
                }
            ],
            attributes: [
                'id', 'ma_benh_nhan', 'nguoi_dung_id', 'tien_su_benh', 'di_ung',
                'bao_hiem_y_te', 'nguoi_lien_he_khan_cap', 'sdt_lien_he_khan_cap', 'quan_he_nguoi_lien_he' // ✅ Thêm các trường mới
            ],
            group: ['BenhNhan.id']
        });

        // Format kết quả
        const result = danhSachBenhNhan.map(bn => ({
            id: bn.id,
            ma_benh_nhan: bn.ma_benh_nhan,
            ho_ten: bn.nguoiDung?.ho_ten || '',
            ngay_sinh: bn.nguoiDung?.ngay_sinh || '',
            gioi_tinh: bn.nguoiDung?.gioi_tinh || '',
            so_dien_thoai: bn.nguoiDung?.so_dien_thoai || '',
            dia_chi: bn.nguoiDung?.dia_chi || '',
            email: bn.nguoiDung?.email || '',
            cccd: bn.nguoiDung?.cccd || null, // ✅ Thêm CCCD
            tien_su_benh: bn.tien_su_benh || '',
            di_ung_thuoc: bn.di_ung || '', // ✅ Map từ 'di_ung' ra 'di_ung_thuoc' cho frontend
            bao_hiem_y_te: bn.bao_hiem_y_te || null, // ✅ Thêm mã BHYT
            nguoi_lien_he_khan_cap: bn.nguoi_lien_he_khan_cap || null, // ✅ Thêm tên người liên hệ
            sdt_lien_he_khan_cap: bn.sdt_lien_he_khan_cap || null, // ✅ Thêm SĐT người liên hệ
            quan_he_nguoi_lien_he: bn.quan_he_nguoi_lien_he || null, // ✅ Thêm quan hệ
            so_lan_kham: bn.datLich?.length || 0,
            ngay_kham_gan_nhat: bn.datLich?.[0]?.ngay_kham || null
        }));

        return res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách bệnh nhân:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Lấy hồ sơ bệnh án của bệnh nhân (cho bác sĩ xem)
const layHoSoBenhNhan = async (req, res) => {
    try {
        const { benhNhanId } = req.params;
        const nguoiDungId = req.nguoiDung?.id;

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm bác sĩ
        const bacSi = await BacSi.findOne({
            where: { nguoi_dung_id: nguoiDungId }
        });

        if (!bacSi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bác sĩ'
            });
        }

        // Lấy hồ sơ bệnh án
        const hoSoBenhAn = await HoSoBenhAn.findAll({
            where: {
                benh_nhan_id: benhNhanId,
                bac_si_id: bacSi.id // Chỉ lấy hồ sơ do bác sĩ này tạo
            },
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'ngay_sinh', 'gioi_tinh']
                    }]
                },
                // ✅ THÊM: Include DeXuatTaiKham để check đã đề xuất chưa
                {
                    model: DeXuatTaiKham,
                    as: 'deXuatTaiKham',
                    required: false, // LEFT JOIN - vẫn lấy hồ sơ chưa có tái khám
                    attributes: ['id', 'ngay_de_xuat', 'trang_thai'] // ✅ FIX: Sửa tên cột từ ngay_tai_kham_du_kien → ngay_de_xuat
                }
            ],
            order: [['ngay_kham', 'DESC']]
        });

        const result = hoSoBenhAn.map(hs => ({
            id: hs.id,
            ma_ho_so: hs.ma_ho_so,
            ngay_kham: hs.ngay_kham,
            trieu_chung: hs.trieu_chung,
            chan_doan: hs.chan_doan,
            ket_luan: hs.ket_luan,
            ghi_chu: hs.ghi_chu,
            bac_si_ten: bacSi.nguoiDung?.ho_ten || '',
            // ✅ THÊM: Flag đánh dấu đã có đề xuất tái khám
            co_de_xuat_tai_kham: !!hs.deXuatTaiKham // true nếu có, false nếu không
        }));

        return res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Lỗi lấy hồ sơ bệnh án:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Lấy lịch khám của bác sĩ
const layLichKham = async (req, res) => {
    try {
        const nguoiDungId = req.nguoiDung?.id;
        const { ngay_kham, trang_thai } = req.query;

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm bác sĩ
        const bacSi = await BacSi.findOne({
            where: { nguoi_dung_id: nguoiDungId }
        });

        if (!bacSi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bác sĩ'
            });
        }

        // Điều kiện lọc
        const whereCondition = {
            bac_si_id: bacSi.id
        };

        if (ngay_kham) {
            whereCondition.ngay_kham = ngay_kham;
        }

        if (trang_thai) {
            whereCondition.trang_thai = trang_thai;
        }

        // Lấy danh sách lịch khám
        const lichKhamList = await DatLich.findAll({
            where: whereCondition,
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
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['ten_chuyen_khoa']
                }
            ],
            order: [
                ['ngay_kham', 'ASC'],
                ['gio_kham', 'ASC']
            ]
        });

        // Format kết quả - Ưu tiên lấy từ field dự phòng (cho trường hợp đặt cho người thân)
        const result = lichKhamList.map(lk => {
            console.log(`📋 Lịch ${lk.id} - Trạng thái: "${lk.trang_thai}" (type: ${typeof lk.trang_thai})`);

            // ✅ Lấy thông tin bệnh nhân - ưu tiên field dự phòng
            const benhNhanInfo = {
                id: lk.benhNhan?.id,
                ho_ten: lk.benh_nhan_ho_ten || lk.benhNhan?.nguoiDung?.ho_ten || '',
                so_dien_thoai: lk.benh_nhan_so_dien_thoai || lk.benhNhan?.nguoiDung?.so_dien_thoai || '',
                email: lk.benhNhan?.nguoiDung?.email || '',
                ngay_sinh: lk.benh_nhan_ngay_sinh || null,
                gioi_tinh: lk.benh_nhan_gioi_tinh || null,
                dia_chi: lk.benh_nhan_dia_chi || null,
                cccd: lk.benh_nhan_cccd || null
            };

            return {
                id: lk.id,
                ma_dat_lich: lk.ma_dat_lich,
                ngay_kham: lk.ngay_kham,
                gio_kham: lk.gio_kham,
                trang_thai: lk.trang_thai,
                ly_do_kham: lk.ly_do_kham,
                trieu_chung: lk.trieu_chung,
                ghi_chu: lk.ghi_chu,
                loai_lich_kham: lk.loai_lich_kham,
                kham_dinh_ky_id: lk.kham_dinh_ky_id,
                benh_nhan: benhNhanInfo,
                chuyen_khoa: lk.chuyenKhoa?.ten_chuyen_khoa || ''
            };
        });

        return res.status(200).json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Lỗi lấy lịch khám:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Cập nhật trạng thái lịch khám
const capNhatTrangThaiLichKham = async (req, res) => {
    try {
        const { id } = req.params;
        const { trang_thai } = req.body;
        const nguoiDungId = req.nguoiDung?.id;

        console.log('=== CẬP NHẬT TRẠNG THÁI ===');
        console.log('ID lịch khám:', id);
        console.log('Trạng thái mới:', trang_thai);
        console.log('Người dùng ID:', nguoiDungId);
        console.log('req.nguoiDung:', req.nguoiDung);

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm bác sĩ
        const bacSi = await BacSi.findOne({
            where: { nguoi_dung_id: nguoiDungId }
        });

        console.log('Bác sĩ tìm thấy:', bacSi?.id);

        if (!bacSi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bác sĩ'
            });
        }

        // Tìm lịch khám
        const lichKham = await DatLich.findOne({
            where: {
                id,
                bac_si_id: bacSi.id
            }
        });

        console.log('Lịch khám tìm thấy:', lichKham?.id);
        console.log('Trạng thái hiện tại:', `"${lichKham?.trang_thai}"`);
        console.log('Trạng thái mới từ request:', `"${trang_thai}"`);
        console.log('Type của trang_thai:', typeof trang_thai);

        if (!lichKham) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch khám'
            });
        }

        // ✅ KIỂM TRA: Không cho phép cập nhật nếu lịch đã hủy
        if (lichKham.trang_thai === 'Đã hủy') {
            return res.status(400).json({
                success: false,
                message: 'Không thể cập nhật trạng thái của lịch khám đã hủy'
            });
        }

        // ✅ KIỂM TRA: Không cho phép cập nhật nếu lịch đã hoàn thành
        if (lichKham.trang_thai === 'Hoàn thành' && trang_thai !== 'Hoàn thành') {
            return res.status(400).json({
                success: false,
                message: 'Không thể thay đổi trạng thái của lịch khám đã hoàn thành'
            });
        }

        // Cập nhật trạng thái - DÙNG RAW UPDATE
        const sequelize = require('../config/db');
        await sequelize.query(
            `UPDATE datlich SET trang_thai = :trangThai WHERE id = :id`,
            {
                replacements: { trangThai: trang_thai, id: id },
                type: sequelize.QueryTypes.UPDATE
            }
        );

        console.log('✅ Đã cập nhật trạng thái thành công!');

        // Kiểm tra lại giá trị trong database
        const [checkResult] = await sequelize.query(
            `SELECT id, trang_thai FROM datlich WHERE id = :id`,
            {
                replacements: { id: id },
                type: sequelize.QueryTypes.SELECT
            }
        );
        console.log('🔍 Giá trị sau khi cập nhật:', checkResult);

        return res.status(200).json({
            success: true,
            message: 'Cập nhật trạng thái thành công',
            data: {
                id: parseInt(id),
                trang_thai
            }
        });
    } catch (error) {
        console.error('❌ Lỗi cập nhật trạng thái:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Upload ảnh đại diện bác sĩ
const uploadAnhDaiDien = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng chọn file ảnh'
            });
        }

        // Tìm bác sĩ
        const bacSi = await BacSi.findByPk(id);
        if (!bacSi) {
            // Xóa file đã upload nếu không tìm thấy bác sĩ
            const fs = require('fs');
            if (fs.existsSync(req.file.path)) {
                fs.unlinkSync(req.file.path);
            }
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy bác sĩ'
            });
        }

        // Xóa ảnh cũ nếu có
        if (bacSi.anh_dai_dien) {
            const fs = require('fs');
            const path = require('path');
            const oldImagePath = path.join(__dirname, '../../', bacSi.anh_dai_dien);
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }
        }

        // Cập nhật đường dẫn ảnh mới
        const imagePath = `/uploads/bacsi/${req.file.filename}`;
        bacSi.anh_dai_dien = imagePath;
        bacSi.ngay_cap_nhat = new Date();
        await bacSi.save();

        return res.status(200).json({
            success: true,
            message: 'Upload ảnh đại diện thành công',
            data: {
                anh_dai_dien: imagePath
            }
        });
    } catch (error) {
        console.error('Lỗi upload ảnh:', error);
        // Xóa file đã upload nếu có lỗi
        if (req.file) {
            const fs = require('fs');
            if (fs.existsSync(req.file.path)) {
                fs.unlinkSync(req.file.path);
            }
        }
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Tạo hồ sơ bệnh án
const taoHoSoBenhAn = async (req, res) => {
    try {
        const {
            dat_lich_id,
            benh_nhan_id,
            trieu_chung,
            chan_doan,
            ket_luan,
            ghi_chu,
            don_thuoc
        } = req.body;

        const nguoiDungId = req.nguoiDung?.id;

        if (!nguoiDungId) {
            return res.status(401).json({
                success: false,
                message: 'Vui lòng đăng nhập'
            });
        }

        // Tìm bác sĩ
        const bacSi = await BacSi.findOne({
            where: { nguoi_dung_id: nguoiDungId },
            include: [{
                model: NguoiDung,
                as: 'nguoiDung',
                attributes: ['ho_ten']
            }]
        });

        if (!bacSi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bác sĩ'
            });
        }

        // Kiểm tra lịch khám
        const datLich = await DatLich.findOne({
            where: {
                id: dat_lich_id,
                bac_si_id: bacSi.id
            }
        });

        if (!datLich) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch khám'
            });
        }

        // Tạo hồ sơ bệnh án (bảng không có trường ma_ho_so, ket_luan)
        // Mapping: ket_luan -> ke_hoach_dieu_tri
        const hoSoBenhAn = await HoSoBenhAn.create({
            dat_lich_id,
            benh_nhan_id,
            bac_si_id: bacSi.id,
            ngay_kham: datLich.ngay_kham,
            trieu_chung,
            chan_doan,
            ke_hoach_dieu_tri: ket_luan, // Mapping ket_luan vào ke_hoach_dieu_tri
            ghi_chu
        });

        // Cập nhật trạng thái lịch khám thành "Hoàn thành" nếu chưa
        if (datLich.trang_thai !== 'Hoàn thành') {
            await datLich.update({ trang_thai: 'Hoàn thành' });
        }

        return res.status(201).json({
            success: true,
            message: 'Tạo hồ sơ bệnh án thành công',
            data: {
                id: hoSoBenhAn.id,
                ngay_kham: hoSoBenhAn.ngay_kham,
                trieu_chung: hoSoBenhAn.trieu_chung,
                chan_doan: hoSoBenhAn.chan_doan,
                ke_hoach_dieu_tri: hoSoBenhAn.ke_hoach_dieu_tri,
                ghi_chu: hoSoBenhAn.ghi_chu,
                bac_si_ten: bacSi.nguoiDung?.ho_ten || ''
            }
        });
    } catch (error) {
        console.error('Lỗi tạo hồ sơ bệnh án:', error);
        return res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Lấy danh sách bác sĩ theo chuyên khoa
const layDanhSachTheoChuyenKhoa = async (req, res) => {
    try {
        const { chuyen_khoa_id } = req.params;

        const bacSis = await BacSi.findAll({
            where: {
                chuyen_khoa_id: chuyen_khoa_id,
                trang_thai: 'Đang làm việc'
            },
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai', 'gioi_tinh']
                },
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa']
                }
            ]
        });

        // Format dữ liệu trả về
        const result = bacSis.map(bs => ({
            id: bs.id,
            ma_bac_si: bs.ma_bac_si,
            chuyen_khoa_id: bs.chuyen_khoa_id,
            ho_ten: bs.nguoiDung?.ho_ten || '',
            anh_dai_dien: bs.anh_dai_dien,
            hoc_vi: bs.hoc_vi,
            chuyen_mon: bs.chuyenKhoa?.ten_chuyen_khoa || '',
            kinh_nghiem: bs.kinh_nghiem,
            gia_kham: bs.gia_kham || 200000
        }));

        res.json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách bác sĩ theo chuyên khoa:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách bác sĩ'
        });
    }
};

// Lấy thống kê cá nhân của bác sĩ
const layThongKeCaNhan = async (req, res) => {
    try {
        const nguoiDungId = req.nguoiDung?.id;
        const { nam } = req.query;
        const year = nam || new Date().getFullYear();

        // Tìm bác sĩ
        const bacSi = await BacSi.findOne({
            where: { nguoi_dung_id: nguoiDungId }
        });

        if (!bacSi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bác sĩ'
            });
        }

        // Lấy tất cả lịch khám trong năm
        const startDate = new Date(`${year}-01-01`);
        const endDate = new Date(`${year}-12-31 23:59:59`);

        const lichKham = await DatLich.findAll({
            where: {
                bac_si_id: bacSi.id,
                ngay_kham: {
                    [Op.between]: [startDate, endDate]
                }
            },
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan'
                }
            ]
        });

        // Tính toán thống kê
        const tong_lich_kham = lichKham.length;
        const lich_kham_hoan_thanh = lichKham.filter(l => l.trang_thai === 'Hoàn thành').length;
        const lich_kham_huy = lichKham.filter(l => l.trang_thai === 'Đã hủy').length;
        const ty_le_hoan_thanh = tong_lich_kham > 0
            ? ((lich_kham_hoan_thanh / tong_lich_kham) * 100).toFixed(1)
            : 0;

        // Đếm bệnh nhân unique
        const benhNhanIds = [...new Set(lichKham.map(l => l.benh_nhan_id))];
        const tong_benh_nhan_kham = benhNhanIds.length;

        // Đếm bệnh nhân mới (lần đầu khám với bác sĩ này trong năm)
        let benh_nhan_moi = 0;
        for (const benhNhanId of benhNhanIds) {
            const lichTruocDo = await DatLich.count({
                where: {
                    bac_si_id: bacSi.id,
                    benh_nhan_id: benhNhanId,
                    ngay_kham: {
                        [Op.lt]: startDate
                    },
                    trang_thai: 'Hoàn thành'
                }
            });
            if (lichTruocDo === 0) benh_nhan_moi++;
        }

        // Tính đánh giá trung bình (giả sử có trường danh_gia trong DatLich)
        const lichCoDANH_GIA = lichKham.filter(l => l.danh_gia && l.danh_gia > 0);
        const tong_danh_gia = lichCoDANH_GIA.length;
        const danh_gia_trung_binh = tong_danh_gia > 0
            ? (lichCoDANH_GIA.reduce((sum, l) => sum + l.danh_gia, 0) / tong_danh_gia).toFixed(1)
            : 0;

        res.json({
            success: true,
            data: {
                tong_benh_nhan_kham,
                benh_nhan_moi,
                tong_lich_kham,
                lich_kham_hoan_thanh,
                lich_kham_huy,
                ty_le_hoan_thanh: parseFloat(ty_le_hoan_thanh),
                danh_gia_trung_binh: parseFloat(danh_gia_trung_binh),
                tong_danh_gia
            }
        });

    } catch (error) {
        console.error('Lỗi lấy thống kê cá nhân:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server'
        });
    }
};

// Lấy thống kê theo tháng
const layThongKeTheoThang = async (req, res) => {
    try {
        const nguoiDungId = req.nguoiDung?.id;
        const { nam } = req.query;
        const year = nam || new Date().getFullYear();

        const bacSi = await BacSi.findOne({
            where: { nguoi_dung_id: nguoiDungId }
        });

        if (!bacSi) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bác sĩ'
            });
        }

        const thongKeTheoThang = [];

        for (let month = 1; month <= 12; month++) {
            const startDate = new Date(year, month - 1, 1);
            const endDate = new Date(year, month, 0, 23, 59, 59);

            const lichKham = await DatLich.findAll({
                where: {
                    bac_si_id: bacSi.id,
                    ngay_kham: {
                        [Op.between]: [startDate, endDate]
                    }
                }
            });

            const benhNhanIds = [...new Set(lichKham.map(l => l.benh_nhan_id))];

            thongKeTheoThang.push({
                thang: month,
                so_benh_nhan: benhNhanIds.length,
                so_lich_kham: lichKham.length,
                lich_hoan_thanh: lichKham.filter(l => l.trang_thai === 'Hoàn thành').length,
                lich_huy: lichKham.filter(l => l.trang_thai === 'Đã hủy').length
            });
        }

        res.json({
            success: true,
            data: thongKeTheoThang
        });

    } catch (error) {
        console.error('Lỗi lấy thống kê theo tháng:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server'
        });
    }
};

module.exports = {
    layDanhSach,
    layDanhSachTheoChuyenKhoa,
    chiTiet,
    layDanhSachBenhNhan,
    layHoSoBenhNhan,
    taoHoSoBenhAn,
    layLichKham,
    capNhatTrangThaiLichKham,
    uploadAnhDaiDien,
    layThongKeCaNhan,
    layThongKeTheoThang
};
