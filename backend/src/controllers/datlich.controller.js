const { DatLich, BenhNhan, BacSi, ChuyenKhoa, NguoiDung, NgayNghi, LichLamViec } = require('../models');
const { sendMail } = require('../utils/sendMail');
const { generateQRCode } = require('../utils/qrCodeGenerator'); // ✅ Import QR generator
const { xacNhanLichKhamTemplate } = require('../utils/emailTemplates'); // ✅ Import email template
const { taoMaDatLich, taoMaBenhNhan } = require('../utils/generateCode');
const { CANCEL_POLICY } = require('../config/cancelPolicy');
const { Op } = require('sequelize');

// Đặt lịch khám (Bệnh nhân)
exports.datLich = async (req, res) => {
    try {
        const {
            bac_si_id,
            chuyen_khoa_id,
            ngay_kham,
            gio_kham,
            ly_do_kham,
            trieu_chung,
            // Thông tin bệnh nhân
            benh_nhan_ho_ten,
            benh_nhan_ngay_sinh,
            benh_nhan_gioi_tinh,
            benh_nhan_so_dien_thoai,
            benh_nhan_dia_chi,
            benh_nhan_cccd,
            benh_nhan_ma_bhyt,
            // Thông tin người thân (đặt lịch cho người thân)
            nguoi_than_ho_ten,
            nguoi_than_so_dien_thoai,
            nguoi_than_quan_he,
            // Thông tin liên hệ khẩn cấp (cho bệnh viện liên lạc khi cần)
            nguoi_lien_he_khan_cap,
            sdt_lien_he_khan_cap,
            quan_he_nguoi_lien_he
        } = req.body;

        // ✅ FIX: Lấy đúng ID từ middleware auth
        const nguoi_dung_id = req.user?.id || req.nguoiDung?.id;
        const benh_nhan_id = req.nguoiDung?.benhNhan?.id;

        // 🔍 LOG DEBUG - Kiểm tra dữ liệu nhận được
        console.log('📋 ĐẶT LỊCH - Dữ liệu nhận được:');
        console.log('   req.user:', req.user);
        console.log('   req.nguoiDung:', req.nguoiDung ? { id: req.nguoiDung.id, email: req.nguoiDung.email } : null);
        console.log('   👤 User ID (người đăng ký):', nguoi_dung_id, '⬅️ QUAN TRỌNG - Phải có giá trị!');
        console.log('   Họ tên BN:', benh_nhan_ho_ten);
        console.log('   CCCD:', benh_nhan_cccd);
        console.log('   BHYT:', benh_nhan_ma_bhyt);
        console.log('   Người thân:', nguoi_than_ho_ten, '-', nguoi_than_so_dien_thoai, '-', nguoi_than_quan_he);
        console.log('   🚨 Liên hệ khẩn cấp:', nguoi_lien_he_khan_cap, '-', sdt_lien_he_khan_cap, '-', quan_he_nguoi_lien_he);
        console.log('   Benh nhan ID:', benh_nhan_id);

        // ✅ PHÂN BIỆT: Đặt cho bản thân hay người thân
        const isDatChoNguoiThan = nguoi_than_quan_he ? true : false;
        console.log('   🏷️  Đặt cho:', isDatChoNguoiThan ? 'NGƯỜI THÂN' : 'BẢN THÂN');

        // ✅ Biến để lưu ID bệnh nhân cuối cùng (có thể là bản thân hoặc người thân)
        let finalBenhNhanId = benh_nhan_id;

        // ✅ CHỈ CẬP NHẬT THÔNG TIN USER KHI ĐẶT CHO BẢN THÂN
        if (nguoi_dung_id && !isDatChoNguoiThan) {
            console.log('✅ Đang cập nhật thông tin BẢN THÂN cho user ID:', nguoi_dung_id);

            // Cập nhật thông tin người dùng
            const [updatedRows1] = await NguoiDung.update({
                ho_ten: benh_nhan_ho_ten,
                ngay_sinh: benh_nhan_ngay_sinh,
                gioi_tinh: benh_nhan_gioi_tinh,
                so_dien_thoai: benh_nhan_so_dien_thoai,
                dia_chi: benh_nhan_dia_chi,
                cccd: benh_nhan_cccd || null
            }, {
                where: { id: nguoi_dung_id }
            });
            console.log(`   ✅ Đã cập nhật ${updatedRows1} dòng trong bảng nguoidung`);

            // Cập nhật thông tin bệnh nhân (BHYT + Liên hệ khẩn cấp)
            const [updatedRows2] = await BenhNhan.update({
                bao_hiem_y_te: benh_nhan_ma_bhyt || null,
                nguoi_lien_he_khan_cap: nguoi_lien_he_khan_cap || null,
                sdt_lien_he_khan_cap: sdt_lien_he_khan_cap || null,
                quan_he_nguoi_lien_he: quan_he_nguoi_lien_he || null
            }, {
                where: { nguoi_dung_id: nguoi_dung_id }
            });
            console.log(`   ✅ Đã cập nhật ${updatedRows2} dòng trong bảng benhnhan (BHYT + liên hệ khẩn cấp)`);
        } else if (isDatChoNguoiThan) {
            console.log('✅ Đặt cho NGƯỜI THÂN - Tạo bệnh nhân mới');

            // ✅ TẠO MỚI bệnh nhân cho người thân (không liên kết với nguoi_dung_id)
            const maBenhNhanMoi = taoMaBenhNhan();

            const benhNhanMoi = await BenhNhan.create({
                ma_benh_nhan: maBenhNhanMoi,
                nguoi_dung_id: null, // Người thân không có tài khoản
                bao_hiem_y_te: benh_nhan_ma_bhyt || null,
                nguoi_lien_he_khan_cap: nguoi_lien_he_khan_cap || null,
                sdt_lien_he_khan_cap: sdt_lien_he_khan_cap || null,
                quan_he_nguoi_lien_he: quan_he_nguoi_lien_he || null
            });

            finalBenhNhanId = benhNhanMoi.id;
            console.log(`   ✅ Đã tạo bệnh nhân mới ID: ${finalBenhNhanId}, Mã: ${maBenhNhanMoi}`);
            console.log(`   📋 Thông tin: ${benh_nhan_ho_ten} - ${benh_nhan_so_dien_thoai}`);
            console.log(`   🚨 Liên hệ khẩn cấp: ${nguoi_lien_he_khan_cap} - ${sdt_lien_he_khan_cap} - ${quan_he_nguoi_lien_he}`);
        }

        // ✅ VALIDATION: Kiểm tra ngày khám không được là ngày quá khứ
        const today = new Date();
        today.setHours(0, 0, 0, 0); // Reset về đầu ngày
        const selectedDate = new Date(ngay_kham);
        selectedDate.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            return res.status(400).json({
                success: false,
                message: 'Không thể đặt lịch cho ngày trong quá khứ. Vui lòng chọn ngày từ hôm nay trở đi.'
            });
        }

        // ✅ VALIDATION: Nếu đặt lịch cho hôm nay, kiểm tra giờ khám
        const now = new Date();
        if (selectedDate.getTime() === today.getTime()) {
            const [hours, minutes] = gio_kham.split(':').map(Number);
            const appointmentTime = new Date(today);
            appointmentTime.setHours(hours, minutes, 0, 0);

            // Phải đặt trước ít nhất 30 phút
            const minTime = new Date(now.getTime() + 30 * 60 * 1000);

            if (appointmentTime < minTime) {
                return res.status(400).json({
                    success: false,
                    message: 'Giờ khám phải sau thời gian hiện tại ít nhất 30 phút. Vui lòng chọn giờ khác.'
                });
            }
        }

        // ✅ CHECK 1: KIỂM TRA NGÀY NGHỈ/NGÀY LỄ
        const isNgayNghi = await NgayNghi.findOne({
            where: { ngay_nghi: ngay_kham }
        });

        if (isNgayNghi) {
            return res.status(400).json({
                success: false,
                message: `${isNgayNghi.ten_ngay_le} - Bệnh viện nghỉ. Vui lòng chọn ngày khác.`,
                data: {
                    ngay_le: isNgayNghi.ten_ngay_le,
                    loai: isNgayNghi.loai
                }
            });
        }

        // ✅ CHECK 2: KIỂM TRA NGÀY LÀM VIỆC (Thứ 2-6)
        // Sử dụng lại biến selectedDate đã khai báo ở trên
        const dayOfWeek = selectedDate.getDay(); // 0 = Chủ nhật, 6 = Thứ 7

        if (dayOfWeek === 0 || dayOfWeek === 6) {
            const dayName = dayOfWeek === 0 ? 'Chủ nhật' : 'Thứ 7';
            return res.status(400).json({
                success: false,
                message: `${dayName} - Bệnh viện nghỉ. Vui lòng chọn ngày trong tuần (Thứ 2-6).`
            });
        }

        // ✅ CHECK 3: KIỂM TRA LỊCH LÀM VIỆC BÁC SĨ (Nếu có trong DB)
        let lichLamViec = await LichLamViec.findOne({
            where: {
                bac_si_id,
                ngay_lam_viec: ngay_kham,
                trang_thai: 'Đang làm việc'
            }
        });

        // ✅ FALLBACK: Nếu không có lịch cụ thể, mặc định thứ 2-6 là 8h-17h (NHẤT QUÁN VỚI VALIDATION API)
        if (!lichLamViec) {
            console.log('⚠️ Không có lịch làm việc cụ thể, sử dụng mặc định 08:00-17:00');
            lichLamViec = {
                ca_lam_viec: 'Cả ngày',
                gio_bat_dau: '08:00:00',
                gio_ket_thuc: '17:00:00'
            };
        }

        // ✅ CHECK 4: KIỂM TRA GIỜ KHÁM CÓ TRONG CA LÀM VIỆC KHÔNG
        const gioKhamTime = new Date(`2000-01-01 ${gio_kham}`);
        const gioBatDau = new Date(`2000-01-01 ${lichLamViec.gio_bat_dau}`);
        const gioKetThuc = new Date(`2000-01-01 ${lichLamViec.gio_ket_thuc}`);

        if (gioKhamTime < gioBatDau || gioKhamTime > gioKetThuc) {
            return res.status(400).json({
                success: false,
                message: `Bác sĩ chỉ làm việc từ ${lichLamViec.gio_bat_dau} đến ${lichLamViec.gio_ket_thuc}. Vui lòng chọn giờ khác.`,
                data: {
                    ca_lam_viec: lichLamViec.ca_lam_viec,
                    gio_bat_dau: lichLamViec.gio_bat_dau,
                    gio_ket_thuc: lichLamViec.gio_ket_thuc
                }
            });
        }

        console.log(`✅ Validation passed: Bác sĩ làm việc ${lichLamViec.ca_lam_viec}, ${lichLamViec.gio_bat_dau}-${lichLamViec.gio_ket_thuc}`);

        // ==================== KIỂM TRA XUNG ĐỘT LỊCH HẸN (Cho phép tối đa 3 BN/khung giờ) ====================
        const MAX_BENH_NHAN_MOI_KHUNG_GIO = 3;

        const soLichDaDat = await DatLich.count({
            where: {
                bac_si_id,
                ngay_kham,
                gio_kham,
                trang_thai: {
                    [Op.notIn]: ['Đã hủy', 'Không đến']
                }
            }
        });

        console.log(`📊 Khung giờ ${gio_kham} - Đã có ${soLichDaDat}/${MAX_BENH_NHAN_MOI_KHUNG_GIO} bệnh nhân`);

        if (soLichDaDat >= MAX_BENH_NHAN_MOI_KHUNG_GIO) {
            return res.status(400).json({
                success: false,
                message: `Khung giờ ${gio_kham} đã đầy (${soLichDaDat}/${MAX_BENH_NHAN_MOI_KHUNG_GIO} bệnh nhân). Vui lòng chọn giờ khác.`,
                data: {
                    so_da_dat: soLichDaDat,
                    so_toi_da: MAX_BENH_NHAN_MOI_KHUNG_GIO,
                    gio_kham: gio_kham
                }
            });
        }

        // ✅ Tạo mã đặt lịch duy nhất (UUID-based, thread-safe, không có race condition)
        const maDatLich = taoMaDatLich();
        console.log('✅ Mã đặt lịch được tạo:', maDatLich);

        // ✅ Lấy tên người dùng nếu đặt cho bản thân
        let hoTenBenhNhan = benh_nhan_ho_ten;
        if (!isDatChoNguoiThan) {
            // Đặt cho bản thân → lấy tên từ NguoiDung
            const nguoiDung = await NguoiDung.findByPk(nguoi_dung_id);
            hoTenBenhNhan = nguoiDung?.ho_ten || benh_nhan_ho_ten;
        }

        // ✅ Tự động phát hiện loại lịch khám
        let loaiLichKham = req.body.loai_lich_kham || 'Khám thường'; // ✅ Ưu tiên giá trị từ request
        const lyDoKhamLower = ly_do_kham?.toLowerCase() || '';
        const trieuChungLower = trieu_chung?.toLowerCase() || '';

        // ✅ Nếu chưa có loại lịch khám từ request, tự động phát hiện
        if (!req.body.loai_lich_kham) {
            if (lyDoKhamLower.includes('định kỳ') || lyDoKhamLower.includes('dinh ky') ||
                trieuChungLower.includes('định kỳ') || trieuChungLower.includes('dinh ky')) {
                loaiLichKham = 'Khám định kỳ';
            } else if (lyDoKhamLower.includes('xin việc') || lyDoKhamLower.includes('xuất khẩu') ||
                lyDoKhamLower.includes('lái xe') || lyDoKhamLower.includes('công nhân') ||
                lyDoKhamLower.includes('giáo viên') || lyDoKhamLower.includes('bảo vệ') ||
                trieuChungLower.includes('công ty') || trieuChungLower.includes('loại khám:')) {
                loaiLichKham = 'Khám xin việc';
            }
        }

        console.log('🏷️  Loại lịch khám:', loaiLichKham, req.body.loai_lich_kham ? '(từ request)' : '(tự động)');

        // 🔍 DEBUG: Kiểm tra giá trị trước khi tạo
        console.log('💾 SẮP TẠO LỊCH KHÁM:');
        console.log('   benh_nhan_id:', finalBenhNhanId);
        console.log('   nguoi_dat_lich_id:', nguoi_dung_id, '⬅️ Giá trị này phải KHÔNG null!');

        if (!nguoi_dung_id) {
            console.error('❌ CẢNH BÁO: nguoi_dat_lich_id sẽ là NULL - Không thể gửi email!');
        }

        // Tạo đặt lịch mới
        const datLichMoi = await DatLich.create({
            ma_dat_lich: maDatLich,
            benh_nhan_id: finalBenhNhanId, // ✅ Dùng ID đúng (bản thân hoặc người thân)
            nguoi_dat_lich_id: nguoi_dung_id, // ✅ Lưu ID người đăng ký (để gửi email)
            bac_si_id,
            chuyen_khoa_id,
            ngay_kham,
            gio_kham,
            ly_do_kham,
            trieu_chung,
            trang_thai: 'Chờ xác nhận',
            loai_lich_kham: loaiLichKham, // ✅ Set loại lịch khám
            // ✅ Lưu tên bệnh nhân (bản thân hoặc người thân)
            benh_nhan_ho_ten: hoTenBenhNhan || null,
            nguoi_than_quan_he: nguoi_than_quan_he || null,
            benh_nhan_ngay_sinh: benh_nhan_ngay_sinh || null,
            benh_nhan_gioi_tinh: benh_nhan_gioi_tinh || null,
            benh_nhan_so_dien_thoai: benh_nhan_so_dien_thoai || null,
            benh_nhan_dia_chi: benh_nhan_dia_chi || null,
            benh_nhan_cccd: benh_nhan_cccd || null,
            benh_nhan_bao_hiem: benh_nhan_ma_bhyt || null
            // ❌ XÓA: Không còn lưu vào các field không tồn tại
        });

        // Lấy thông tin chi tiết
        const datLich = await DatLich.findByPk(datLichMoi.id, {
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

        // ✅ Gửi email xác nhận với QR code (CHỈ khi có email - đặt cho bản thân)
        if (datLich.benhNhan?.nguoiDung?.email) {
            const email = datLich.benhNhan.nguoiDung.email;
            const tenBenhNhan = datLich.benhNhan.nguoiDung.ho_ten;
            const tenBacSi = datLich.bacSi?.nguoiDung?.ho_ten || 'Bác sĩ';
            const tenChuyenKhoa = datLich.chuyenKhoa?.ten_chuyen_khoa || 'Chuyên khoa';

            try {
                // Tạo QR code chứa thông tin đặt lịch
                const qrData = {
                    ma_dat_lich: maDatLich,
                    benh_nhan_id: datLich.benh_nhan_id,
                    ngay_kham: ngay_kham,
                    gio_kham: gio_kham
                };

                const qrCodeDataURL = await generateQRCode(qrData);

                // Tạo email HTML từ template
                const { html: emailHtml } = xacNhanLichKhamTemplate({
                    hoTenBenhNhan: tenBenhNhan,
                    maDatLich: maDatLich,
                    hoTenBacSi: tenBacSi,
                    chuyenKhoa: tenChuyenKhoa,
                    ngayKham: new Date(ngay_kham).toLocaleDateString('vi-VN'),
                    gioKham: gio_kham,
                    lyDoKham: ly_do_kham || 'Không có'
                });

                await sendMail(
                    email,
                    `✅ Xác nhận lịch khám - ${maDatLich}`,
                    `Xác nhận lịch khám`,
                    emailHtml,
                    [
                        {
                            filename: 'qrcode.png',
                            content: qrCodeDataURL.split('base64,')[1],
                            encoding: 'base64',
                            cid: 'qrcode' // ✅ CID để nhúng vào email HTML
                        }
                    ]
                );
                console.log('✅ Đã gửi email xác nhận với QR code đến:', email);
            } catch (emailError) {
                console.error('⚠️ Không gửi được email:', emailError.message);
                // Không throw error để không ảnh hưởng đến việc đặt lịch
            }
        } else {
            console.log('⚠️ Không gửi email - Đặt lịch cho người thân (không có email)');
        }

        res.status(201).json({
            success: true,
            message: 'Đặt lịch thành công',
            data: datLich
        });

    } catch (error) {
        console.error('Lỗi đặt lịch:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi đặt lịch'
        });
    }
};

// Xem lịch sử đặt lịch của bệnh nhân
exports.xemLichSuDatLich = async (req, res) => {
    try {
        const benh_nhan_id = req.benhNhanId;
        const nguoi_dung_id = req.user?.id || req.nguoiDung?.id;
        const { trang_thai, dat_cho_ai, page = 1, limit = 10 } = req.query;

        // 🔍 DEBUG LOG
        console.log('📋 XEM LỊCH SỬ ĐẶT LỊCH');
        console.log('   User ID:', nguoi_dung_id);
        console.log('   Benh nhan ID:', benh_nhan_id);
        console.log('   Params:', { trang_thai, dat_cho_ai, page, limit });

        // ✅ Kiểm tra người dùng ID
        if (!nguoi_dung_id) {
            console.error('❌ KHÔNG CÓ NGUOI_DUNG_ID');
            return res.status(400).json({
                success: false,
                message: 'Không tìm thấy thông tin người dùng. Vui lòng đăng nhập lại.'
            });
        }

        // ✅ QUAN TRỌNG: Query theo nguoi_dat_lich_id (người đặt lịch) thay vì benh_nhan_id
        // Vì khi đặt cho người thân, benh_nhan_id là của người thân (BenhNhan mới tạo)
        // nhưng nguoi_dat_lich_id vẫn là người đăng nhập
        const where = { nguoi_dat_lich_id: nguoi_dung_id };

        if (trang_thai) {
            where.trang_thai = trang_thai;
        }

        // ✅ Filter theo dat_cho_ai (đặt cho ai: chính tôi hoặc người thân)
        if (dat_cho_ai) {
            if (dat_cho_ai === 'nguoi-than') {
                // Lấy lịch ĐÃ ĐIỀN thông tin người thân (có nguoi_than_quan_he)
                where.nguoi_than_quan_he = { [require('sequelize').Op.ne]: null };
            } else if (dat_cho_ai === 'chinh-toi') {
                // Lấy lịch CHƯA ĐIỀN thông tin người thân (nguoi_than_quan_he = null)
                where.nguoi_than_quan_he = null;
            }
        }

        console.log('   WHERE clause:', where);

        const offset = (page - 1) * limit;

        const { count, rows } = await DatLich.findAndCountAll({
            where,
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
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'avatar']
                    }]
                },
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['ten_chuyen_khoa']
                }
            ],
            order: [['ngay_kham', 'DESC'], ['gio_kham', 'DESC']],
            limit: parseInt(limit),
            offset
        });

        console.log(`   ✅ Tìm thấy ${count} lịch hẹn`);

        res.json({
            success: true,
            data: {
                dat_lich: rows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit)
                }
            }
        });

    } catch (error) {
        console.error('❌ LỖI XEM LỊCH SỬ:', error);
        console.error('   Error message:', error.message);
        console.error('   Error stack:', error.stack);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi xem lịch sử đặt lịch',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// Hủy lịch khám với Cancel Policy
exports.huyLich = async (req, res) => {
    try {
        const { id } = req.params;
        const { ly_do_huy } = req.body;
        const benh_nhan_id = req.benhNhanId;

        const datLich = await DatLich.findOne({
            where: { id, benh_nhan_id },
            include: [{
                model: BenhNhan,
                as: 'benhNhan',
                include: [{
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['ho_ten', 'email']
                }]
            }]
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
                message: 'Lịch khám đã được hủy trước đó'
            });
        }

        if (datLich.trang_thai === 'Hoàn thành') {
            return res.status(400).json({
                success: false,
                message: 'Không thể hủy lịch khám đã hoàn thành'
            });
        }

        // ✅ TÍNH KHOẢNG CÁCH THỜI GIAN ĐẾN GIỜ KHÁM
        const gioKham = new Date(`${datLich.ngay_kham} ${datLich.gio_kham}`);
        const now = new Date();
        const hoursDiff = (gioKham - now) / (1000 * 60 * 60);

        console.log(`📊 Hủy lịch: Còn ${hoursDiff.toFixed(1)} giờ đến giờ khám`);

        // ✅ CHECK 1: KHÔNG CHO HỦY DƯỚI 2H (chỉ áp dụng cho lịch CHƯA ĐẾN GIỜ)
        if (hoursDiff > 0 && hoursDiff < CANCEL_POLICY.NO_CANCEL_HOURS) {
            return res.status(400).json({
                success: false,
                message: `Không thể hủy lịch trước giờ khám dưới ${CANCEL_POLICY.NO_CANCEL_HOURS} tiếng. Vui lòng liên hệ lễ tân: ${CANCEL_POLICY.HOTLINE}`,
                data: {
                    hours_left: hoursDiff.toFixed(1),
                    hotline: CANCEL_POLICY.HOTLINE
                }
            });
        }

        // ✅ TÍNH PHÍ HỦY
        let phi_huy = 0;
        let loai_huy = 'Miễn phí';

        if (hoursDiff >= CANCEL_POLICY.NO_CANCEL_HOURS && hoursDiff < CANCEL_POLICY.FREE_CANCEL_HOURS) {
            phi_huy = CANCEL_POLICY.PENALTY_AMOUNT;
            loai_huy = 'Hủy gấp';
        }

        // ✅ CẬP NHẬT TRẠNG THÁI
        datLich.trang_thai = 'Đã hủy';
        datLich.ly_do_huy = ly_do_huy || '';
        datLich.thoi_gian_huy = now;
        datLich.phi_huy = phi_huy;
        datLich.loai_huy = loai_huy;
        await datLich.save();

        // ✅ GỬI EMAIL THÔNG BÁO
        try {
            const emailSubject = phi_huy > 0
                ? '⚠️ Thông báo hủy lịch có phí'
                : '✅ Xác nhận hủy lịch khám';

            const emailContent = `
                <h2>Thông báo hủy lịch khám</h2>
                <p><strong>Mã đặt lịch:</strong> ${datLich.ma_dat_lich}</p>
                <p><strong>Ngày khám:</strong> ${datLich.ngay_kham}</p>
                <p><strong>Giờ khám:</strong> ${datLich.gio_kham}</p>
                <p><strong>Lý do hủy:</strong> ${ly_do_huy || 'Không rõ'}</p>
                <hr/>
                ${phi_huy > 0 ? `
                    <p style="color: red;"><strong>Phí hủy gấp:</strong> ${phi_huy.toLocaleString('vi-VN')} VNĐ</p>
                    <p><em>Bạn đã hủy lịch trước giờ khám ${hoursDiff.toFixed(1)} tiếng (dưới 24h). Vui lòng thanh toán phí hủy tại lễ tân khi đến khám lần sau.</em></p>
                ` : `
                    <p style="color: green;"><strong>Miễn phí hủy lịch</strong></p>
                    <p><em>Bạn đã hủy lịch trước giờ khám ${hoursDiff.toFixed(1)} tiếng (trên 24h).</em></p>
                `}
                <p>Nếu có thắc mắc, vui lòng liên hệ: <strong>${CANCEL_POLICY.HOTLINE}</strong></p>
            `;

            if (datLich.benhNhan?.nguoiDung?.email) {
                await sendMail(
                    datLich.benhNhan.nguoiDung.email,
                    emailSubject,
                    emailContent
                );
                console.log('✅ Đã gửi email thông báo hủy lịch');
            }
        } catch (emailError) {
            console.error('⚠️ Lỗi gửi email:', emailError.message);
            // Không throw error, vẫn cho phép hủy lịch thành công
        }

        res.json({
            success: true,
            message: phi_huy > 0
                ? `Đã hủy lịch. Phí hủy gấp: ${phi_huy.toLocaleString('vi-VN')} VNĐ. Vui lòng thanh toán tại lễ tân.`
                : 'Đã hủy lịch thành công (miễn phí)',
            data: {
                ma_dat_lich: datLich.ma_dat_lich,
                ngay_kham: datLich.ngay_kham,
                gio_kham: datLich.gio_kham,
                phi_huy: phi_huy,
                loai_huy: loai_huy,
                hours_left: hoursDiff.toFixed(1)
            }
        });

    } catch (error) {
        console.error('Lỗi hủy lịch:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi hủy lịch khám'
        });
    }
};

// Lấy danh sách tất cả đặt lịch (Admin, Lễ tân)
exports.layDanhSachDatLich = async (req, res) => {
    try {
        const { trang_thai, ngay_kham, page = 1, limit = 20 } = req.query;

        const where = {};
        if (trang_thai) where.trang_thai = trang_thai;
        if (ngay_kham) where.ngay_kham = ngay_kham;

        const offset = (page - 1) * limit;

        const { count, rows } = await DatLich.findAndCountAll({
            where,
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'so_dien_thoai']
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
            order: [['ngay_kham', 'ASC'], ['gio_kham', 'ASC']],
            limit: parseInt(limit),
            offset
        });

        res.json({
            success: true,
            data: {
                dat_lich: rows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit)
                }
            }
        });

    } catch (error) {
        console.error('Lỗi lấy danh sách đặt lịch:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách đặt lịch'
        });
    }
};

// Duyệt/xác nhận lịch khám (Lễ tân)
exports.xacNhanLich = async (req, res) => {
    try {
        const { id } = req.params;
        const { trang_thai, phong_kham, ghi_chu } = req.body;

        // Lấy thông tin chi tiết lịch khám kèm bệnh nhân và bác sĩ
        const datLich = await DatLich.findByPk(id, {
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

        if (!datLich) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch khám'
            });
        }

        // Lưu trạng thái cũ để so sánh
        const trangThaiCu = datLich.trang_thai;

        // Cập nhật thông tin
        datLich.trang_thai = trang_thai;
        if (phong_kham) datLich.phong_kham = phong_kham;
        if (ghi_chu) datLich.ghi_chu = ghi_chu;

        await datLich.save();

        // ✅ GỬI EMAIL KHI XÁC NHẬN LỊCH KHÁM
        if (trang_thai === 'Đã xác nhận' && trangThaiCu !== 'Đã xác nhận') {
            const emailBenhNhan = datLich.benhNhan?.nguoiDung?.email;
            const tenBenhNhan = datLich.benhNhan?.nguoiDung?.ho_ten;
            const tenBacSi = datLich.bacSi?.nguoiDung?.ho_ten;
            const tenChuyenKhoa = datLich.chuyenKhoa?.ten_chuyen_khoa;

            if (emailBenhNhan) {
                // Format ngày khám
                const ngayKham = new Date(datLich.ngay_kham);
                const ngayKhamFormatted = ngayKham.toLocaleDateString('vi-VN', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });

                // Tạo nội dung email HTML
                const emailSubject = `✅ Xác nhận lịch khám - Mã ${datLich.ma_dat_lich}`;

                const emailHtml = `
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9; }
        .header { background-color: #0066cc; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background-color: white; padding: 30px; border-radius: 0 0 8px 8px; }
        .info-box { background-color: #e8f4f8; padding: 15px; border-left: 4px solid #0066cc; margin: 15px 0; }
        .info-row { display: flex; margin: 8px 0; }
        .info-label { font-weight: bold; min-width: 140px; color: #555; }
        .info-value { color: #0066cc; font-weight: 600; }
        .highlight { color: #0066cc; font-weight: bold; }
        .footer { text-align: center; margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; color: #666; font-size: 12px; }
        .button { display: inline-block; padding: 12px 30px; background-color: #0066cc; color: white; text-decoration: none; border-radius: 5px; margin: 15px 0; }
        .success-icon { font-size: 48px; text-align: center; margin: 20px 0; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>🏥 BỆNH VIỆN BÌNH DƯƠNG</h2>
            <p style="margin: 5px 0;">Hệ thống đặt lịch khám bệnh</p>
        </div>
        
        <div class="content">
            <div class="success-icon">✅</div>
            <h3 style="color: #0066cc; text-align: center;">LỊCH KHÁM ĐÃ ĐƯỢC XÁC NHẬN</h3>
            
            <p>Kính gửi <strong>${tenBenhNhan}</strong>,</p>
            
            <p>Lịch khám của quý khách đã được <span class="highlight">XÁC NHẬN THÀNH CÔNG</span>. Vui lòng đến đúng giờ theo thông tin dưới đây:</p>
            
            <div class="info-box">
                <div class="info-row">
                    <span class="info-label">📋 Mã đặt lịch:</span>
                    <span class="info-value">${datLich.ma_dat_lich}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">👨‍⚕️ Bác sĩ:</span>
                    <span class="info-value">${tenBacSi}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">🏥 Chuyên khoa:</span>
                    <span class="info-value">${tenChuyenKhoa}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">📅 Ngày khám:</span>
                    <span class="info-value">${ngayKhamFormatted}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">🕐 Giờ khám:</span>
                    <span class="info-value">${datLich.gio_kham}</span>
                </div>
                ${phong_kham ? `
                <div class="info-row">
                    <span class="info-label">🚪 Phòng khám:</span>
                    <span class="info-value">${phong_kham}</span>
                </div>
                ` : ''}
                ${ghi_chu ? `
                <div class="info-row">
                    <span class="info-label">📝 Ghi chú:</span>
                    <span class="info-value">${ghi_chu}</span>
                </div>
                ` : ''}
            </div>
            
            <div style="background-color: #fff3cd; padding: 15px; border-left: 4px solid #ffc107; margin: 20px 0;">
                <h4 style="margin-top: 0; color: #856404;">⚠️ Lưu ý quan trọng:</h4>
                <ul style="margin: 10px 0; padding-left: 20px; color: #856404;">
                    <li>Vui lòng đến trước <strong>15 phút</strong> để làm thủ tục khám bệnh</li>
                    <li>Mang theo CCCD/CMND và thẻ BHYT (nếu có)</li>
                    <li>Liên hệ <strong>hotline: 0274.xxx.xxxx</strong> nếu cần hủy/đổi lịch</li>
                    <li>Nếu không đến được, vui lòng báo trước ít nhất 2 giờ</li>
                </ul>
            </div>
            
            <p style="text-align: center;">
                <a href="${process.env.CLIENT_URL || 'http://localhost:3002'}" class="button">Xem chi tiết lịch khám</a>
            </p>
            
            <p style="margin-top: 20px;">Nếu có bất kỳ thắc mắc nào, vui lòng liên hệ:</p>
            <p style="margin: 5px 0;">📞 <strong>Hotline:</strong> 0274.xxx.xxxx</p>
            <p style="margin: 5px 0;">📧 <strong>Email:</strong> support@binhduong.vn</p>
            <p style="margin: 5px 0;">🏥 <strong>Địa chỉ:</strong> Bệnh viện Bình Dương, TP. Thủ Dầu Một</p>
            
            <div class="footer">
                <p><em>Email này được gửi tự động từ Hệ thống đặt lịch khám bệnh - Bệnh viện Bình Dương</em></p>
                <p>Vui lòng không trả lời email này.</p>
                <p style="margin-top: 10px;">© 2025 Bệnh viện Bình Dương. All rights reserved.</p>
            </div>
        </div>
    </div>
</body>
</html>
                `;

                // Gửi email (không chặn response)
                sendMail(emailBenhNhan, emailSubject, '', emailHtml)
                    .then(result => {
                        if (result.success) {
                            console.log(`✓ Đã gửi email xác nhận đến ${emailBenhNhan} - Mã lịch: ${datLich.ma_dat_lich}`);
                        } else {
                            console.error(`✗ Không thể gửi email đến ${emailBenhNhan}:`, result.error);
                        }
                    })
                    .catch(error => {
                        console.error('✗ Lỗi gửi email:', error);
                    });
            } else {
                console.warn('⚠️ Không tìm thấy email bệnh nhân để gửi thông báo');
            }
        }

        res.json({
            success: true,
            message: 'Cập nhật trạng thái lịch khám thành công',
            data: datLich
        });

    } catch (error) {
        console.error('Lỗi xác nhận lịch:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi xác nhận lịch khám'
        });
    }
};

// ==================== API MỚI: Lấy khung giờ khả dụng của bác sĩ ====================
/**
 * Lấy danh sách khung giờ khả dụng của bác sĩ trong ngày
 * @route GET /api/dat-lich/bac-si/:bacSiId/available-slots
 * @param {string} bacSiId - ID bác sĩ
 * @param {string} ngay_kham - Ngày khám (YYYY-MM-DD)
 * @returns {Object} Danh sách khung giờ với số slot còn lại
 */
exports.layKhungGioKhaDung = async (req, res) => {
    try {
        const { bacSiId } = req.params;
        const { ngay_kham } = req.query;

        if (!ngay_kham) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp ngày khám'
            });
        }

        // Cấu hình: Số bệnh nhân tối đa mỗi khung giờ
        const MAX_BENH_NHAN_MOI_KHUNG_GIO = 3;

        // Danh sách khung giờ mặc định
        const khungGioMacDinh = [
            '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
            '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
            '16:00', '16:30'
        ];

        // Đếm số lượng lịch hẹn đã đặt cho mỗi khung giờ
        const lichHenDaDat = await DatLich.findAll({
            where: {
                bac_si_id: bacSiId,
                ngay_kham: ngay_kham,
                trang_thai: {
                    [Op.notIn]: ['Đã hủy', 'Không đến']
                }
            },
            attributes: ['gio_kham'],
            raw: true
        });

        // Tạo map đếm số lượng mỗi khung giờ
        const demKhungGio = {};
        lichHenDaDat.forEach(lich => {
            // Normalize gio_kham: "08:00:00" -> "08:00"
            const gio = typeof lich.gio_kham === 'string'
                ? lich.gio_kham.substring(0, 5)
                : lich.gio_kham;
            demKhungGio[gio] = (demKhungGio[gio] || 0) + 1;
        });

        console.log('📊 Đếm khung giờ:', demKhungGio); // Debug log

        // Tạo danh sách khung giờ với thông tin slot
        const khungGioKhaDung = khungGioMacDinh.map(gio => {
            const soDaDat = demKhungGio[gio] || 0;
            const soConLai = MAX_BENH_NHAN_MOI_KHUNG_GIO - soDaDat;

            return {
                gio_kham: gio,
                so_da_dat: soDaDat,
                so_con_lai: Math.max(0, soConLai),
                kha_dung: soConLai > 0,
                muc_do_day: soDaDat === 0 ? 'Trống' :
                    soConLai === 0 ? 'Đầy' :
                        soConLai === 1 ? 'Sắp đầy' : 'Còn chỗ'
            };
        });

        res.json({
            success: true,
            data: {
                bac_si_id: bacSiId,
                ngay_kham: ngay_kham,
                max_benh_nhan_moi_khung_gio: MAX_BENH_NHAN_MOI_KHUNG_GIO,
                khung_gio: khungGioKhaDung,
                tong_so_khung_gio: khungGioMacDinh.length,
                so_khung_gio_con_cho: khungGioKhaDung.filter(k => k.kha_dung).length
            }
        });

    } catch (error) {
        console.error('❌ Lỗi lấy khung giờ khả dụng:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy thông tin khung giờ khả dụng'
        });
    }
};
