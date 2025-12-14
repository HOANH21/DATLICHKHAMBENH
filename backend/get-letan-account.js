require('dotenv').config();
const { NguoiDung, VaiTro } = require('./src/models');

(async () => {
    try {
        const letans = await NguoiDung.findAll({
            include: [{
                model: VaiTro,
                as: 'vaiTro',
                where: { ten_vai_tro: 'Lễ tân' }
            }],
            limit: 3
        });

        console.log('\n📋 TÀI KHOẢN LỄ TÂN:');
        letans.forEach(lt => {
            console.log(`- Email: ${lt.email} | Tên: ${lt.ho_ten}`);
        });

        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        process.exit(1);
    }
})();
