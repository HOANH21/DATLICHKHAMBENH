const { KhamXinViec, DatLich, BenhNhan, BacSi, ChuyenKhoa, NguoiDung, NgayNghi, LichLamViec, sequelize } = require('../models');
const { Op } = require('sequelize');
const { getChuyenKhoaFromLoaiKham } = require('../utils/kham-mapping');
const { taoMaDatLich } = require('../utils/generateCode');

// Tạo mới lịch khám xin việc
exports.taoLichKhamXinViec = async (req, res) => {
    try {
        console.log('🔍 [DEBUG] Request đến taoLichKhamXinViec');
        console.log('📋 [DEBUG] Body:', JSON.stringify(req.body, null, 2));
        console.log('👤 [DEBUG] User:', req.user);

        // Lấy benh_nhan_id từ user đã authenticate
        const nguoi_dung_id = req.user.id;

        // Tìm bệnh nhân từ nguoi_dung_id
        const benhNhan = await BenhNhan.findOne({ where: { nguoi_dung_id } });

        if (!benhNhan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bệnh nhân'
            });
        }

        const benh_nhan_id = benhNhan.id;
        const {
            bac_si_id,
            ngay_kham,
            gio_kham,
            loai_kham,
            cong_ty_tuyen_dung,
            vi_tri_ung_tuyen,
            dia_chi_cong_ty,
            email_hr,
            sdt_lien_he,
            yeu_cau_dac_biet,
            ghi_chu
        } = req.body;

        // Validate - BẮT BUỘC: loai_kham, cong_ty, vi_tri, ngay_kham, gio_kham
        if (!loai_kham || !cong_ty_tuyen_dung || !vi_tri_ung_tuyen) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng điền đầy đủ: Loại khám, Công ty, Vị trí ứng tuyển'
            });
        }

        // ✅ BẮT BUỘC phải có ngày và giờ khám
        if (!ngay_kham || !gio_kham) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng chọn ngày và giờ khám'
            });
        }

        // ❌ Bỏ KIỂM TRA NGÀY >= HÔM NAY - Cho phép đặt lịch tương lai bất kỳ

        // ✅ TỰ ĐỘNG XÁC ĐỊNH CHUYÊN KHOA TỪ LOẠI KHÁM
        let chuyen_khoa_id = getChuyenKhoaFromLoaiKham(loai_kham);

        // ✅ TỰ ĐỘNG CHỌN BÁC SĨ RẢNH TRONG CHUYÊN KHOA
        let selected_bac_si_id = bac_si_id;

        if (!selected_bac_si_id) {
            // ✅ Tìm TẤT CẢ bác sĩ đang làm việc trong chuyên khoa
            const danhSachBacSi = await BacSi.findAll({
                where: {
                    chuyen_khoa_id,
                    trang_thai: 'Đang làm việc'
                },
                include: [{
                    model: NguoiDung,
                    as: 'nguoiDung',
                    where: { trang_thai: 'Hoạt động' }
                }]
            });

            if (!danhSachBacSi || danhSachBacSi.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Không tìm thấy bác sĩ phù hợp. Vui lòng chọn ngày khác.'
                });
            }

            // ✅ CHỌN NGẪU NHIÊN một bác sĩ từ danh sách
            const randomIndex = Math.floor(Math.random() * danhSachBacSi.length);
            const bacSiRanh = danhSachBacSi[randomIndex];

            selected_bac_si_id = bacSiRanh.id;
            console.log(`✅ [AUTO] Đã NGẪU NHIÊN chọn bác sĩ: ${bacSiRanh.nguoiDung.ho_ten} (ID: ${selected_bac_si_id}) từ ${danhSachBacSi.length} bác sĩ`);
        }

        // ✅ NẾU KHÔNG CÓ CHUYÊN KHOA TỪ MAPPING, LẤY TỪ BÁC SĨ
        if (!chuyen_khoa_id && selected_bac_si_id) {
            const bacSi = await BacSi.findByPk(selected_bac_si_id);
            if (bacSi) {
                chuyen_khoa_id = bacSi.chuyen_khoa_id;
                console.log('📋 Lấy chuyên khoa từ bác sĩ:', chuyen_khoa_id);
            }
        }

        if (!chuyen_khoa_id) {
            return res.status(400).json({
                success: false,
                message: 'Không xác định được chuyên khoa. Vui lòng chọn bác sĩ.'
            });
        }

        // ✅ CHECK 1: KIỂM TRA NGÀY NGHỈ/NGÀY LỄ
        const isNgayNghi = await NgayNghi.findOne({
            where: { ngay_nghi: ngay_kham }
        });

        if (isNgayNghi) {
            return res.status(400).json({
                success: false,
                message: `${isNgayNghi.ten_ngay_le} - Bệnh viện nghỉ. Vui lòng chọn ngày khác.`
            });
        }

        // ❌ BỎ QUA KIỂM TRA LỊCH LÀM VIỆC BÁC SĨ - Cho phép đặt lịch tự do
        // Khám xin việc không cần check lịch bác sĩ, admin sẽ sắp xếp sau
        console.log(`✅ Bỏ qua kiểm tra lịch làm việc cho khám xin việc`);

        // ✅ CHECK 2: KIỂM TRA TRÙNG LỊCH KHÁM
        const lichTrung = await DatLich.findOne({
            where: {
                benh_nhan_id,
                ngay_kham,
                gio_kham,
                trang_thai: {
                    [Op.notIn]: ['Đã hủy', 'Không đến']
                }
            }
        });

        if (lichTrung) {
            return res.status(400).json({
                success: false,
                message: `Bạn đã có lịch khám vào ${ngay_kham} lúc ${gio_kham}. Vui lòng chọn giờ khác.`
            });
        }

        // ✅ Tạo mã đặt lịch duy nhất (UUID-based, thread-safe)
        const ma_dat_lich = taoMaDatLich();
        console.log('✅ Mã đặt lịch KXV được tạo:', ma_dat_lich);
        console.log('📋 [DEBUG] Chuẩn bị tạo DatLich với data:', {
            benh_nhan_id,
            bac_si_id: selected_bac_si_id,
            chuyen_khoa_id,
            ngay_kham,
            gio_kham
        });

        // Tạo lịch khám trong bảng dat_lich
        const datLich = await DatLich.create({
            ma_dat_lich,
            benh_nhan_id,
            nguoi_dat_lich_id: nguoi_dung_id, // ✅ Lưu ID người đăng ký để gửi email
            bac_si_id: selected_bac_si_id, // ✅ Đã có bác sĩ được chọn
            chuyen_khoa_id, // ✅ Sử dụng chuyên khoa đã mapping hoặc từ bác sĩ
            ngay_kham, // ✅ Đã bắt buộc có giá trị
            gio_kham, // ✅ Đã bắt buộc có giá trị
            ly_do_kham: `${loai_kham} - ${cong_ty_tuyen_dung} - ${vi_tri_ung_tuyen}`,
            trieu_chung: ghi_chu || '',
            trang_thai: 'Chờ xác nhận',
            loai_lich_kham: 'Khám xin việc' // ✅ SET LOẠI LỊCH KHÁM
        });
        console.log('✅ [DEBUG] Đã tạo DatLich ID:', datLich.id);

        // Tạo chi tiết khám xin việc
        console.log('📋 [DEBUG] Chuẩn bị tạo KhamXinViec...');
        const khamXinViec = await KhamXinViec.create({
            dat_lich_id: datLich.id,
            benh_nhan_id,
            loai_kham,
            cong_ty_tuyen_dung,
            vi_tri_ung_tuyen,
            dia_chi_cong_ty,
            email_hr,
            sdt_lien_he,
            yeu_cau_dac_biet
        });
        console.log('✅ [DEBUG] Đã tạo KhamXinViec ID:', khamXinViec.id);
        console.log('✅ [SUCCESS] Tạo lịch khám xin việc thành công!');

        // ✅ Lấy thông tin đầy đủ để trả về
        const datLichFull = await DatLich.findByPk(datLich.id, {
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
                        attributes: ['ho_ten', 'email', 'so_dien_thoai']
                    }]
                },
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['ten_chuyen_khoa', 'icon']
                }
            ]
        });

        console.log('✅ Đã tạo lịch khám xin việc thành công:', ma_dat_lich);

        res.status(201).json({
            success: true,
            message: 'Đặt lịch khám xin việc thành công',
            data: {
                kham_xin_viec_id: khamXinViec.id, // ✅ Rõ ràng là ID của khám xin việc
                dat_lich_id: datLich.id, // ✅ Rõ ràng là ID của đặt lịch
                ma_dat_lich: datLichFull.ma_dat_lich,
                dat_lich: datLichFull,
                kham_xin_viec: khamXinViec
            }
        });

    } catch (error) {
        console.error('❌ Lỗi tạo lịch khám xin việc:', error);
        console.error('❌ Error stack:', error.stack);
        res.status(500).json({
            success: false,
            message: error.message || 'Lỗi server khi tạo lịch khám',
            error: error.message
        });
    }
};

// Lấy danh sách lịch khám xin việc của bệnh nhân
exports.layDanhSachKhamXinViec = async (req, res) => {
    try {
        console.log('🔍 [DEBUG] Request lấy danh sách khám xin việc');
        const nguoi_dung_id = req.user.id;
        console.log('👤 [DEBUG] nguoi_dung_id:', nguoi_dung_id);

        const benhNhan = await BenhNhan.findOne({ where: { nguoi_dung_id } });
        console.log('👤 [DEBUG] benh_nhan_id:', benhNhan?.id);

        if (!benhNhan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bệnh nhân'
            });
        }

        // Kiểm tra tổng số bản ghi trong kham_xin_viec cho bệnh nhân này
        const totalCount = await KhamXinViec.count({
            where: { benh_nhan_id: benhNhan.id }
        });
        console.log('📊 [DEBUG] Tổng số bản ghi trong kham_xin_viec:', totalCount);

        const danhSach = await KhamXinViec.findAll({
            where: { benh_nhan_id: benhNhan.id },
            include: [
                {
                    model: DatLich,
                    as: 'datLich',
                    required: false, // LEFT JOIN thay vì INNER JOIN
                    include: [
                        {
                            model: BacSi,
                            as: 'bacSi',
                            required: false,
                            include: [{
                                model: NguoiDung,
                                as: 'nguoiDung',
                                attributes: ['ho_ten', 'email', 'so_dien_thoai']
                            }]
                        },
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa',
                            required: false,
                            attributes: ['ten_chuyen_khoa', 'icon']
                        }
                    ]
                },
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    required: false,
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'email', 'so_dien_thoai']
                    }]
                }
            ],
            order: [['created_at', 'DESC']]
        });

        console.log('📋 [DEBUG] Số bản ghi tìm thấy:', danhSach.length);
        console.log('📋 [DEBUG] Chi tiết:', danhSach.map(item => ({
            id: item.id,
            cong_ty: item.cong_ty_tuyen_dung,
            vi_tri: item.vi_tri_ung_tuyen,
            benh_nhan_id: item.benh_nhan_id,
            dat_lich_id: item.dat_lich_id
        })));

        // ✅ LỌC BỎ BẢN GHI TRÙNG LẶP - Chỉ giữ lại bản ghi mới nhất
        const uniqueMap = new Map();
        danhSach.forEach(item => {
            const key = `${item.cong_ty_tuyen_dung}_${item.vi_tri_ung_tuyen}_${item.datLich?.ngay_kham}_${item.datLich?.gio_kham}`;

            // Nếu chưa có hoặc bản ghi mới hơn
            if (!uniqueMap.has(key) || item.id > uniqueMap.get(key).id) {
                uniqueMap.set(key, item);
            }
        });

        const uniqueDanhSach = Array.from(uniqueMap.values());
        console.log('✅ Sau khi lọc trùng:', uniqueDanhSach.length, 'bản ghi');

        res.json({
            success: true,
            data: uniqueDanhSach
        });

        console.log('✅ [DEBUG] Đã trả response thành công');

    } catch (error) {
        console.error('Lỗi lấy danh sách:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// ✅ Kiểm tra ngày làm việc (ngày nghỉ/lễ)
exports.kiemTraNgayLamViec = async (req, res) => {
    try {
        const { ngay_kham } = req.query;
        console.log('🔥🔥🔥 KIỂM TRA NGÀY - Request:', { ngay_kham });

        if (!ngay_kham) {
            console.log('❌ Thiếu ngày khám');
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp ngày khám'
            });
        }

        // ✅ CHO PHÉP TẤT CẢ CÁC NGÀY - KHÔNG GIỚI HẠN
        const ngayKhamDate = new Date(ngay_kham);
        const thuTrongTuan = ngayKhamDate.getDay(); // 0 = Chủ nhật, 6 = Thứ 7

        console.log('📅 Ngày:', ngay_kham, '→ Thứ:', thuTrongTuan);

        // ✅ CHO PHÉP TẤT CẢ - Không check gì cả
        const response = {
            success: true,
            message: '✅ Ngày hợp lệ để đặt lịch khám xin việc.'
        };
        console.log('✅ Trả response:', response);
        return res.json(response);

    } catch (error) {
        console.error('Lỗi kiểm tra ngày làm việc:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// ✅ Kiểm tra giờ khám có khả dụng không
exports.kiemTraGioKham = async (req, res) => {
    try {
        const { ngay_kham, gio_kham } = req.query;
        console.log('🔥🔥🔥 KIỂM TRA GIỜ - Request:', { ngay_kham, gio_kham });

        if (!ngay_kham || !gio_kham) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp ngày và giờ khám'
            });
        }

        // ✅ CHỈ KIỂM TRA THỨ TRONG TUẦN - GIỜ CỐ ĐỊNH
        const ngayKhamDate = new Date(ngay_kham);
        const thuTrongTuan = ngayKhamDate.getDay();

        const gioKhamTime = new Date(`2000-01-01 ${gio_kham}`);

        // Thứ 7: Chỉ sáng (7h-11h)
        if (thuTrongTuan === 6) {
            const gio7h = new Date(`2000-01-01 07:00`);
            const gio11h = new Date(`2000-01-01 11:00`);

            if (gioKhamTime < gio7h || gioKhamTime > gio11h) {
                return res.json({
                    success: false,
                    message: '⚠️ Thứ 7 bệnh viện chỉ làm việc buổi sáng (7h-11h). Vui lòng chọn giờ trong khoảng này.'
                });
            }
        } else {
            // Thứ 2-6: Làm việc cả ngày (7h-17h)
            const gio7h = new Date(`2000-01-01 07:00`);
            const gio17h = new Date(`2000-01-01 17:00`);

            if (gioKhamTime < gio7h || gioKhamTime > gio17h) {
                return res.json({
                    success: false,
                    message: 'Bệnh viện làm việc từ 7h-17h. Vui lòng chọn giờ trong khoảng này.'
                });
            }
        }

        return res.json({
            success: true,
            message: '✅ Giờ khám hợp lệ'
        });

    } catch (error) {
        console.error('Lỗi kiểm tra giờ khám:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Lấy chi tiết 1 lịch khám xin việc
exports.layChiTietKhamXinViec = async (req, res) => {
    try {
        const { id } = req.params;
        const nguoi_dung_id = req.user.id;

        const benhNhan = await BenhNhan.findOne({ where: { nguoi_dung_id } });
        if (!benhNhan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy thông tin bệnh nhân'
            });
        }

        const khamXinViec = await KhamXinViec.findOne({
            where: {
                id,
                benh_nhan_id: benhNhan.id
            },
            include: [
                {
                    model: DatLich,
                    as: 'datLich',
                    include: [
                        {
                            model: BacSi,
                            as: 'bacSi',
                            include: [{
                                model: NguoiDung,
                                as: 'nguoiDung'
                            }]
                        },
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa'
                        }
                    ]
                }
            ]
        });

        if (!khamXinViec) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch khám'
            });
        }

        res.json({
            success: true,
            data: khamXinViec
        });

    } catch (error) {
        console.error('Lỗi lấy chi tiết:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Gửi email kết quả cho HR
exports.guiEmailKetQuaChoHR = async (req, res) => {
    try {
        const { id } = req.params;

        const khamXinViec = await KhamXinViec.findByPk(id, {
            include: [
                {
                    model: DatLich,
                    as: 'datLich',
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
                },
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

        if (!khamXinViec) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy lịch khám'
            });
        }

        if (!khamXinViec.email_hr) {
            return res.status(400).json({
                success: false,
                message: 'Chưa có email HR để gửi'
            });
        }

        if (!khamXinViec.ket_qua_kham) {
            return res.status(400).json({
                success: false,
                message: 'Chưa có kết quả khám để gửi'
            });
        }

        // ✅ Gửi email kết quả cho HR
        const { sendMail } = require('../utils/sendMail');

        const emailContent = `
            <h2>Kết quả khám sức khỏe xin việc</h2>
            <p>Kính gửi: <strong>${khamXinViec.cong_ty_tuyen_dung}</strong></p>
            
            <h3>Thông tin ứng viên:</h3>
            <ul>
                <li><strong>Họ tên:</strong> ${khamXinViec.benhNhan?.nguoiDung?.ho_ten || 'N/A'}</li>
                <li><strong>Vị trí ứng tuyển:</strong> ${khamXinViec.vi_tri_ung_tuyen}</li>
                <li><strong>Loại khám:</strong> ${khamXinViec.loai_kham}</li>
            </ul>

            <h3>Kết quả khám:</h3>
            <ul>
                <li><strong>Kết quả:</strong> <span style="color: ${khamXinViec.dat_yeu_cau ? 'green' : 'red'}; font-weight: bold;">${khamXinViec.ket_qua_kham}</span></li>
                <li><strong>Đạt yêu cầu:</strong> ${khamXinViec.dat_yeu_cau ? 'Có' : 'Không'}</li>
                ${khamXinViec.ly_do_khong_dat ? `<li><strong>Lý do không đạt:</strong> ${khamXinViec.ly_do_khong_dat}</li>` : ''}
                ${khamXinViec.ghi_chu_bac_si ? `<li><strong>Ghi chú bác sĩ:</strong> ${khamXinViec.ghi_chu_bac_si}</li>` : ''}
            </ul>

            <h3>Thông tin khám:</h3>
            <ul>
                <li><strong>Ngày khám:</strong> ${new Date(khamXinViec.datLich.ngay_kham).toLocaleDateString('vi-VN')}</li>
                <li><strong>Bác sĩ khám:</strong> ${khamXinViec.datLich.bacSi?.nguoiDung?.ho_ten || 'N/A'}</li>
            </ul>

            <p style="margin-top: 20px;">Trân trọng,<br><strong>Bệnh viện Bình Dương</strong></p>
        `;

        const emailResult = await sendMail(
            khamXinViec.email_hr,
            `Kết quả khám sức khỏe - ${khamXinViec.benhNhan?.nguoiDung?.ho_ten || 'Ứng viên'}`,
            `Kết quả khám: ${khamXinViec.ket_qua_kham}`,
            emailContent
        );

        if (!emailResult.success) {
            return res.status(500).json({
                success: false,
                message: 'Không thể gửi email',
                error: emailResult.error
            });
        }

        await khamXinViec.update({
            da_gui_email_hr: true,
            ngay_gui_email: new Date()
        });

        console.log('✅ Đã gửi email kết quả cho HR:', khamXinViec.email_hr);

        res.json({
            success: true,
            message: 'Đã gửi email kết quả cho HR thành công',
            data: khamXinViec
        });

    } catch (error) {
        console.error('Lỗi gửi email:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Thống kê theo công ty (Admin)
exports.thongKeTheoCongTy = async (req, res) => {
    try {
        const { tu_ngay, den_ngay } = req.query;

        const whereClause = {};
        if (tu_ngay && den_ngay) {
            whereClause.created_at = {
                [Op.between]: [new Date(tu_ngay), new Date(den_ngay)]
            };
        }

        const thongKe = await KhamXinViec.findAll({
            where: whereClause,
            attributes: [
                'cong_ty_tuyen_dung',
                [sequelize.fn('COUNT', sequelize.col('id')), 'so_luong'],
                [sequelize.fn('COUNT', sequelize.literal("CASE WHEN dat_yeu_cau = 'Đạt' THEN 1 END")), 'so_luong_dat'],
                [sequelize.fn('COUNT', sequelize.literal("CASE WHEN dat_yeu_cau = 'Không đạt' THEN 1 END")), 'so_luong_khong_dat']
            ],
            group: ['cong_ty_tuyen_dung'],
            order: [[sequelize.fn('COUNT', sequelize.col('id')), 'DESC']]
        });

        res.json({
            success: true,
            data: thongKe
        });

    } catch (error) {
        console.error('Lỗi thống kê:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// ✅ API MỚI: Lấy danh sách bác sĩ theo loại khám
exports.layBacSiTheoLoaiKham = async (req, res) => {
    try {
        const { loai_kham } = req.query;

        if (!loai_kham) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp loại khám'
            });
        }

        // Tự động xác định chuyên khoa từ loại khám
        const chuyen_khoa_id = getChuyenKhoaFromLoaiKham(loai_kham);

        // Lấy thông tin chuyên khoa
        const chuyenKhoa = await ChuyenKhoa.findByPk(chuyen_khoa_id);

        // Lấy danh sách bác sĩ thuộc chuyên khoa đó
        const bacSiList = await BacSi.findAll({
            where: {
                chuyen_khoa_id,
                trang_thai: 'Đang làm việc'
            },
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai', 'avatar'],
                    where: { trang_thai: 'Hoạt động' }
                }
            ],
            order: [['kinh_nghiem', 'DESC']]
        });

        res.json({
            success: true,
            data: {
                loai_kham,
                chuyen_khoa: {
                    id: chuyenKhoa.id,
                    ten: chuyenKhoa.ten_chuyen_khoa,
                    mo_ta: chuyenKhoa.mo_ta
                },
                bac_si: bacSiList.map(bs => ({
                    id: bs.id,
                    ma_bac_si: bs.ma_bac_si,
                    ho_ten: bs.nguoiDung.ho_ten,
                    email: bs.nguoiDung.email,
                    so_dien_thoai: bs.nguoiDung.so_dien_thoai,
                    avatar: bs.nguoiDung.avatar,
                    anh_dai_dien: bs.anh_dai_dien,
                    hoc_vi: bs.hoc_vi,
                    kinh_nghiem: bs.kinh_nghiem,
                    gia_kham: bs.gia_kham,
                    danh_gia_trung_binh: bs.danh_gia_trung_binh,
                    so_luot_danh_gia: bs.so_luot_danh_gia
                }))
            }
        });

    } catch (error) {
        console.error('Lỗi lấy danh sách bác sĩ:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};
