/**
 * Email Templates cho hệ thống đặt lịch khám
 */

/**
 * Template email xác nhận lịch khám
 */
const xacNhanLichKhamTemplate = (data) => {
    const {
        hoTenBenhNhan,
        maDatLich,
        hoTenBacSi,
        chuyenKhoa,
        ngayKham,
        gioKham,
        phongKham,
        lyDoKham
    } = data;

    const subject = `✅ Xác nhận lịch khám - ${maDatLich}`;

    const html = `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f5f5f5;
            }
            .container {
                background: linear-gradient(135deg, #E0F7F4 0%, #ffffff 100%);
                border-radius: 16px;
                overflow: hidden;
                box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
            }
            .header {
                background: linear-gradient(135deg, #6DD5ED 0%, #2193B0 100%);
                color: white;
                padding: 30px;
                text-align: center;
            }
            .header h1 {
                margin: 0;
                font-size: 28px;
                font-weight: bold;
            }
            .header .icon {
                font-size: 48px;
                margin-bottom: 10px;
            }
            .content {
                padding: 30px;
                background: white;
            }
            .greeting {
                font-size: 18px;
                margin-bottom: 20px;
                color: #2193B0;
            }
            .info-box {
                background: #E0F7F4;
                border-left: 4px solid #00C7A9;
                padding: 20px;
                margin: 20px 0;
                border-radius: 8px;
            }
            .info-row {
                display: flex;
                padding: 10px 0;
                border-bottom: 1px solid #B3EDE5;
            }
            .info-row:last-child {
                border-bottom: none;
            }
            .info-label {
                font-weight: bold;
                color: #2193B0;
                min-width: 150px;
            }
            .info-value {
                color: #424242;
            }
            .highlight {
                background: linear-gradient(135deg, #A8E6CF 0%, #7DD3C0 100%);
                padding: 15px;
                border-radius: 8px;
                margin: 20px 0;
                text-align: center;
            }
            .highlight strong {
                color: #00604F;
                font-size: 20px;
            }
            .notes {
                background: #FFF9E6;
                border-left: 4px solid #FFB74D;
                padding: 15px;
                margin: 20px 0;
                border-radius: 8px;
            }
            .notes h3 {
                margin: 0 0 10px 0;
                color: #F57C00;
            }
            .footer {
                background: #f8f9fa;
                padding: 20px;
                text-align: center;
                color: #757575;
                font-size: 14px;
            }
            .footer a {
                color: #00C7A9;
                text-decoration: none;
            }
            .button {
                display: inline-block;
                background: linear-gradient(135deg, #6DD5ED 0%, #2193B0 100%);
                color: white;
                padding: 12px 30px;
                text-decoration: none;
                border-radius: 25px;
                margin: 20px 0;
                font-weight: bold;
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <div class="icon">✅</div>
                <h1>Lịch khám đã được xác nhận</h1>
                <p>Bệnh viện Bình Dương</p>
            </div>
            
            <div class="content">
                <p class="greeting">Kính chào ${hoTenBenhNhan},</p>
                
                <p>Lịch khám của bạn đã được <strong>xác nhận thành công</strong>. Vui lòng đến đúng giờ để được phục vụ tốt nhất.</p>
                
                <!-- QR Code Section -->
                <div style="background: linear-gradient(135deg, #FFF9E6 0%, #FFFBF0 100%); border: 3px dashed #FFB74D; border-radius: 12px; padding: 20px; margin: 25px 0; text-align: center;">
                    <h3 style="color: #F57C00; margin: 0 0 15px 0; font-size: 20px;">📱 MÃ QR CHECK-IN</h3>
                    <img src="cid:qrcode" alt="QR Code Check-in" style="max-width: 250px; height: auto; border: 4px solid white; border-radius: 8px; box-shadow: 0 4px 15px rgba(0,0,0,0.15); margin: 10px 0;" />
                    <div style="background: #FFF3E0; padding: 12px; border-radius: 8px; margin-top: 15px; font-size: 14px; color: #E65100;">
                        <strong>💡 Hướng dẫn sử dụng:</strong><br>
                        Khi đến bệnh viện, vui lòng đưa mã QR này cho lễ tân quét để check-in nhanh chóng!
                    </div>
                </div>
                
                <div class="highlight">
                    <p style="margin: 0;">Mã đặt lịch của bạn</p>
                    <strong>${maDatLich}</strong>
                </div>
                
                <div class="info-box">
                    <div class="info-row">
                        <span class="info-label">👨‍⚕️ Bác sĩ khám:</span>
                        <span class="info-value">${hoTenBacSi}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">🏥 Chuyên khoa:</span>
                        <span class="info-value">${chuyenKhoa}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">📅 Ngày khám:</span>
                        <span class="info-value">${ngayKham}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">⏰ Giờ khám:</span>
                        <span class="info-value">${gioKham}</span>
                    </div>
                    ${phongKham ? `
                    <div class="info-row">
                        <span class="info-label">🚪 Phòng khám:</span>
                        <span class="info-value">${phongKham}</span>
                    </div>
                    ` : ''}
                    ${lyDoKham ? `
                    <div class="info-row">
                        <span class="info-label">📋 Lý do khám:</span>
                        <span class="info-value">${lyDoKham}</span>
                    </div>
                    ` : ''}
                </div>
                
                <div class="notes">
                    <h3>📌 Lưu ý quan trọng:</h3>
                    <ul style="margin: 10px 0; padding-left: 20px;">
                        <li>Vui lòng đến <strong>trước 15 phút</strong> để làm thủ tục</li>
                        <li>Mang theo <strong>CMND/CCCD</strong> hoặc <strong>đưa mã QR</strong> cho lễ tân</li>
                        <li>Mang theo <strong>bệnh án cũ</strong> (nếu có)</li>
                        <li>Nếu cần hủy/đổi lịch, vui lòng thông báo trước <strong>ít nhất 6 giờ</strong></li>
                    </ul>
                </div>
                
                <div style="text-align: center;">
                    <a href="http://localhost:3000/lich-su-dat-lich" class="button">Xem lịch sử đặt lịch</a>
                </div>
                
                <p style="margin-top: 30px; color: #757575;">
                    Nếu bạn có bất kỳ câu hỏi nào, vui lòng liên hệ hotline: <strong style="color: #00C7A9;">1900 2115</strong>
                </p>
            </div>
            
            <div class="footer">
                <p><strong>Bệnh viện Bình Dương</strong></p>
                <p>Địa chỉ: 123 Đường ABC, Thủ Dầu Một, Bình Dương</p>
                <p>Email: <a href="mailto:contact@benhvienbinhduong.vn">contact@benhvienbinhduong.vn</a> | Hotline: 1900 2115</p>
                <p style="margin-top: 15px; font-size: 12px; color: #999;">
                    © 2025 Bệnh viện Bình Dương. Hệ thống quản trị tận tâm.
                </p>
            </div>
        </div>
    </body>
    </html>
    `;

    const text = `
XÁC NHẬN LỊCH KHÁM - ${maDatLich}

Kính chào ${hoTenBenhNhan},

Lịch khám của bạn đã được xác nhận thành công.

THÔNG TIN LỊCH KHÁM:
- Bác sĩ khám: ${hoTenBacSi}
- Chuyên khoa: ${chuyenKhoa}
- Ngày khám: ${ngayKham}
- Giờ khám: ${gioKham}
${phongKham ? `- Phòng khám: ${phongKham}` : ''}
${lyDoKham ? `- Lý do khám: ${lyDoKham}` : ''}

LƯU Ý:
- Vui lòng đến trước 15 phút để làm thủ tục
- Mang theo CMND/CCCD và Mã đặt lịch
- Mang theo bệnh án cũ (nếu có)
- Nếu cần hủy/đổi lịch, vui lòng thông báo trước ít nhất 6 giờ

Hotline: 1900 2115
Email: contact@benhvienbinhduong.vn

Trân trọng,
Bệnh viện Bình Dương
    `;

    return { subject, html, text };
};

/**
 * Template email hủy lịch khám
 */
const huyLichKhamTemplate = (data) => {
    const {
        hoTenBenhNhan,
        maDatLich,
        hoTenBacSi,
        ngayKham,
        gioKham,
        lyDoHuy
    } = data;

    const subject = `❌ Thông báo hủy lịch khám - ${maDatLich}`;

    const html = `
    <!DOCTYPE html>
    <html lang="vi">
    <head>
        <meta charset="UTF-8">
        <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
            .container { background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            .header { background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%); color: white; padding: 30px; text-align: center; }
            .content { padding: 30px; }
            .info-box { background: #fee2e2; border-left: 4px solid #ef4444; padding: 15px; margin: 20px 0; }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>❌ Lịch khám đã bị hủy</h1>
            </div>
            <div class="content">
                <p>Kính chào ${hoTenBenhNhan},</p>
                <p>Lịch khám của bạn với mã <strong>${maDatLich}</strong> đã bị hủy.</p>
                
                <div class="info-box">
                    <p><strong>Thông tin lịch đã hủy:</strong></p>
                    <p>Bác sĩ: ${hoTenBacSi}</p>
                    <p>Ngày: ${ngayKham} - ${gioKham}</p>
                    ${lyDoHuy ? `<p>Lý do: ${lyDoHuy}</p>` : ''}
                </div>
                
                <p>Nếu bạn muốn đặt lại lịch khám, vui lòng truy cập hệ thống hoặc liên hệ hotline: <strong>1900 2115</strong></p>
            </div>
        </div>
    </body>
    </html>
    `;

    return { subject, html, text: subject };
};

module.exports = {
    xacNhanLichKhamTemplate,
    huyLichKhamTemplate
};
