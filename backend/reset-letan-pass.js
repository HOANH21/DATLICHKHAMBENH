require('dotenv').config();
const bcrypt = require('bcrypt');
const { NguoiDung } = require('./src/models');

(async () => {
    try {
        const hashedPassword = await bcrypt.hash('123456', 10);

        await NguoiDung.update(
            { mat_khau: hashedPassword },
            { where: { email: 'letan@binhduong.vn' } }
        );

        console.log('✅ Đã reset mật khẩu letan@binhduong.vn → 123456');
        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        process.exit(1);
    }
})();
