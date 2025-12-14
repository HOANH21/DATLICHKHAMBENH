const { NguoiDung, VaiTro, BenhNhan, BacSi, ChuyenKhoa } = require('../models');
const { Op } = require('sequelize');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');

// Lấy danh sách người dùng với phân trang, tìm kiếm, lọc
exports.layDanhSach = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            keyword = '',
            vai_tro_id = '',
            trang_thai = '',
            exclude_benh_nhan = 'true' // Mặc định loại bỏ bệnh nhân
        } = req.query;

        const whereClause = {};

        // Tìm kiếm theo keyword
        if (keyword) {
            whereClause[Op.or] = [
                { ho_ten: { [Op.like]: `%${keyword}%` } },
                { email: { [Op.like]: `%${keyword}%` } },
                { so_dien_thoai: { [Op.like]: `%${keyword}%` } }
            ];
        }

        // Lọc theo vai trò
        if (vai_tro_id) {
            whereClause.vai_tro_id = vai_tro_id;
        } else if (exclude_benh_nhan === 'true') {
            // Nếu không chọn vai trò cụ thể, loại bỏ bệnh nhân (vai_tro_id = 1)
            whereClause.vai_tro_id = { [Op.ne]: 1 };
        }

        // Lọc theo trạng thái
        if (trang_thai) {
            whereClause.trang_thai = trang_thai;
        }

        const offset = (page - 1) * limit;

        const { count, rows } = await NguoiDung.findAndCountAll({
            where: whereClause,
            include: [
                {
                    model: VaiTro,
                    as: 'vaiTro',
                    attributes: ['id', 'ten_vai_tro']
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    required: false,
                    attributes: ['id', 'ma_bac_si', 'hoc_vi', 'chuyen_khoa_id'],
                    include: [{
                        model: ChuyenKhoa,
                        as: 'chuyenKhoa',
                        attributes: ['ten_chuyen_khoa']
                    }]
                }
            ],
            attributes: { exclude: ['mat_khau'] },
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['ngay_tao', 'DESC']]
        });

        res.json({
            success: true,
            data: {
                nguoiDungs: rows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit)
                }
            }
        });

    } catch (error) {
        console.error('Lỗi lấy danh sách người dùng:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách người dùng'
        });
    }
};

// Lấy chi tiết người dùng
exports.layChiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const nguoiDung = await NguoiDung.findByPk(id, {
            include: [
                {
                    model: VaiTro,
                    as: 'vaiTro',
                    attributes: ['id', 'ten_vai_tro', 'mo_ta']
                },
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    required: false
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    required: false
                }
            ],
            attributes: { exclude: ['mat_khau'] }
        });

        if (!nguoiDung) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người dùng'
            });
        }

        res.json({
            success: true,
            data: nguoiDung
        });

    } catch (error) {
        console.error('Lỗi lấy chi tiết người dùng:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy thông tin người dùng'
        });
    }
};

// Tạo người dùng mới
exports.taoMoi = async (req, res) => {
    try {
        const {
            ho_ten,
            email,
            mat_khau,
            so_dien_thoai,
            ngay_sinh,
            gioi_tinh,
            dia_chi,
            vai_tro_id,
            trang_thai = 'Hoạt động'
        } = req.body;

        // Kiểm tra email đã tồn tại
        const emailTonTai = await NguoiDung.findOne({ where: { email } });
        if (emailTonTai) {
            return res.status(400).json({
                success: false,
                message: 'Email đã được sử dụng'
            });
        }

        // Mã hóa mật khẩu
        const matKhauMaHoa = await bcrypt.hash(mat_khau, 10);

        // Tạo người dùng
        const nguoiDungMoi = await NguoiDung.create({
            ho_ten,
            email,
            mat_khau: matKhauMaHoa,
            so_dien_thoai,
            ngay_sinh,
            gioi_tinh,
            dia_chi,
            vai_tro_id,
            trang_thai,
            xac_thuc_email: true
        });

        // Nếu là bác sĩ, tạo record bacsi
        if (parseInt(vai_tro_id) === 2) {
            const maBacSi = `BS-${new Date().getFullYear()}-${String(nguoiDungMoi.id).padStart(4, '0')}`;
            await BacSi.create({
                nguoi_dung_id: nguoiDungMoi.id,
                ma_bac_si: maBacSi,
                chuyen_khoa_id: 1
            });
        }

        // Nếu là bệnh nhân, tạo record benhnhan
        if (parseInt(vai_tro_id) === 1) {
            const maBenhNhan = `BN-${new Date().getFullYear()}-${String(nguoiDungMoi.id).padStart(6, '0')}`;
            await BenhNhan.create({
                nguoi_dung_id: nguoiDungMoi.id,
                ma_benh_nhan: maBenhNhan
            });
        }

        res.status(201).json({
            success: true,
            message: 'Tạo người dùng thành công',
            data: {
                id: nguoiDungMoi.id,
                ho_ten: nguoiDungMoi.ho_ten,
                email: nguoiDungMoi.email
            }
        });

    } catch (error) {
        console.error('Lỗi tạo người dùng:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi tạo người dùng'
        });
    }
};

// Cập nhật người dùng
exports.capNhat = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            ho_ten,
            so_dien_thoai,
            ngay_sinh,
            gioi_tinh,
            dia_chi,
            vai_tro_id,
            trang_thai
        } = req.body;

        console.log('=== BẮT ĐẦU CẬP NHẬT NGƯỜI DÙNG ===');
        console.log('ID người dùng:', id);
        console.log('Dữ liệu cập nhật:', { ho_ten, so_dien_thoai, ngay_sinh, gioi_tinh, dia_chi, vai_tro_id, trang_thai });

        const nguoiDung = await NguoiDung.findByPk(id);
        if (!nguoiDung) {
            console.log('❌ KHÔNG TÌM THẤY người dùng với ID:', id);
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người dùng'
            });
        }

        console.log('Dữ liệu CŨ:', {
            ho_ten: nguoiDung.ho_ten,
            so_dien_thoai: nguoiDung.so_dien_thoai,
            vai_tro_id: nguoiDung.vai_tro_id,
            trang_thai: nguoiDung.trang_thai
        });

        await nguoiDung.update({
            ho_ten,
            so_dien_thoai,
            ngay_sinh,
            gioi_tinh,
            dia_chi,
            vai_tro_id,
            trang_thai
        });

        // Reload để lấy dữ liệu mới nhất từ DB
        await nguoiDung.reload();

        console.log('Dữ liệu MỚI sau khi update:', {
            ho_ten: nguoiDung.ho_ten,
            so_dien_thoai: nguoiDung.so_dien_thoai,
            vai_tro_id: nguoiDung.vai_tro_id,
            trang_thai: nguoiDung.trang_thai
        });
        console.log('✅ CẬP NHẬT THÀNH CÔNG vào database');
        console.log('=== KẾT THÚC CẬP NHẬT ===\n');

        res.json({
            success: true,
            message: 'Cập nhật người dùng thành công',
            data: nguoiDung
        });

    } catch (error) {
        console.error('❌ LỖI CẬP NHẬT NGƯỜI DÙNG:', error);
        console.error('Chi tiết lỗi:', error.message);
        console.error('Stack trace:', error.stack);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi cập nhật người dùng',
            error: error.message
        });
    }
};

// Xóa người dùng
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        const nguoiDung = await NguoiDung.findByPk(id);
        if (!nguoiDung) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người dùng'
            });
        }

        // Soft delete: Chuyển trạng thái thành "Đã xóa"
        await nguoiDung.update({ trang_thai: 'Đã xóa' });

        res.json({
            success: true,
            message: 'Xóa người dùng thành công'
        });

    } catch (error) {
        console.error('Lỗi xóa người dùng:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi xóa người dùng'
        });
    }
};

// Đổi mật khẩu người dùng (Admin)
exports.doiMatKhau = async (req, res) => {
    try {
        const { id } = req.params;
        const { mat_khau_moi } = req.body;

        const nguoiDung = await NguoiDung.findByPk(id);
        if (!nguoiDung) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người dùng'
            });
        }

        const matKhauMaHoa = await bcrypt.hash(mat_khau_moi, 10);
        await nguoiDung.update({ mat_khau: matKhauMaHoa });

        res.json({
            success: true,
            message: 'Đổi mật khẩu thành công'
        });

    } catch (error) {
        console.error('Lỗi đổi mật khẩu:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi đổi mật khẩu'
        });
    }
};

// Phê duyệt tài khoản
exports.pheDuyet = async (req, res) => {
    try {
        const { id } = req.params;

        const nguoiDung = await NguoiDung.findByPk(id);
        if (!nguoiDung) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người dùng'
            });
        }

        await nguoiDung.update({ trang_thai: 'Hoạt động' });

        res.json({
            success: true,
            message: 'Phê duyệt tài khoản thành công'
        });

    } catch (error) {
        console.error('Lỗi phê duyệt:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi phê duyệt'
        });
    }
};

// Thay đổi trạng thái người dùng
exports.thayDoiTrangThai = async (req, res) => {
    try {
        const { id } = req.params;
        const { trang_thai } = req.body;

        // Validate trạng thái
        const validStates = ['Hoạt động', 'Tạm khóa', 'Đã xóa'];
        if (!validStates.includes(trang_thai)) {
            return res.status(400).json({
                success: false,
                message: 'Trạng thái không hợp lệ'
            });
        }

        const nguoiDung = await NguoiDung.findByPk(id);
        if (!nguoiDung) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người dùng'
            });
        }

        await nguoiDung.update({ trang_thai });

        res.json({
            success: true,
            message: `Đã ${trang_thai === 'Hoạt động' ? 'mở khóa' : trang_thai === 'Tạm khóa' ? 'khóa' : 'xóa'} tài khoản thành công`,
            data: nguoiDung
        });

    } catch (error) {
        console.error('Lỗi thay đổi trạng thái:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi thay đổi trạng thái'
        });
    }
};

// Lấy thông tin người dùng hiện tại
exports.layThongTinCaNhan = async (req, res) => {
    try {
        console.log('🔍 Request lấy thông tin cá nhân');
        console.log('User ID từ token:', req.nguoiDung?.id);

        const nguoiDungId = req.nguoiDung.id;

        const nguoiDung = await NguoiDung.findByPk(nguoiDungId, {
            include: [
                {
                    model: VaiTro,
                    as: 'vaiTro',
                    attributes: ['ten_vai_tro', 'mo_ta']
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa',
                            attributes: ['ten_chuyen_khoa']
                        }
                    ]
                },
                {
                    model: BenhNhan,
                    as: 'benhNhan'
                }
            ],
            attributes: { exclude: ['mat_khau'] }
        });

        console.log('✅ Tìm thấy người dùng:', nguoiDung ? 'Có' : 'Không');

        if (!nguoiDung) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin người dùng'
            });
        }

        // Gộp thông tin từ bảng BenhNhan vào response
        const responseData = nguoiDung.toJSON();
        if (responseData.benhNhan) {
            responseData.nhom_mau = responseData.benhNhan.nhom_mau;
            responseData.tien_su_benh = responseData.benhNhan.tien_su_benh;
            responseData.di_ung = responseData.benhNhan.di_ung;
            responseData.chieu_cao = responseData.benhNhan.chieu_cao;
            responseData.can_nang = responseData.benhNhan.can_nang;
            responseData.ma_benh_nhan = responseData.benhNhan.ma_benh_nhan;
        }

        res.json({
            success: true,
            data: responseData
        });

    } catch (error) {
        console.error('❌ Lỗi lấy thông tin cá nhân:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy thông tin'
        });
    }
};

// Cập nhật thông tin cá nhân
exports.capNhatThongTinCaNhan = async (req, res) => {
    try {
        const nguoiDungId = req.nguoiDung.id;
        const {
            ho_ten,
            so_dien_thoai,
            ngay_sinh,
            gioi_tinh,
            dia_chi,
            nhom_mau,
            tien_su_benh,
            di_ung
        } = req.body;

        console.log('🔄 Cập nhật thông tin cá nhân cho user ID:', nguoiDungId);
        console.log('📝 Dữ liệu nhận được:', { ho_ten, so_dien_thoai, ngay_sinh, gioi_tinh, dia_chi, nhom_mau, tien_su_benh, di_ung });

        const nguoiDung = await NguoiDung.findByPk(nguoiDungId);
        if (!nguoiDung) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người dùng'
            });
        }

        // Cập nhật thông tin bảng NguoiDung
        await nguoiDung.update({
            ho_ten,
            so_dien_thoai,
            ngay_sinh,
            gioi_tinh,
            dia_chi,
            ngay_cap_nhat: new Date()
        });
        console.log('✅ Đã cập nhật bảng NguoiDung');

        // Cập nhật thông tin bảng BenhNhan (nếu là bệnh nhân)
        const benhNhan = await BenhNhan.findOne({ where: { nguoi_dung_id: nguoiDungId } });
        if (benhNhan) {
            await benhNhan.update({
                nhom_mau: nhom_mau || 'Không rõ',
                tien_su_benh,
                di_ung,
                ngay_cap_nhat: new Date()
            });
            console.log('✅ Đã cập nhật bảng BenhNhan với nhóm máu:', nhom_mau);
        } else {
            console.log('⚠️  Không tìm thấy record BenhNhan cho user này');
        }

        // Lấy lại thông tin đầy đủ
        const updatedUser = await NguoiDung.findByPk(nguoiDungId, {
            include: [
                {
                    model: VaiTro,
                    as: 'vaiTro',
                    attributes: ['ten_vai_tro', 'mo_ta']
                },
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    required: false
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    required: false,
                    include: [
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa',
                            attributes: ['id', 'ten_chuyen_khoa']
                        }
                    ]
                }
            ],
            attributes: { exclude: ['mat_khau'] }
        });

        console.log('✅ Cập nhật thành công!');

        res.json({
            success: true,
            message: 'Cập nhật thông tin thành công',
            data: updatedUser
        });

    } catch (error) {
        console.error('❌ Lỗi cập nhật thông tin:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi cập nhật thông tin'
        });
    }
};

// Upload avatar
exports.uploadAvatar = async (req, res) => {
    try {
        const nguoiDungId = req.nguoiDung.id;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng chọn file ảnh'
            });
        }

        console.log('📸 Upload avatar cho user ID:', nguoiDungId);
        console.log('📁 File:', req.file.filename);

        const nguoiDung = await NguoiDung.findByPk(nguoiDungId);
        if (!nguoiDung) {
            // Xóa file đã upload
            fs.unlinkSync(req.file.path);
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy người dùng'
            });
        }

        // Xóa avatar cũ nếu có
        if (nguoiDung.avatar) {
            const oldAvatarPath = path.join(__dirname, '../../uploads/avatars', path.basename(nguoiDung.avatar));
            if (fs.existsSync(oldAvatarPath)) {
                fs.unlinkSync(oldAvatarPath);
                console.log('🗑️  Đã xóa avatar cũ:', path.basename(nguoiDung.avatar));
            }
        }

        // Cập nhật avatar mới
        const avatarUrl = `/uploads/avatars/${req.file.filename}`;
        await nguoiDung.update({
            avatar: avatarUrl,
            ngay_cap_nhat: new Date()
        });

        console.log('✅ Cập nhật avatar thành công:', avatarUrl);

        res.json({
            success: true,
            message: 'Cập nhật avatar thành công',
            data: {
                avatar: avatarUrl
            }
        });

    } catch (error) {
        // Xóa file đã upload nếu có lỗi
        if (req.file) {
            fs.unlinkSync(req.file.path);
        }
        console.error('❌ Lỗi upload avatar:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi upload avatar'
        });
    }
};

// Upload ảnh đại diện cho bệnh nhân (public endpoint - không cần xác thực)
exports.uploadAnhBenhNhan = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng chọn file ảnh'
            });
        }

        console.log('📸 Upload ảnh bệnh nhân ID:', id);
        console.log('📁 File:', req.file.filename);

        // Tìm bệnh nhân
        const benhNhan = await BenhNhan.findByPk(id, {
            include: [{
                model: NguoiDung,
                as: 'nguoiDung'
            }]
        });

        if (!benhNhan) {
            // Xóa file đã upload
            fs.unlinkSync(req.file.path);
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy bệnh nhân'
            });
        }

        // Xóa ảnh cũ nếu có trong bảng nguoidung (avatar)
        if (benhNhan.nguoiDung && benhNhan.nguoiDung.avatar) {
            const oldAvatarPath = path.join(__dirname, '../../uploads/benhnhan', path.basename(benhNhan.nguoiDung.avatar));
            if (fs.existsSync(oldAvatarPath)) {
                fs.unlinkSync(oldAvatarPath);
                console.log('🗑️  Đã xóa ảnh cũ:', path.basename(benhNhan.nguoiDung.avatar));
            }
        }

        // Cập nhật avatar cho người dùng
        const avatarUrl = `/uploads/benhnhan/${req.file.filename}`;

        if (benhNhan.nguoiDung) {
            await benhNhan.nguoiDung.update({
                avatar: avatarUrl,
                ngay_cap_nhat: new Date()
            });
        }

        console.log('✅ Upload ảnh bệnh nhân thành công:', avatarUrl);

        res.json({
            success: true,
            message: 'Upload ảnh bệnh nhân thành công',
            data: {
                id: benhNhan.id,
                ma_benh_nhan: benhNhan.ma_benh_nhan,
                avatar: avatarUrl
            }
        });

    } catch (error) {
        // Xóa file đã upload nếu có lỗi
        if (req.file) {
            fs.unlinkSync(req.file.path);
        }
        console.error('❌ Lỗi upload ảnh bệnh nhân:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi upload ảnh bệnh nhân',
            error: error.message
        });
    }
};
