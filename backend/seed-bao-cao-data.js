require('dotenv').config();
const { sequelize, DatLich, BacSi, BenhNhan, NguoiDung, ThanhToan } = require('./src/models');

async function seedBaoCaoData() {
    try {
        console.log('🌱 Bắt đầu seed dữ liệu báo cáo...');

        // 1. Lấy bác sĩ đầu tiên trong chuyên khoa id = 1
        const bacSi = await BacSi.findOne({
            where: { chuyen_khoa_id: 1 },
            include: [{
                model: NguoiDung,
                as: 'nguoiDung'
            }]
        });

        if (!bacSi) {
            console.log('❌ Không tìm thấy bác sĩ nào trong chuyên khoa 1');
            return;
        }

        console.log(`✅ Tìm thấy bác sĩ: ${bacSi.nguoiDung.ho_ten}`);

        // 2. Lấy hoặc tạo bệnh nhân
        let benhNhan = await BenhNhan.findOne();

        if (!benhNhan) {
            // Tạo người dùng cho bệnh nhân
            const nguoiDungBN = await NguoiDung.create({
                ho_ten: 'Nguyễn Văn A',
                email: 'nguyenvana@example.com',
                mat_khau: 'password123',
                so_dien_thoai: '0901234567',
                vai_tro: 'Bệnh nhân',
                xac_thuc_email: true
            });

            benhNhan = await BenhNhan.create({
                nguoi_dung_id: nguoiDungBN.id,
                ma_benh_nhan: 'BN' + Date.now(),
                ngay_sinh: '1990-01-01',
                gioi_tinh: 'Nam',
                dia_chi: 'Hà Nội'
            });

            console.log(`✅ Tạo bệnh nhân mới: ${nguoiDungBN.ho_ten}`);
        } else {
            console.log(`✅ Sử dụng bệnh nhân có sẵn`);
        }

        // 3. Tạo các lịch khám với trạng thái Hoàn thành
        const appointments = [];
        const today = new Date();

        for (let i = 0; i < 15; i++) {
            const ngayKham = new Date(today);
            ngayKham.setDate(today.getDate() - i * 2); // Tạo lịch cách nhau 2 ngày

            const datLich = await DatLich.create({
                ma_dat_lich: 'DL' + Date.now() + i,
                benh_nhan_id: benhNhan.id,
                bac_si_id: bacSi.id,
                chuyen_khoa_id: bacSi.chuyen_khoa_id,
                ngay_kham: ngayKham.toISOString().split('T')[0],
                gio_kham: ['08:00', '09:00', '10:00', '14:00', '15:00'][i % 5],
                ly_do_kham: 'Khám tổng quát',
                trang_thai: 'Hoàn thành',
                loai_lich_kham: 'kham_benh',
                benh_nhan_ho_ten: 'Nguyễn Văn A',
                benh_nhan_so_dien_thoai: '0901234567',
                benh_nhan_gioi_tinh: 'Nam',
                benh_nhan_ngay_sinh: '1990-01-01'
            });

            appointments.push(datLich);

            // Tạo thanh toán cho mỗi lịch
            const phiKham = [200000, 300000, 250000, 350000, 280000][i % 5];

            await ThanhToan.create({
                ma_thanh_toan: 'TT' + Date.now() + i,
                dat_lich_id: datLich.id,
                benh_nhan_id: benhNhan.id,
                tong_tien: phiKham,
                benh_nhan_tra: phiKham,
                con_thieu: 0,
                phuong_thuc_thanh_toan: 'Tiền mặt',
                trang_thai: 'Đã thanh toán',
                ngay_thanh_toan: ngayKham.toISOString().split('T')[0]
            });
        }

        console.log(`✅ Đã tạo ${appointments.length} lịch khám hoàn thành`);
        console.log(`✅ Đã tạo ${appointments.length} thanh toán`);

        // 4. Tính tổng doanh thu
        const tongDoanhThu = appointments.length * 250000; // Trung bình 250k
        console.log(`💰 Tổng doanh thu mẫu: ${tongDoanhThu.toLocaleString('vi-VN')} VNĐ`);

        console.log('\n🎉 Seed dữ liệu báo cáo hoàn tất!');
        console.log('📊 Giờ bạn có thể xem báo cáo tại trang Báo cáo & Thống kê');

    } catch (error) {
        console.error('❌ Lỗi khi seed dữ liệu:', error);
    } finally {
        await sequelize.close();
    }
}

seedBaoCaoData();
