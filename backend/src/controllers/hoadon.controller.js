const html_to_pdf = require('html-pdf-node');
const { ThanhToan, DatLich, BenhNhan, NguoiDung, BacSi, ChuyenKhoa } = require('../models');
const path = require('path');
const fs = require('fs');

// Tải hóa đơn PDF
exports.taiHoaDon = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const userRole = req.user.vai_tro;

        // Lấy thông tin thanh toán
        const thanhToan = await ThanhToan.findByPk(id, {
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['id', 'ho_ten', 'email', 'so_dien_thoai']
                    }]
                },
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
                                attributes: ['id', 'ho_ten']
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

        if (!thanhToan) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy hóa đơn'
            });
        }

        console.log('📋 ThanhToan data:', {
            id: thanhToan.id,
            ma_thanh_toan: thanhToan.ma_thanh_toan,
            benh_nhan_id: thanhToan.benh_nhan_id,
            tong_tien: thanhToan.tong_tien,
            benh_nhan_tra: thanhToan.benh_nhan_tra,
            loai_dich_vu: thanhToan.loai_dich_vu,
            hasBenhNhan: !!thanhToan.benhNhan,
            hasNguoiDung: !!thanhToan.benhNhan?.nguoiDung,
            nguoiDungId: thanhToan.benhNhan?.nguoiDung?.id,
            currentUserId: userId,
            hasDatLich: !!thanhToan.datLich
        });

        // Kiểm tra quyền: Bệnh nhân chỉ xem được hóa đơn của mình
        if (userRole === 'Bệnh nhân') {
            // Lấy benh_nhan_id từ user
            const { BenhNhan: userBenhNhan } = require('../models');
            const benhNhanRecord = await userBenhNhan.findOne({
                where: { nguoi_dung_id: userId }
            });

            if (!benhNhanRecord || thanhToan.benh_nhan_id !== benhNhanRecord.id) {
                console.log('❌ Không có quyền:', {
                    userBenhNhanId: benhNhanRecord?.id,
                    thanhToanBenhNhanId: thanhToan.benh_nhan_id
                });
                return res.status(403).json({
                    success: false,
                    message: 'Bạn không có quyền xem hóa đơn này'
                });
            }
        }

        // Helper function để format tiền
        const formatCurrency = (amount) => {
            return new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND'
            }).format(amount || 0);
        };

        // Tạo HTML content
        let serviceDesc = thanhToan.loai_dich_vu || 'Dịch vụ khám bệnh';
        if (thanhToan.datLich) {
            const datLich = thanhToan.datLich;
            serviceDesc = `${datLich.loai_lich_kham || 'Khám bệnh'}`;
            if (datLich.chuyenKhoa) {
                serviceDesc += ` - ${datLich.chuyenKhoa.ten_chuyen_khoa}`;
            }
            if (datLich.bacSi?.nguoiDung) {
                serviceDesc += `<br/>Bác sĩ: ${datLich.bacSi.nguoiDung.ho_ten}`;
            }
            if (datLich.ngay_kham) {
                serviceDesc += `<br/>Ngày khám: ${new Date(datLich.ngay_kham).toLocaleDateString('vi-VN')} ${datLich.gio_kham || ''}`;
            }
        }

        const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: 'DejaVu Sans', Arial, sans-serif; margin: 40px; }
        .header { text-align: center; color: #1976D2; margin-bottom: 30px; }
        .header h1 { font-size: 28px; margin: 10px 0; }
        .header p { font-size: 12px; color: #666; margin: 5px 0; }
        .title { text-align: center; font-size: 24px; font-weight: bold; text-decoration: underline; margin: 30px 0; }
        .info-row { display: flex; justify-content: space-between; margin-bottom: 20px; }
        .info-left, .info-right { width: 48%; }
        .info-item { margin-bottom: 8px; font-size: 13px; }
        .section-title { color: #1976D2; font-size: 16px; font-weight: bold; margin: 25px 0 15px 0; border-bottom: 2px solid #1976D2; padding-bottom: 5px; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th { background-color: #1976D2; color: white; padding: 12px; text-align: left; }
        td { padding: 12px; border-bottom: 1px solid #ddd; }
        .total-row { font-size: 18px; font-weight: bold; color: #1976D2; text-align: right; padding: 20px 0; }
        .footer { text-align: center; color: #999; font-size: 11px; margin-top: 40px; }
        .note { color: #666; font-size: 12px; margin: 15px 0; }
    </style>
</head>
<body>
    <div class="header">
        <h1>BỆNH VIỆN BÌNH DƯƠNG</h1>
        <p>Địa chỉ: 123 Đường ABC, Phường XYZ, TP Thủ Dầu Một</p>
        <p>Điện thoại: (0274) 123 4567 | Email: info@benhvienbd.vn</p>
    </div>

    <div class="title">HÓA ĐƠN THANH TOÁN</div>

    <div class="info-row">
        <div class="info-left">
            <div class="info-item"><strong>Mã hóa đơn:</strong> ${thanhToan.ma_thanh_toan}</div>
            <div class="info-item"><strong>Ngày tạo:</strong> ${new Date(thanhToan.createdAt).toLocaleDateString('vi-VN')}</div>
            <div class="info-item"><strong>Trạng thái:</strong> ${thanhToan.trang_thai}</div>
        </div>
        <div class="info-right">
            ${thanhToan.ngay_thanh_toan ? `<div class="info-item"><strong>Ngày thanh toán:</strong> ${new Date(thanhToan.ngay_thanh_toan).toLocaleDateString('vi-VN')}</div>` : ''}
            <div class="info-item"><strong>Phương thức:</strong> ${thanhToan.phuong_thuc_thanh_toan || 'Chưa xác định'}</div>
            ${thanhToan.transaction_id ? `<div class="info-item"><strong>Mã GD:</strong> ${thanhToan.transaction_id}</div>` : ''}
        </div>
    </div>

    <div class="section-title">THÔNG TIN BỆNH NHÂN</div>
    <div class="info-item"><strong>Họ tên:</strong> ${thanhToan.benhNhan?.nguoiDung?.ho_ten || 'N/A'}</div>
    <div class="info-item"><strong>Số điện thoại:</strong> ${thanhToan.benhNhan?.nguoiDung?.so_dien_thoai || 'N/A'}</div>
    <div class="info-item"><strong>Email:</strong> ${thanhToan.benhNhan?.nguoiDung?.email || 'N/A'}</div>

    <div class="section-title">CHI TIẾT DỊCH VỤ</div>
    <table>
        <tr>
            <th>Dịch vụ</th>
            <th style="text-align: right;">Đơn giá</th>
            <th style="text-align: right;">Thành tiền</th>
        </tr>
        <tr>
            <td>${serviceDesc}</td>
            <td style="text-align: right;">${formatCurrency(thanhToan.tong_tien)}</td>
            <td style="text-align: right;">${formatCurrency(thanhToan.tong_tien)}</td>
        </tr>
    </table>

    <div class="total-row">
        TỔNG CỘNG: ${formatCurrency(thanhToan.tong_tien)}
    </div>

    ${thanhToan.ghi_chu ? `<div class="note">
        <strong>Thông tin chi tiết:</strong>
        ${(() => {
                    // Kiểm tra nếu ghi_chu là JSON string thì parse và format đẹp
                    try {
                        const parsed = typeof thanhToan.ghi_chu === 'string' ? JSON.parse(thanhToan.ghi_chu) : thanhToan.ghi_chu;
                        if (typeof parsed === 'object' && parsed !== null) {
                            // Format các trường thành HTML list dễ đọc
                            const items = [];
                            if (parsed.ten_got || parsed.ten_goi) {
                                items.push(`<div style="margin: 5px 0;"><strong>📦 Gói khám:</strong> ${parsed.ten_got || parsed.ten_goi}</div>`);
                            }
                            if (parsed.loai_kham) {
                                items.push(`<div style="margin: 5px 0;"><strong>🏥 Loại khám:</strong> ${parsed.loai_kham}</div>`);
                            }
                            if (parsed.cong_ty) {
                                items.push(`<div style="margin: 5px 0;"><strong>🏢 Công ty:</strong> ${parsed.cong_ty}</div>`);
                            }
                            if (parsed.vi_tri) {
                                items.push(`<div style="margin: 5px 0;"><strong>💼 Vị trí ứng tuyển:</strong> ${parsed.vi_tri}</div>`);
                            }
                            if (parsed.ngay_kham) {
                                items.push(`<div style="margin: 5px 0;"><strong>📅 Ngày khám:</strong> ${parsed.ngay_kham}</div>`);
                            }
                            if (parsed.gio_kham) {
                                items.push(`<div style="margin: 5px 0;"><strong>🕐 Giờ khám:</strong> ${parsed.gio_kham}</div>`);
                            }
                            return items.length > 0 ? items.join('') : thanhToan.ghi_chu;
                        }
                        return `<div style="margin: 5px 0;">${thanhToan.ghi_chu}</div>`;
                    } catch (e) {
                        return `<div style="margin: 5px 0;">${thanhToan.ghi_chu}</div>`;
                    }
                })()}
    </div>` : ''}

    <div class="footer">
        <p>Cảm ơn quý khách đã sử dụng dịch vụ của Bệnh viện Bình Dương!</p>
        <p>Vui lòng giữ hóa đơn này để đối chiếu khi cần thiết.</p>
    </div>
</body>
</html>
        `;

        // Tạo PDF từ HTML
        const options = {
            format: 'A4',
            printBackground: true,
            margin: { top: '20px', right: '20px', bottom: '20px', left: '20px' }
        };

        const file = { content: htmlContent };

        const pdfBuffer = await html_to_pdf.generatePdf(file, options);

        // Set response headers
        res.setHeader('Content-Type', 'application/pdf; charset=utf-8');
        res.setHeader('Content-Disposition', `attachment; filename="HoaDon_${thanhToan.ma_thanh_toan}.pdf"`);
        res.send(pdfBuffer);

    } catch (error) {
        console.error('❌ Lỗi tải hóa đơn:', error);
        if (!res.headersSent) {
            res.status(500).json({
                success: false,
                message: 'Không thể tải hóa đơn',
                error: error.message
            });
        }
    }
};