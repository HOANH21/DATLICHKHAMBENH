require('dotenv').config();
const { BenhNhan, NguoiDung } = require('./src/models');

(async () => {
    try {
        const bn = await BenhNhan.findByPk(196, {
            include: [{ model: NguoiDung, as: 'nguoiDung' }]
        });

        console.log('\n📋 BỆNH NHÂN ID=196:');
        console.log(JSON.stringify(bn, null, 2));

        if (bn && bn.nguoi_dung_id) {
            const nguoiDung = await NguoiDung.findByPk(bn.nguoi_dung_id);
            console.log('\n🔍 Query trực tiếp NguoiDung:', nguoiDung ? nguoiDung.ho_ten : 'KHÔNG TỒN TẠI');
        }

        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        process.exit(1);
    }
})();
