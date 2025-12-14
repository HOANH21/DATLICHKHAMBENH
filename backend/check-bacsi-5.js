require('dotenv').config();
const { sequelize, BacSi, NguoiDung } = require('./src/models');

(async () => {
    try {
        await sequelize.authenticate();

        const bacsi = await BacSi.findByPk(5, {
            include: [{ model: NguoiDung, as: 'nguoiDung' }]
        });

        console.log('\n👨‍⚕️ BÁC SĨ ID = 5:');
        console.log(JSON.stringify(bacsi, null, 2));

        if (bacsi && !bacsi.nguoiDung) {
            console.log('\n⚠️ BacSi có nguoi_dung_id:', bacsi.nguoi_dung_id);
            const nguoiDung = await NguoiDung.findByPk(bacsi.nguoi_dung_id);
            console.log('Kiểm tra trực tiếp NguoiDung:', nguoiDung ? nguoiDung.ho_ten : 'KHÔNG TỒN TẠI');
        }

        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        process.exit(1);
    }
})();
