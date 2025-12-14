require('dotenv').config();
const { sequelize, DatLich, NguoiDung } = require('./src/models');

(async () => {
    try {
        await sequelize.authenticate();
        console.log('✓ Database connected');

        const lich = await DatLich.findOne({
            where: { ma_dat_lich: 'DL-82DE8EEF' },
            raw: true
        });

        if (!lich) {
            console.log('❌ Không tìm thấy lịch DL-82DE8EEF');
            process.exit(1);
        }

        console.log('\n📋 THÔNG TIN LỊCH HẸN:');
        console.log('Mã đặt lịch:', lich.ma_dat_lich);
        console.log('Ngày khám:', lich.ngay_kham);
        console.log('Giờ khám:', lich.gio_kham);
        console.log('Trạng thái:', lich.trang_thai);
        console.log('ID Bệnh nhân:', lich.benh_nhan_id);
        console.log('ID Bác sĩ:', lich.bac_si_id);

        if (lich.bac_si_id) {
            const bacsi = await NguoiDung.findByPk(lich.bac_si_id);
            console.log('\n👨‍⚕️ BÁC SĨ:', bacsi ? bacsi.ho_ten : '❌ KHÔNG TÌM THẤY');
        } else {
            console.log('\n👨‍⚕️ BÁC SĨ: ❌ CHƯA CÓ (bac_si_id = null)');
        }

        const benhnhan = await NguoiDung.findByPk(lich.benh_nhan_id);
        console.log('👤 BỆNH NHÂN:', benhnhan ? benhnhan.ho_ten : 'Không tìm thấy');

        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        process.exit(1);
    }
})();
