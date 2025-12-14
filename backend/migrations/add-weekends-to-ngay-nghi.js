/**
 * Script: Tự động thêm thứ 7 và Chủ nhật vào bảng ngay_nghi
 * Thời gian: Từ hôm nay đến 1 năm sau
 */

require('dotenv').config();
const { sequelize } = require('../src/models');

async function addWeekends() {
    try {
        console.log('📅 BẮT ĐẦU: Thêm thứ 7 và Chủ nhật vào ngày nghỉ');
        console.log('='.repeat(70));

        const today = new Date();
        const oneYearLater = new Date();
        oneYearLater.setFullYear(oneYearLater.getFullYear() + 1);

        let insertCount = 0;
        let skipCount = 0;
        const weekendDates = [];

        // Lặp qua tất cả các ngày trong 1 năm
        for (let d = new Date(today); d <= oneYearLater; d.setDate(d.getDate() + 1)) {
            const dayOfWeek = d.getDay(); // 0 = Chủ nhật, 6 = Thứ 7

            if (dayOfWeek === 0 || dayOfWeek === 6) {
                const dateString = d.toISOString().split('T')[0];
                const dayName = dayOfWeek === 0 ? 'Chủ nhật' : 'Thứ 7';

                weekendDates.push({
                    ngay: dateString,
                    ten: dayName,
                    loai: 'Nghỉ bệnh viện'
                });
            }
        }

        console.log(`📊 Tìm thấy ${weekendDates.length} ngày thứ 7/Chủ nhật\n`);

        // Insert vào database
        for (const weekend of weekendDates) {
            try {
                await sequelize.query(`
                    INSERT INTO ngay_nghi (ngay_nghi, ten_ngay_le, loai)
                    VALUES (?, ?, ?)
                    ON DUPLICATE KEY UPDATE ten_ngay_le = ten_ngay_le;
                `, {
                    replacements: [weekend.ngay, weekend.ten, weekend.loai]
                });
                insertCount++;

                // Chỉ log mỗi tháng 1 lần để không spam
                if (insertCount % 8 === 0) {
                    console.log(`   ✅ Đã thêm ${insertCount} ngày nghỉ...`);
                }
            } catch (error) {
                if (error.message.includes('Duplicate entry')) {
                    skipCount++;
                } else {
                    console.error(`   ❌ Lỗi thêm ${weekend.ngay}:`, error.message);
                }
            }
        }

        console.log('\n📊 KẾT QUẢ:');
        console.log(`   ✅ Đã thêm: ${insertCount} ngày`);
        console.log(`   ⏭️  Đã bỏ qua (trùng): ${skipCount} ngày`);
        console.log(`   📅 Thời gian: ${today.toLocaleDateString('vi-VN')} → ${oneYearLater.toLocaleDateString('vi-VN')}`);

        console.log('\n✅ HOÀN THÀNH');
        console.log('='.repeat(70));

    } catch (error) {
        console.error('\n❌ LỖI:', error);
        throw error;
    } finally {
        await sequelize.close();
    }
}

// Chạy script
if (require.main === module) {
    addWeekends()
        .then(() => process.exit(0))
        .catch((err) => {
            console.error(err);
            process.exit(1);
        });
}

module.exports = addWeekends;
