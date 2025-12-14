/**
 * Script: Xóa tất cả weekends khỏi DB
 * Lý do: Chuyển sang tính toán realtime, không cần lưu weekend nữa
 */

require('dotenv').config();
const { sequelize } = require('../src/models');

async function removeWeekends() {
    try {
        console.log('🗑️  Xóa tất cả weekends khỏi database...');
        console.log('💡 Từ giờ weekend sẽ được tính toán realtime, không lưu DB');
        console.log('='.repeat(70));

        const [result] = await sequelize.query(`
            DELETE FROM ngay_nghi WHERE loai = 'Nghỉ bệnh viện'
        `);

        console.log(`✅ Đã xóa ${result.affectedRows} weekends`);

        // Kiểm tra còn lại gì
        const [remaining] = await sequelize.query(`
            SELECT COUNT(*) as total FROM ngay_nghi
        `);

        console.log(`📊 Còn lại ${remaining[0].total} ngày lễ trong database`);

        // Hiển thị một số ngày lễ
        const [holidays] = await sequelize.query(`
            SELECT ngay_nghi, ten_ngay_le, loai 
            FROM ngay_nghi 
            ORDER BY ngay_nghi 
            LIMIT 10
        `);

        console.log('\n📅 Một số ngày lễ trong DB:');
        holidays.forEach(h => {
            console.log(`   ${h.ngay_nghi} - ${h.ten_ngay_le} (${h.loai})`);
        });

        console.log('\n✅ HOÀN THÀNH - Weekend giờ được tính toán realtime!');
        console.log('='.repeat(70));

    } catch (error) {
        console.error('\n❌ LỖI:', error);
        throw error;
    } finally {
        await sequelize.close();
    }
}

if (require.main === module) {
    removeWeekends()
        .then(() => process.exit(0))
        .catch((err) => {
            console.error(err);
            process.exit(1);
        });
}

module.exports = removeWeekends;
