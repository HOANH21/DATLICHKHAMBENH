const { DanhGiaHieuSuat, NguoiDung } = require('../models');
const { Op } = require('sequelize');

// Lấy danh sách đánh giá hiệu suất
exports.layDanhSach = async (req, res) => {
    try {
        console.log('📋 API layDanhSach được gọi với query:', req.query);

        const {
            page = 1,
            limit = 10,
            search = '',
            ky_danh_gia = '',
            xep_loai = ''
        } = req.query;

        const offset = (page - 1) * limit;
        const where = {};

        // Filter theo kỳ đánh giá
        if (ky_danh_gia) {
            where.ky_danh_gia = ky_danh_gia;
        }

        // Filter theo xếp loại
        if (xep_loai) {
            where.xep_loai = xep_loai;
        }

        console.log('🔍 Where condition:', where);

        // Include NguoiDung để filter theo tên
        const includeOptions = [
            {
                model: NguoiDung,
                as: 'nguoiDung',
                attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai'],
                required: false, // LEFT JOIN thay vì INNER JOIN
                where: search ? {
                    ho_ten: {
                        [Op.like]: `%${search}%`
                    }
                } : undefined
            },
            {
                model: NguoiDung,
                as: 'nguoiDanhGia',
                attributes: ['id', 'ho_ten', 'email'],
                required: false // LEFT JOIN
            }
        ];

        const { count, rows } = await DanhGiaHieuSuat.findAndCountAll({
            where,
            include: includeOptions,
            limit: parseInt(limit),
            offset: parseInt(offset),
            order: [['ngay_danh_gia', 'DESC'], ['id', 'DESC']],
            distinct: true
        });

        console.log('✅ Tìm thấy:', count, 'bản ghi');
        console.log('📦 Data sample:', rows.length > 0 ? rows[0].toJSON() : 'empty');

        res.json({
            success: true,
            data: {
                danhGiaHieuSuat: rows,
                pagination: {
                    total: count,
                    page: parseInt(page),
                    limit: parseInt(limit),
                    totalPages: Math.ceil(count / limit)
                }
            }
        });
    } catch (error) {
        console.error('Lỗi lấy danh sách đánh giá hiệu suất:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server khi lấy danh sách đánh giá hiệu suất',
            error: error.message
        });
    }
};

// Lấy chi tiết đánh giá hiệu suất
exports.layChiTiet = async (req, res) => {
    try {
        const { id } = req.params;

        const danhGia = await DanhGiaHieuSuat.findByPk(id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai']
                },
                {
                    model: NguoiDung,
                    as: 'nguoiDanhGia',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        if (!danhGia) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đánh giá'
            });
        }

        res.json({
            success: true,
            data: danhGia
        });
    } catch (error) {
        console.error('Lỗi lấy chi tiết đánh giá:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Tính toán tổng điểm và xếp loại
const tinhToanDanhGia = (diem_chuyen_mon, diem_thai_do, diem_ky_luat, diem_dong_gop) => {
    const tong_diem = ((parseFloat(diem_chuyen_mon) + parseFloat(diem_thai_do) +
        parseFloat(diem_ky_luat) + parseFloat(diem_dong_gop)) / 4).toFixed(2);

    let xep_loai = '';
    if (tong_diem >= 9) xep_loai = 'Xuất sắc';
    else if (tong_diem >= 8) xep_loai = 'Tốt';
    else if (tong_diem >= 6.5) xep_loai = 'Khá';
    else if (tong_diem >= 5) xep_loai = 'Trung bình';
    else xep_loai = 'Yếu';

    return { tong_diem: parseFloat(tong_diem), xep_loai };
};

// Thêm đánh giá mới
exports.themMoi = async (req, res) => {
    try {
        const {
            nguoi_dung_id,
            ky_danh_gia,
            diem_chuyen_mon,
            diem_thai_do,
            diem_ky_luat,
            diem_dong_gop,
            nhan_xet
        } = req.body;

        // Validate
        if (!nguoi_dung_id || !ky_danh_gia ||
            diem_chuyen_mon === undefined || diem_thai_do === undefined ||
            diem_ky_luat === undefined || diem_dong_gop === undefined) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng điền đầy đủ thông tin bắt buộc'
            });
        }

        // Validate điểm (0-10)
        const diem = [diem_chuyen_mon, diem_thai_do, diem_ky_luat, diem_dong_gop];
        for (const d of diem) {
            if (d < 0 || d > 10) {
                return res.status(400).json({
                    success: false,
                    message: 'Điểm phải từ 0 đến 10'
                });
            }
        }

        // Kiểm tra nhân viên tồn tại
        const nhanVien = await NguoiDung.findByPk(nguoi_dung_id);
        if (!nhanVien) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy nhân viên'
            });
        }

        // Tính tổng điểm và xếp loại
        const { tong_diem, xep_loai } = tinhToanDanhGia(
            diem_chuyen_mon, diem_thai_do, diem_ky_luat, diem_dong_gop
        );

        // Lấy ID người đánh giá từ token (giả sử có middleware xác thực)
        const nguoi_danh_gia_id = req.user?.id || 1; // Mặc định admin id=1

        const danhGia = await DanhGiaHieuSuat.create({
            nguoi_dung_id,
            ky_danh_gia,
            diem_chuyen_mon,
            diem_thai_do,
            diem_ky_luat,
            diem_dong_gop,
            tong_diem,
            xep_loai,
            nhan_xet: nhan_xet || '',
            nguoi_danh_gia_id,
            ngay_danh_gia: new Date()
        });

        // Lấy lại thông tin đầy đủ
        const danhGiaFull = await DanhGiaHieuSuat.findByPk(danhGia.id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai']
                },
                {
                    model: NguoiDung,
                    as: 'nguoiDanhGia',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        res.status(201).json({
            success: true,
            message: 'Thêm đánh giá thành công',
            data: danhGiaFull
        });
    } catch (error) {
        console.error('Lỗi thêm đánh giá:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Cập nhật đánh giá
exports.capNhat = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            ky_danh_gia,
            diem_chuyen_mon,
            diem_thai_do,
            diem_ky_luat,
            diem_dong_gop,
            nhan_xet
        } = req.body;

        const danhGia = await DanhGiaHieuSuat.findByPk(id);
        if (!danhGia) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đánh giá'
            });
        }

        // Validate điểm nếu có cập nhật
        if (diem_chuyen_mon !== undefined || diem_thai_do !== undefined ||
            diem_ky_luat !== undefined || diem_dong_gop !== undefined) {

            const diemMoi = {
                chuyen_mon: diem_chuyen_mon ?? danhGia.diem_chuyen_mon,
                thai_do: diem_thai_do ?? danhGia.diem_thai_do,
                ky_luat: diem_ky_luat ?? danhGia.diem_ky_luat,
                dong_gop: diem_dong_gop ?? danhGia.diem_dong_gop
            };

            for (const d of Object.values(diemMoi)) {
                if (d < 0 || d > 10) {
                    return res.status(400).json({
                        success: false,
                        message: 'Điểm phải từ 0 đến 10'
                    });
                }
            }

            // Tính lại tổng điểm và xếp loại
            const { tong_diem, xep_loai } = tinhToanDanhGia(
                diemMoi.chuyen_mon, diemMoi.thai_do, diemMoi.ky_luat, diemMoi.dong_gop
            );

            await danhGia.update({
                ky_danh_gia: ky_danh_gia ?? danhGia.ky_danh_gia,
                diem_chuyen_mon: diemMoi.chuyen_mon,
                diem_thai_do: diemMoi.thai_do,
                diem_ky_luat: diemMoi.ky_luat,
                diem_dong_gop: diemMoi.dong_gop,
                tong_diem,
                xep_loai,
                nhan_xet: nhan_xet ?? danhGia.nhan_xet
            });
        } else {
            // Chỉ cập nhật các trường không phải điểm
            await danhGia.update({
                ky_danh_gia: ky_danh_gia ?? danhGia.ky_danh_gia,
                nhan_xet: nhan_xet ?? danhGia.nhan_xet
            });
        }

        // Lấy lại thông tin đầy đủ
        const danhGiaUpdated = await DanhGiaHieuSuat.findByPk(id, {
            include: [
                {
                    model: NguoiDung,
                    as: 'nguoiDung',
                    attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai']
                },
                {
                    model: NguoiDung,
                    as: 'nguoiDanhGia',
                    attributes: ['id', 'ho_ten', 'email']
                }
            ]
        });

        res.json({
            success: true,
            message: 'Cập nhật đánh giá thành công',
            data: danhGiaUpdated
        });
    } catch (error) {
        console.error('Lỗi cập nhật đánh giá:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Xóa đánh giá
exports.xoa = async (req, res) => {
    try {
        const { id } = req.params;

        const danhGia = await DanhGiaHieuSuat.findByPk(id);
        if (!danhGia) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy đánh giá'
            });
        }

        await danhGia.destroy();

        res.json({
            success: true,
            message: 'Xóa đánh giá thành công'
        });
    } catch (error) {
        console.error('Lỗi xóa đánh giá:', error);
        res.status(500).json({
            success: false,
            message: 'Lỗi server',
            error: error.message
        });
    }
};

// Thống kê đánh giá
exports.thongKe = async (req, res) => {
    try {
        const { ky_danh_gia } = req.query;
        const where = ky_danh_gia ? { ky_danh_gia } : {};

        const [
            tongDanhGia,
            xuatSac,
            tot,
            kha,
            trungBinh,
            yeu
        ] = await Promise.all([
            DanhGiaHieuSuat.count({ where }),
            DanhGiaHieuSuat.count({ where: { ...where, xep_loai: 'Xuất sắc' } }),
            DanhGiaHieuSuat.count({ where: { ...where, xep_loai: 'Tốt' } }),
            DanhGiaHieuSuat.count({ where: { ...where, xep_loai: 'Khá' } }),
            DanhGiaHieuSuat.count({ where: { ...where, xep_loai: 'Trung bình' } }),
            DanhGiaHieuSuat.count({ where: { ...where, xep_loai: 'Yếu' } })
        ]);

        res.json({
            success: true,
            data: {
                tong_danh_gia: tongDanhGia,
                xuat_sac: xuatSac,
                tot: tot,
                kha: kha,
                trung_binh: trungBinh,
                yeu: yeu,
                phan_tram: {
                    xuat_sac: tongDanhGia > 0 ? ((xuatSac / tongDanhGia) * 100).toFixed(1) : 0,
                    tot: tongDanhGia > 0 ? ((tot / tongDanhGia) * 100).toFixed(1) : 0,
                    kha: tongDanhGia > 0 ? ((kha / tongDanhGia) * 100).toFixed(1) : 0,
                    trung_binh: tongDanhGia > 0 ? ((trungBinh / tongDanhGia) * 100).toFixed(1) : 0,
                    yeu: tongDanhGia > 0 ? ((yeu / tongDanhGia) * 100).toFixed(1) : 0
                }
            }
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
