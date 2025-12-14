const cron = require('node-cron');
const { KhamDinhKy, DatLich, BenhNhan, BacSi, NguoiDung, ChuyenKhoa } = require('../models');
const { taoMaDatLich } = require('../utils/generateCode');
const { sendMail } = require('../utils/sendMail');
const { Op } = require('sequelize');

/**
 * CRONJOB: Tự động tạo lịch hẹn định kỳ
 * Chạy mỗi ngày lúc 00:00 (nửa đêm)
 * Kiểm tra các chương trình khám định kỳ và tạo lịch hẹn cho 7 ngày tới
 */
const taoLichHenDinhKyTuDong = cron.schedule('0 0 * * *', async () => {
    console.log('\n🔄 ==================== CRONJOB: TẠO LỊCH HẸN ĐỊNH KỲ ====================');
    console.log('⏰ Thời gian chạy:', new Date().toLocaleString('vi-VN'));

    try {
        // Tìm các chương trình khám định kỳ đang hoạt động
        // và có ngày khám tiếp theo trong vòng 7 ngày tới
        const today = new Date();
        const next7Days = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

        const danhSachDinhKy = await KhamDinhKy.findAll({
            where: {
                trang_thai: 'Đang hoạt động',
                ngay_kham_tiep_theo: {
                    [Op.lte]: next7Days,
                    [Op.gte]: today
                },
                // ✅ Kiểm tra: Chưa quá ngày kết thúc (hoặc không có ngày kết thúc)
                [Op.or]: [
                    { ngay_ket_thuc: null },
                    { ngay_ket_thuc: { [Op.gte]: today } }
                ]
            },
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

        console.log(`📋 Tìm thấy ${danhSachDinhKy.length} chương trình cần tạo lịch hẹn`);

        let soLichTaoThanhCong = 0;
        let soLichTaoLoi = 0;

        for (const khamDinhKy of danhSachDinhKy) {
            try {
                // Kiểm tra xem đã tạo lịch hẹn cho ngày này chưa
                const lichDaTonTai = await DatLich.findOne({
                    where: {
                        benh_nhan_id: khamDinhKy.benh_nhan_id,
                        kham_dinh_ky_id: khamDinhKy.id,
                        ngay_kham: khamDinhKy.ngay_kham_tiep_theo,
                        trang_thai: {
                            [Op.notIn]: ['Đã hủy', 'Không đến']
                        }
                    }
                });

                if (lichDaTonTai) {
                    console.log(`   ⏭️  Bỏ qua: Lịch đã tồn tại (ID: ${lichDaTonTai.id}, Mã: ${lichDaTonTai.ma_dat_lich})`);
                    continue;
                }

                // Tạo mã đặt lịch mới
                const maDatLich = taoMaDatLich();

                // Tạo lịch hẹn mới
                const datLichMoi = await DatLich.create({
                    ma_dat_lich: maDatLich,
                    benh_nhan_id: khamDinhKy.benh_nhan_id,
                    nguoi_dat_lich_id: khamDinhKy.benhNhan?.nguoi_dung_id || null,
                    bac_si_id: khamDinhKy.bac_si_id,
                    chuyen_khoa_id: khamDinhKy.chuyen_khoa_id,
                    ngay_kham: khamDinhKy.ngay_kham_tiep_theo,
                    gio_kham: '08:00:00',
                    ly_do_kham: `Khám định kỳ: ${khamDinhKy.loai_kham_dinh_ky}`,
                    trang_thai: 'Chờ xác nhận',
                    loai_lich_kham: 'Khám định kỳ',
                    kham_dinh_ky_id: khamDinhKy.id,
                    ghi_chu: `Tự động tạo lịch định kỳ lần thứ ${khamDinhKy.so_lan_da_kham + 1}`
                });

                console.log(`   ✅ Tạo lịch hẹn: ${maDatLich} - ${khamDinhKy.benhNhan?.nguoiDung?.ho_ten} - ${new Date(khamDinhKy.ngay_kham_tiep_theo).toLocaleDateString('vi-VN')}`);

                // Cập nhật ngày khám tiếp theo và số lần đã khám
                const nextDate = new Date(khamDinhKy.ngay_kham_tiep_theo);
                nextDate.setMonth(nextDate.getMonth() + parseInt(khamDinhKy.chu_ky));

                // ✅ Kiểm tra: Nếu ngày tiếp theo vượt quá ngày kết thúc → Hoàn thành chương trình
                let trangThaiMoi = 'Đang hoạt động';
                if (khamDinhKy.ngay_ket_thuc) {
                    const ngayKetThuc = new Date(khamDinhKy.ngay_ket_thuc);
                    if (nextDate > ngayKetThuc) {
                        trangThaiMoi = 'Đã hoàn thành';
                        console.log(`   🎉 Chương trình đã hoàn thành (vượt quá ngày kết thúc: ${ngayKetThuc.toLocaleDateString('vi-VN')})`);
                    }
                }

                await khamDinhKy.update({
                    ngay_kham_tiep_theo: nextDate,
                    so_lan_da_kham: khamDinhKy.so_lan_da_kham + 1,
                    trang_thai: trangThaiMoi
                });

                // Gửi email thông báo nếu bệnh nhân đăng ký nhận email
                if (khamDinhKy.nhan_email && khamDinhKy.benhNhan?.nguoiDung?.email) {
                    try {
                        await sendMail({
                            to: khamDinhKy.benhNhan.nguoiDung.email,
                            subject: '🔔 Nhắc lịch khám định kỳ - Bệnh viện Bình Dương',
                            html: `
                                <h2>Xin chào ${khamDinhKy.benhNhan.nguoiDung.ho_ten},</h2>
                                <p>Chương trình khám định kỳ của bạn đã được tự động tạo lịch hẹn mới:</p>
                                <div style="background: #f0f7ff; padding: 20px; border-radius: 10px; margin: 20px 0;">
                                    <p><strong>📋 Mã đặt lịch:</strong> ${maDatLich}</p>
                                    <p><strong>🏥 Loại khám:</strong> ${khamDinhKy.loai_kham_dinh_ky}</p>
                                    <p><strong>📅 Ngày khám:</strong> ${new Date(khamDinhKy.ngay_kham_tiep_theo).toLocaleDateString('vi-VN')}</p>
                                    <p><strong>⏰ Giờ khám:</strong> 08:00</p>
                                    <p><strong>👨‍⚕️ Bác sĩ:</strong> ${khamDinhKy.bacSi?.nguoiDung?.ho_ten || 'Đang cập nhật'}</p>
                                    <p><strong>🏥 Chuyên khoa:</strong> ${khamDinhKy.chuyenKhoa?.ten_chuyen_khoa || 'Đang cập nhật'}</p>
                                    <p><strong>📝 Trạng thái:</strong> Chờ xác nhận</p>
                                </div>
                                <p><strong>Lưu ý:</strong> Đây là lịch hẹn tự động từ chương trình khám định kỳ của bạn.</p>
                                <p>Vui lòng đến đúng giờ hoặc liên hệ lễ tân để thay đổi lịch nếu cần.</p>
                                <p>Trân trọng,<br>Bệnh viện Bình Dương</p>
                            `
                        });
                        console.log(`   📧 Đã gửi email nhắc lịch đến ${khamDinhKy.benhNhan.nguoiDung.email}`);
                    } catch (emailError) {
                        console.error(`   ❌ Lỗi gửi email:`, emailError.message);
                    }
                }

                soLichTaoThanhCong++;

            } catch (error) {
                console.error(`   ❌ Lỗi tạo lịch cho chương trình ID ${khamDinhKy.id}:`, error.message);
                soLichTaoLoi++;
            }
        }

        console.log('\n📊 KẾT QUẢ:');
        console.log(`   ✅ Thành công: ${soLichTaoThanhCong} lịch hẹn`);
        console.log(`   ❌ Lỗi: ${soLichTaoLoi} lịch hẹn`);
        console.log('==================== KẾT THÚC CRONJOB ====================\n');

    } catch (error) {
        console.error('❌ LỖI CRONJOB TẠO LỊCH HẸN ĐỊNH KỲ:', error);
    }
}, {
    scheduled: false // Không tự động start, cần gọi .start() từ app.js
});

/**
 * CRONJOB: Gửi thông báo nhắc lịch trước 3 ngày
 * Chạy mỗi ngày lúc 08:00 sáng
 */
const guiThongBaoNhacLich = cron.schedule('0 8 * * *', async () => {
    console.log('\n📧 ==================== CRONJOB: GỬI THÔNG BÁO NHẮC LỊCH ====================');
    console.log('⏰ Thời gian chạy:', new Date().toLocaleString('vi-VN'));

    try {
        // Tìm các lịch hẹn định kỳ trong 3 ngày tới
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const next3Days = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000);

        const danhSachLichHen = await DatLich.findAll({
            where: {
                loai_lich_kham: 'Khám định kỳ',
                trang_thai: 'Chờ xác nhận',
                ngay_kham: {
                    [Op.gte]: today,
                    [Op.lte]: next3Days
                }
            },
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
                },
                {
                    model: KhamDinhKy,
                    as: 'khamDinhKy'
                }
            ]
        });

        console.log(`📋 Tìm thấy ${danhSachLichHen.length} lịch hẹn cần nhắc`);

        let soEmailGui = 0;

        for (const lichHen of danhSachLichHen) {
            // Chỉ gửi nếu chương trình khám định kỳ có bật tùy chọn nhận email
            if (!lichHen.khamDinhKy?.nhan_email || !lichHen.benhNhan?.nguoiDung?.email) {
                continue;
            }

            try {
                const soNgayConLai = Math.ceil((new Date(lichHen.ngay_kham) - today) / (1000 * 60 * 60 * 24));

                await sendMail({
                    to: lichHen.benhNhan.nguoiDung.email,
                    subject: `⏰ Nhắc lịch: Còn ${soNgayConLai} ngày đến lịch khám định kỳ`,
                    html: `
                        <h2>Xin chào ${lichHen.benhNhan.nguoiDung.ho_ten},</h2>
                        <p>Bạn có lịch khám định kỳ sắp tới:</p>
                        <div style="background: #fff3cd; padding: 20px; border-radius: 10px; margin: 20px 0; border-left: 4px solid #ffc107;">
                            <p style="font-size: 18px; font-weight: bold; color: #ff6b00;">
                                ⏰ Còn ${soNgayConLai} ngày nữa!
                            </p>
                            <p><strong>📋 Mã đặt lịch:</strong> ${lichHen.ma_dat_lich}</p>
                            <p><strong>📅 Ngày khám:</strong> ${new Date(lichHen.ngay_kham).toLocaleDateString('vi-VN')}</p>
                            <p><strong>⏰ Giờ khám:</strong> ${lichHen.gio_kham}</p>
                            <p><strong>👨‍⚕️ Bác sĩ:</strong> ${lichHen.bacSi?.nguoiDung?.ho_ten || 'Đang cập nhật'}</p>
                            <p><strong>🏥 Chuyên khoa:</strong> ${lichHen.chuyenKhoa?.ten_chuyen_khoa || 'Đang cập nhật'}</p>
                        </div>
                        <p><strong>Lưu ý quan trọng:</strong></p>
                        <ul>
                            <li>Vui lòng đến trước giờ hẹn 15 phút</li>
                            <li>Mang theo giấy tờ tùy thân và thẻ BHYT (nếu có)</li>
                            <li>Nếu không thể đến, vui lòng liên hệ lễ tân để hủy/đổi lịch</li>
                        </ul>
                        <p>Hotline: 1900-1234</p>
                        <p>Trân trọng,<br>Bệnh viện Bình Dương</p>
                    `
                });

                console.log(`   ✅ Gửi email đến ${lichHen.benhNhan.nguoiDung.email} (Mã: ${lichHen.ma_dat_lich})`);
                soEmailGui++;

            } catch (emailError) {
                console.error(`   ❌ Lỗi gửi email cho lịch ${lichHen.ma_dat_lich}:`, emailError.message);
            }
        }

        console.log(`\n📊 Đã gửi ${soEmailGui} email nhắc lịch`);
        console.log('==================== KẾT THÚC CRONJOB ====================\n');

    } catch (error) {
        console.error('❌ LỖI CRONJOB GỬI THÔNG BÁO:', error);
    }
}, {
    scheduled: false
});

/**
 * CRONJOB: Tự động hủy lịch hẹn quá hạn chưa xác nhận
 * Chạy mỗi 30 phút
 * Hủy các lịch đã quá giờ hẹn nhưng trạng thái vẫn là "Chờ xác nhận"
 */
const huyLichQuaHan = cron.schedule('*/30 * * * *', async () => {
    console.log('\n🗑️ ==================== CRONJOB: HỦY LỊCH QUÁ HẠN ====================');
    console.log('⏰ Thời gian chạy:', new Date().toLocaleString('vi-VN'));

    try {
        const now = new Date();
        const today = now.toISOString().split('T')[0]; // YYYY-MM-DD
        const currentTime = now.toTimeString().split(' ')[0].slice(0, 5); // HH:MM

        // Tìm các lịch đã quá giờ hẹn nhưng vẫn chờ xác nhận
        const lichQuaHan = await DatLich.findAll({
            where: {
                trang_thai: 'Chờ xác nhận',
                [Op.or]: [
                    // Ngày khám đã qua
                    { ngay_kham: { [Op.lt]: today } },
                    // Hoặc ngày khám là hôm nay nhưng giờ khám đã qua
                    {
                        [Op.and]: [
                            { ngay_kham: today },
                            { gio_kham: { [Op.lt]: currentTime } }
                        ]
                    }
                ]
            },
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['email', 'ho_ten']
                    }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    attributes: ['id'],
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten']
                    }]
                }
            ]
        });

        console.log(`📋 Tìm thấy ${lichQuaHan.length} lịch hẹn quá hạn chưa xác nhận`);

        let daHuy = 0;

        for (const lich of lichQuaHan) {
            try {
                // Cập nhật trạng thái thành "Đã hủy"
                await lich.update({
                    trang_thai: 'Đã hủy',
                    ghi_chu: lich.ghi_chu
                        ? `${lich.ghi_chu}\n[Hệ thống] Tự động hủy do quá hạn và chưa được xác nhận.`
                        : '[Hệ thống] Tự động hủy do quá hạn và chưa được xác nhận.'
                });

                daHuy++;

                // Gửi email thông báo cho bệnh nhân
                if (lich.benhNhan?.nguoiDung?.email) {
                    const emailContent = `
                        <h2>Thông báo hủy lịch hẹn</h2>
                        <p>Xin chào <strong>${lich.benhNhan.nguoiDung.ho_ten}</strong>,</p>
                        <p>Lịch hẹn của bạn đã bị <strong>hủy tự động</strong> do đã quá thời gian và chưa được lễ tân xác nhận.</p>
                        <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 15px 0;">
                            <p><strong>Mã đặt lịch:</strong> ${lich.ma_dat_lich}</p>
                            <p><strong>Bác sĩ:</strong> ${lich.bacSi?.nguoiDung?.ho_ten || 'Chưa xác định'}</p>
                            <p><strong>Thời gian:</strong> ${lich.ngay_kham} ${lich.gio_kham}</p>
                            <p><strong>Trạng thái:</strong> <span style="color: red;">Đã hủy</span></p>
                        </div>
                        <p>Nếu bạn vẫn muốn khám, vui lòng <strong>đặt lịch mới</strong> hoặc liên hệ:</p>
                        <p>📞 Hotline: <strong>1900-1234</strong></p>
                        <p>Xin cảm ơn!</p>
                    `;

                    await sendMail(
                        lich.benhNhan.nguoiDung.email,
                        'Thông báo hủy lịch hẹn - Bệnh viện Bình Dương',
                        emailContent
                    );

                    console.log(`   ✓ Đã hủy lịch ${lich.ma_dat_lich} và gửi email cho ${lich.benhNhan.nguoiDung.email}`);
                }

            } catch (err) {
                console.error(`   ✗ Lỗi khi hủy lịch ${lich.ma_dat_lich}:`, err.message);
            }
        }

        console.log(`✅ Đã hủy ${daHuy}/${lichQuaHan.length} lịch hẹn quá hạn`);
        console.log('==================== KẾT THÚC CRONJOB ====================\n');

    } catch (error) {
        console.error('❌ LỖI CRONJOB HỦY LỊCH QUÁ HẠN:', error);
    }
}, {
    scheduled: false
});

module.exports = {
    taoLichHenDinhKyTuDong,
    guiThongBaoNhacLich,
    huyLichQuaHan
};
