const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { NguoiDung, VaiTro, BenhNhan, BacSi, ChuyenKhoa } = require('../models');
const { sendMail } = require('../utils/sendMail');
const crypto = require('crypto');

// Đăng ký (Chỉ cho bệnh nhân)
exports.dangKy = async (req, res) => {
    try {
        const { ho_ten, email, mat_khau, so_dien_thoai, ngay_sinh, gioi_tinh, dia_chi } = req.body;

        // Kiểm tra email đã tồn tại
        const nguoiDungTonTai = await NguoiDung.findOne({ where: { email } });
        if (nguoiDungTonTai) {
            return res.status(400).json({
                success: false,
                message: 'Email đã được sử dụng'
            });
        }

        // Mã hóa mật khẩu
        const matKhauMaHoa = await bcrypt.hash(mat_khau, 10);

        // Lấy vai trò bệnh nhân
        const vaiTroBenhNhan = await VaiTro.findOne({ where: { ten_vai_tro: 'Bệnh nhân' } });
        if (!vaiTroBenhNhan) {
            return res.status(500).json({
                success: false,
                message: 'Lỗi hệ thống: Không tìm thấy vai trò bệnh nhân'
            });
        }

        // Tạo token xác thực email
        const tokenXacThuc = crypto.randomBytes(32).toString('hex');

        // Tạo người dùng mới
        const nguoiDungMoi = await NguoiDung.create({
            ho_ten,
            email,
            mat_khau: matKhauMaHoa,
            so_dien_thoai,
            ngay_sinh,
            gioi_tinh,
            dia_chi,
            vai_tro_id: vaiTroBenhNhan.id,
            token_xac_thuc: tokenXacThuc,
            xac_thuc_email: false
        });

        // Tạo mã bệnh nhân
        const nam = new Date().getFullYear();
        const maBenhNhan = `BN-${nam}-${String(nguoiDungMoi.id).padStart(6, '0')}`;

        // Tạo hồ sơ bệnh nhân
        await BenhNhan.create({
            nguoi_dung_id: nguoiDungMoi.id,
            ma_benh_nhan: maBenhNhan
        });

        // Gửi email xác thực
        const linkXacThuc = `${process.env.FRONTEND_URL}/xac-thuc-email?token=${tokenXacThuc}`;
        await sendMail(
            email,
            'Xác thực tài khoản - Bệnh viện Bình Dương',
            `Chào ${ho_ten},\n\nVui lòng click vào link sau để xác thực tài khoản của bạn:\n${linkXacThuc}\n\nTrân trọng,\nBệnh viện Bình Dương`
        );

        res.status(201).json({
            success: true,
            message: 'Đăng ký thành công! Vui lòng kiểm tra email để xác thực tài khoản',
            data: {
                id: nguoiDungMoi.id,
                ho_ten: nguoiDungMoi.ho_ten,
                email: nguoiDungMoi.email,
                ma_benh_nhan: maBenhNhan
            }
        });

    } catch (error) {
        console.error('Lỗi đăng ký:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi đăng ký'
        });
    }
};

// Đăng nhập chung (giữ lại cho tương thích ngược)
exports.dangNhap = async (req, res) => {
    try {
        const { email, mat_khau } = req.body;

        // Tìm người dùng
        const nguoiDung = await NguoiDung.findOne({
            where: { email },
            include: [
                {
                    model: VaiTro,
                    as: 'vaiTro'
                },
                {
                    model: BenhNhan,
                    as: 'benhNhan'
                }
            ]
        });

        if (!nguoiDung) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không đúng'
            });
        }

        // Kiểm tra trạng thái tài khoản
        if (nguoiDung.trang_thai === 'Tạm khóa') {
            return res.status(403).json({
                success: false,
                message: 'Tài khoản đã bị tạm khóa'
            });
        }

        if (nguoiDung.trang_thai === 'Đã xóa') {
            return res.status(403).json({
                success: false,
                message: 'Tài khoản không tồn tại'
            });
        }

        // Kiểm tra mật khẩu
        const matKhauDung = await bcrypt.compare(mat_khau, nguoiDung.mat_khau);
        if (!matKhauDung) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không đúng'
            });
        }

        // Tạo JWT token
        const token = jwt.sign(
            { id: nguoiDung.id, email: nguoiDung.email, vai_tro: nguoiDung.vaiTro.ten_vai_tro },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE || '7d' }
        );

        res.json({
            success: true,
            message: 'Đăng nhập thành công',
            data: {
                token,
                nguoi_dung: {
                    id: nguoiDung.id,
                    ho_ten: nguoiDung.ho_ten,
                    email: nguoiDung.email,
                    avatar: nguoiDung.avatar,
                    vai_tro: nguoiDung.vaiTro.ten_vai_tro,
                    vai_tro_id: nguoiDung.vai_tro_id,
                    xac_thuc_email: nguoiDung.xac_thuc_email,
                    ma_benh_nhan: nguoiDung.benhNhan?.ma_benh_nhan || null,
                    chuyen_khoa_id: nguoiDung.chuyen_khoa_id || null
                }
            }
        });

    } catch (error) {
        console.error('Lỗi đăng nhập:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi đăng nhập'
        });
    }
};

// Đăng nhập cho hệ thống QUẢN TRỊ (chỉ nhân viên)
exports.dangNhapQuanTri = async (req, res) => {
    try {
        const { email, mat_khau, vai_tro_chon } = req.body; // ✅ Thêm vai_tro_chon

        // Tìm người dùng
        const nguoiDung = await NguoiDung.findOne({
            where: { email },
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
                    as: 'bacSi',
                    include: [
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa'
                        }
                    ]
                }
            ]
        });

        if (!nguoiDung) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không đúng'
            });
        }

        // ✅ KIỂM TRA VAI TRÒ - Chỉ cho phép nhân viên đăng nhập
        const vaiTroNhanVien = [
            'Quản trị viên (Admin)',
            'Bác sĩ',
            'Lễ tân',
            'Trưởng khoa',
            'Phòng nhân sự',
            'Phòng kế hoạch',
            'Ban giám đốc'
        ];

        if (!vaiTroNhanVien.includes(nguoiDung.vaiTro.ten_vai_tro)) {
            return res.status(403).json({
                success: false,
                message: 'Tài khoản này không có quyền truy cập hệ thống quản trị. Vui lòng sử dụng ứng dụng dành cho bệnh nhân.'
            });
        }

        // ✅ KIỂM TRA VAI TRÒ ĐÃ CHỌN có khớp với vai trò thực tế không
        if (vai_tro_chon) {
            // Map role ID sang tên vai trò
            const roleMapping = {
                'admin': 'Quản trị viên (Admin)',
                'doctor': 'Bác sĩ',
                'reception': 'Lễ tân',
                'manager': 'Trưởng khoa',
                'hr': 'Phòng nhân sự',
                'director': 'Ban giám đốc'
            };

            const vaiTroMongDoi = roleMapping[vai_tro_chon];

            if (vaiTroMongDoi && nguoiDung.vaiTro.ten_vai_tro !== vaiTroMongDoi) {
                return res.status(403).json({
                    success: false,
                    message: `Tài khoản này không có quyền truy cập vào "${vaiTroMongDoi}". Vai trò của bạn là "${nguoiDung.vaiTro.ten_vai_tro}". Vui lòng chọn đúng vai trò khi đăng nhập.`
                });
            }
        }

        // Kiểm tra trạng thái tài khoản
        if (nguoiDung.trang_thai === 'Tạm khóa') {
            return res.status(403).json({
                success: false,
                message: 'Tài khoản đã bị tạm khóa'
            });
        }

        if (nguoiDung.trang_thai === 'Đã xóa') {
            return res.status(403).json({
                success: false,
                message: 'Tài khoản không tồn tại'
            });
        }

        // Kiểm tra mật khẩu
        const matKhauDung = await bcrypt.compare(mat_khau, nguoiDung.mat_khau);
        if (!matKhauDung) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không đúng'
            });
        }

        // Tạo JWT token
        const token = jwt.sign(
            { id: nguoiDung.id, email: nguoiDung.email, vai_tro: nguoiDung.vaiTro.ten_vai_tro },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE || '7d' }
        );

        res.json({
            success: true,
            message: 'Đăng nhập thành công',
            data: {
                token,
                nguoi_dung: {
                    id: nguoiDung.id,
                    ho_ten: nguoiDung.ho_ten,
                    email: nguoiDung.email,
                    so_dien_thoai: nguoiDung.so_dien_thoai,
                    gioi_tinh: nguoiDung.gioi_tinh,
                    ngay_sinh: nguoiDung.ngay_sinh,
                    dia_chi: nguoiDung.dia_chi,
                    avatar: nguoiDung.avatar,
                    vai_tro: nguoiDung.vaiTro.ten_vai_tro,
                    vai_tro_id: nguoiDung.vai_tro_id,
                    xac_thuc_email: nguoiDung.xac_thuc_email,
                    ma_benh_nhan: nguoiDung.benhNhan?.ma_benh_nhan || null,
                    chuyen_khoa_id: nguoiDung.chuyen_khoa_id || null,
                    bacSi: nguoiDung.bacSi ? {
                        bang_cap: nguoiDung.bacSi.bang_cap,
                        kinh_nghiem: nguoiDung.bacSi.kinh_nghiem,
                        mo_ta: nguoiDung.bacSi.mo_ta,
                        chuyenKhoa: nguoiDung.bacSi.chuyenKhoa
                    } : null
                }
            }
        });

    } catch (error) {
        console.error('Lỗi đăng nhập quản trị:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi đăng nhập'
        });
    }
};

// Đăng nhập cho BỆNH NHÂN
exports.dangNhapBenhNhan = async (req, res) => {
    try {
        const { email, mat_khau } = req.body;

        // Tìm người dùng
        const nguoiDung = await NguoiDung.findOne({
            where: { email },
            include: [
                {
                    model: VaiTro,
                    as: 'vaiTro'
                },
                {
                    model: BenhNhan,
                    as: 'benhNhan'
                }
            ]
        });

        if (!nguoiDung) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không đúng'
            });
        }

        // ✅ KIỂM TRA VAI TRÒ - Chỉ cho phép bệnh nhân đăng nhập
        if (nguoiDung.vaiTro.ten_vai_tro !== 'Bệnh nhân') {
            return res.status(403).json({
                success: false,
                message: 'Tài khoản này là tài khoản nhân viên. Vui lòng sử dụng hệ thống quản trị để đăng nhập.'
            });
        }

        // Kiểm tra trạng thái tài khoản
        if (nguoiDung.trang_thai === 'Tạm khóa') {
            return res.status(403).json({
                success: false,
                message: 'Tài khoản đã bị tạm khóa'
            });
        }

        if (nguoiDung.trang_thai === 'Đã xóa') {
            return res.status(403).json({
                success: false,
                message: 'Tài khoản không tồn tại'
            });
        }

        // Kiểm tra mật khẩu
        const matKhauDung = await bcrypt.compare(mat_khau, nguoiDung.mat_khau);
        if (!matKhauDung) {
            return res.status(401).json({
                success: false,
                message: 'Email hoặc mật khẩu không đúng'
            });
        }

        // Tạo JWT token
        const token = jwt.sign(
            { id: nguoiDung.id, email: nguoiDung.email, vai_tro: nguoiDung.vaiTro.ten_vai_tro },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE || '7d' }
        );

        res.json({
            success: true,
            message: 'Đăng nhập thành công',
            data: {
                token,
                nguoi_dung: {
                    id: nguoiDung.id,
                    ho_ten: nguoiDung.ho_ten,
                    email: nguoiDung.email,
                    avatar: nguoiDung.avatar,
                    vai_tro: nguoiDung.vaiTro.ten_vai_tro,
                    vai_tro_id: nguoiDung.vai_tro_id,
                    xac_thuc_email: nguoiDung.xac_thuc_email,
                    ma_benh_nhan: nguoiDung.benhNhan?.ma_benh_nhan || null,
                    chuyen_khoa_id: nguoiDung.chuyen_khoa_id || null
                }
            }
        });

    } catch (error) {
        console.error('Lỗi đăng nhập bệnh nhân:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi đăng nhập'
        });
    }
};

// Xác thực email
exports.xacThucEmail = async (req, res) => {
    try {
        const { token } = req.body;

        const nguoiDung = await NguoiDung.findOne({ where: { token_xac_thuc: token } });

        if (!nguoiDung) {
            return res.status(400).json({
                success: false,
                message: 'Token xác thực không hợp lệ'
            });
        }

        nguoiDung.xac_thuc_email = true;
        nguoiDung.token_xac_thuc = null;
        await nguoiDung.save();

        res.json({
            success: true,
            message: 'Xác thực email thành công'
        });

    } catch (error) {
        console.error('Lỗi xác thực email:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi xác thực email'
        });
    }
};

// Quên mật khẩu
exports.quenMatKhau = async (req, res) => {
    try {
        const { email } = req.body;

        const nguoiDung = await NguoiDung.findOne({ where: { email } });

        if (!nguoiDung) {
            return res.status(404).json({
                success: false,
                message: 'Email không tồn tại trong hệ thống'
            });
        }

        // Tạo token đặt lại mật khẩu
        const tokenDatLai = crypto.randomBytes(32).toString('hex');
        nguoiDung.token_xac_thuc = tokenDatLai;
        await nguoiDung.save();

        // Gửi email
        const linkDatLai = `${process.env.FRONTEND_URL}/dat-lai-mat-khau?token=${tokenDatLai}`;
        await sendMail(
            email,
            'Đặt lại mật khẩu - Bệnh viện Bình Dương',
            `Chào ${nguoiDung.ho_ten},\n\nVui lòng click vào link sau để đặt lại mật khẩu:\n${linkDatLai}\n\nNếu bạn không yêu cầu đặt lại mật khẩu, vui lòng bỏ qua email này.\n\nTrân trọng,\nBệnh viện Bình Dương`
        );

        res.json({
            success: true,
            message: 'Đã gửi email hướng dẫn đặt lại mật khẩu'
        });

    } catch (error) {
        console.error('Lỗi quên mật khẩu:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi xử lý quên mật khẩu'
        });
    }
};

// Đặt lại mật khẩu (từ email)
exports.datLaiMatKhau = async (req, res) => {
    try {
        const { token, mat_khau_moi } = req.body;

        if (!token || !mat_khau_moi) {
            return res.status(400).json({
                success: false,
                message: 'Thiếu thông tin token hoặc mật khẩu mới'
            });
        }

        // Tìm người dùng với token
        const nguoiDung = await NguoiDung.findOne({
            where: { token_xac_thuc: token }
        });

        if (!nguoiDung) {
            return res.status(400).json({
                success: false,
                message: 'Token không hợp lệ hoặc đã hết hạn'
            });
        }

        // Mã hóa mật khẩu mới
        const matKhauMoiHash = await bcrypt.hash(mat_khau_moi, 10);

        // Cập nhật mật khẩu và xóa token
        nguoiDung.mat_khau = matKhauMoiHash;
        nguoiDung.token_xac_thuc = null; // Xóa token sau khi sử dụng
        nguoiDung.ngay_cap_nhat = new Date();
        await nguoiDung.save();

        console.log('✅ Đặt lại mật khẩu thành công cho:', nguoiDung.email);

        // Gửi email thông báo
        try {
            await sendMail(
                nguoiDung.email,
                'Mật khẩu đã được đặt lại - Bệnh viện Bình Dương',
                `Chào ${nguoiDung.ho_ten},\n\nMật khẩu của bạn đã được đặt lại thành công.\n\nNếu bạn không thực hiện thay đổi này, vui lòng liên hệ ngay với chúng tôi.\n\nTrân trọng,\nBệnh viện Bình Dương`
            );
        } catch (emailError) {
            console.error('⚠️ Không gửi được email thông báo:', emailError);
        }

        res.json({
            success: true,
            message: 'Đặt lại mật khẩu thành công'
        });

    } catch (error) {
        console.error('❌ Lỗi đặt lại mật khẩu:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi đặt lại mật khẩu'
        });
    }
};

// Đổi mật khẩu
exports.doiMatKhau = async (req, res) => {
    try {
        const { mat_khau_cu, mat_khau_moi } = req.body;
        const nguoiDungId = req.nguoiDung.id;

        console.log('🔐 Yêu cầu đổi mật khẩu cho user ID:', nguoiDungId);

        const nguoiDung = await NguoiDung.findByPk(nguoiDungId);

        if (!nguoiDung) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người dùng'
            });
        }

        console.log('📧 Email người dùng:', nguoiDung.email);

        // Kiểm tra mật khẩu cũ
        const matKhauDung = await bcrypt.compare(mat_khau_cu, nguoiDung.mat_khau);
        console.log('✅ Mật khẩu cũ đúng?', matKhauDung);

        if (!matKhauDung) {
            return res.status(400).json({
                success: false,
                message: 'Mật khẩu cũ không đúng'
            });
        }

        // Mã hóa và cập nhật mật khẩu mới
        const matKhauMoiHash = await bcrypt.hash(mat_khau_moi, 10);
        console.log('🔒 Mật khẩu mới đã hash:', matKhauMoiHash.substring(0, 20) + '...');

        nguoiDung.mat_khau = matKhauMoiHash;
        nguoiDung.ngay_cap_nhat = new Date();
        await nguoiDung.save();

        console.log('💾 Đã lưu mật khẩu mới vào database');

        // Verify lại
        const nguoiDungUpdated = await NguoiDung.findByPk(nguoiDungId);
        console.log('🔍 Verify: Mật khẩu trong DB sau khi update:', nguoiDungUpdated.mat_khau.substring(0, 20) + '...');

        res.json({
            success: true,
            message: 'Đổi mật khẩu thành công'
        });

    } catch (error) {
        console.error('❌ Lỗi đổi mật khẩu:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi đổi mật khẩu'
        });
    }
};

// Đăng ký cho nhân viên (với lựa chọn vai trò)
exports.dangKyNhanVien = async (req, res) => {
    try {
        const {
            ho_ten,
            email,
            mat_khau,
            so_dien_thoai,
            ngay_sinh,
            gioi_tinh,
            dia_chi,
            vai_tro_id // Vai trò được chọn: 2-Bác sĩ, 3-Lễ tân, 4-Admin, 5-Trưởng khoa, 6-HR, 7-Kế hoạch, 8-Giám đốc
        } = req.body;

        // Kiểm tra email đã tồn tại
        const nguoiDungTonTai = await NguoiDung.findOne({ where: { email } });
        if (nguoiDungTonTai) {
            return res.status(400).json({
                success: false,
                message: 'Email đã được sử dụng'
            });
        }

        // Kiểm tra vai trò hợp lệ (không cho đăng ký vai trò Bệnh nhân = 1)
        const vaiTrosHopLe = [2, 3, 4, 5, 6, 7, 8]; // Tất cả vai trò trừ Bệnh nhân
        if (!vai_tro_id || !vaiTrosHopLe.includes(parseInt(vai_tro_id))) {
            return res.status(400).json({
                success: false,
                message: 'Vai trò không hợp lệ. Vui lòng chọn vai trò từ danh sách.'
            });
        }

        // Kiểm tra vai trò tồn tại trong database
        const vaiTro = await VaiTro.findByPk(vai_tro_id);
        if (!vaiTro) {
            return res.status(400).json({
                success: false,
                message: 'Vai trò không tồn tại trong hệ thống'
            });
        }

        // Mã hóa mật khẩu
        const matKhauMaHoa = await bcrypt.hash(mat_khau, 10);

        // Tạo người dùng mới
        const nguoiDungMoi = await NguoiDung.create({
            ho_ten,
            email,
            mat_khau: matKhauMaHoa,
            so_dien_thoai,
            ngay_sinh,
            gioi_tinh,
            dia_chi,
            vai_tro_id: vai_tro_id,
            xac_thuc_email: true, // Nhân viên tự động xác thực
            trang_thai: 'Chờ duyệt' // Cần admin phê duyệt
        });

        // Nếu là bác sĩ, tạo record trong bảng bacsi
        if (parseInt(vai_tro_id) === 2) {
            const maBacSi = `BS-${new Date().getFullYear()}-${String(nguoiDungMoi.id).padStart(4, '0')}`;
            const { BacSi } = require('../models');
            await BacSi.create({
                nguoi_dung_id: nguoiDungMoi.id,
                ma_bac_si: maBacSi,
                chuyen_khoa_id: 1 // Mặc định, có thể cập nhật sau
            });
        }

        res.status(201).json({
            success: true,
            message: 'Đăng ký thành công! Tài khoản của bạn đang chờ phê duyệt từ quản trị viên.',
            data: {
                id: nguoiDungMoi.id,
                ho_ten: nguoiDungMoi.ho_ten,
                email: nguoiDungMoi.email,
                vai_tro: vaiTro.ten_vai_tro,
                trang_thai: nguoiDungMoi.trang_thai
            }
        });

    } catch (error) {
        console.error('Lỗi đăng ký nhân viên:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi đăng ký',
            error: error.message
        });
    }
};
