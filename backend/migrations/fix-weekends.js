/**
 * Script: Xóa tất cả weekends và thêm lại đúng
 */

require('dotenv').config();
const { sequelize } = require('../src/models');

async function fixWeekends() {
    try {
        console.log('🗑️  Xóa tất cả weekends cũ...');

        await sequelize.query(`
            DELETE FROM ngay_nghi WHERE loai = 'Nghỉ bệnh viện'
        `);

        console.log('✅ Đã xóa tất cả weekends cũ');

        console.log('\n📅 Thêm lại weekends ĐÚNG...');
        console.log('='.repeat(70));

        const today = new Date();
        const oneYearLater = new Date();
        oneYearLater.setFullYear(oneYearLater.getFullYear() + 1);

        let insertCount = 0;
        const weekendDates = [];

        // Lặp qua tất cả các ngày trong 1 năm (FIX: Dùng local date, KHÔNG dùng UTC)
        for (let d = new Date(today); d <= oneYearLater; d.setDate(d.getDate() + 1)) {
            // QUAN TRỌNG: Tạo dateString TRƯỚC khi lấy dayOfWeek để đảm bảo cùng timezone
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            const dateString = `${year}-${month}-${day}`;

            // Tạo lại Date object từ dateString để đảm bảo local timezone
            const localDate = new Date(dateString + 'T00:00:00');
            const dayOfWeek = localDate.getDay(); // 0 = Chủ nhật, 6 = Thứ 7

            if (dayOfWeek === 0 || dayOfWeek === 6) {
                const dayName = dayOfWeek === 0 ? 'Chủ nhật' : 'Thứ 7';

                weekendDates.push({
                    ngay: dateString,
                    ten: dayName,
                    loai: 'Nghỉ bệnh viện'
                });
            }
        }

        console.log(`📊 Tìm thấy ${weekendDates.length} ngày thứ 7/Chủ nhật\n`);

        // Insert vào database (IGNORE nếu trùng ngày lễ)
        for (const weekend of weekendDates) {
            await sequelize.query(`
                INSERT IGNORE INTO ngay_nghi (ngay_nghi, ten_ngay_le, loai)
                VALUES (?, ?, ?)
            `, {
                replacements: [weekend.ngay, weekend.ten, weekend.loai]
            });
            insertCount++;

            // Log mỗi 10 ngày
            if (insertCount % 10 === 0) {
                console.log(`   ✅ Đã thêm ${insertCount}/${weekendDates.length} ngày...`);
            }
        }

        console.log('\n📊 KẾT QUẢ:');
        console.log(`   ✅ Đã thêm: ${insertCount} ngày`);
        console.log(`   📅 Từ ${today.toLocaleDateString('vi-VN')} → ${oneYearLater.toLocaleDateString('vi-VN')}`);

        // Verify
        console.log('\n🔍 KIỂM TRA MỘT SỐ NGÀY:');
        const testDates = ['2025-11-14', '2025-11-15', '2025-11-16', '2025-11-17'];

        for (const testDate of testDates) {
            const d = new Date(testDate);
            const dayNames = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
            const actualDay = dayNames[d.getDay()];

            const [result] = await sequelize.query(`
                SELECT * FROM ngay_nghi WHERE ngay_nghi = ? AND loai = 'Nghỉ bệnh viện'
            `, { replacements: [testDate] });

            if (result.length > 0) {
                console.log(`   ${testDate} (${actualDay}) → ✅ Có trong DB: "${result[0].ten_ngay_le}"`);
            } else {
                console.log(`   ${testDate} (${actualDay}) → ❌ KHÔNG có trong DB (ngày làm việc)`);
            }
        }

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
    fixWeekends()
        .then(() => process.exit(0))
        .catch((err) => {
            console.error(err);
            process.exit(1);
        });
}

module.exports = fixWeekends;
