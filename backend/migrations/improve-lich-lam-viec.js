/**
 * Migration: Cải thiện bảng lichlamviec
 * - Thêm trường ca_lam_viec (Sáng, Chiều, Cả ngày)
 * - Thêm các trạng thái mới (Nghỉ phép, Nghỉ bệnh, Công tác)
 * - Seed data mặc định (Thứ 2-6) cho tất cả bác sĩ
 */

require('dotenv').config();
const { sequelize } = require('../src/models');

async function improveLichLamViec() {
    try {
        console.log('🔧 BẮT ĐẦU MIGRATION: Cải thiện bảng lichlamviec');
        console.log('='.repeat(70));

        // Kiểm tra bảng tồn tại
        const [tables] = await sequelize.query("SHOW TABLES LIKE 'lichlamviec'");

        if (tables.length === 0) {
            console.log('❌ Bảng lichlamviec chưa tồn tại. Tạo mới...');

            await sequelize.query(`
                CREATE TABLE lichlamviec (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    bac_si_id INT NOT NULL,
                    ngay_lam_viec DATE NOT NULL,
                    ca_lam_viec ENUM('Sáng', 'Chiều', 'Cả ngày') DEFAULT 'Cả ngày',
                    gio_bat_dau TIME DEFAULT '08:00:00',
                    gio_ket_thuc TIME DEFAULT '17:00:00',
                    phong_kham_id INT NULL,
                    trang_thai ENUM('Đang làm việc', 'Nghỉ phép', 'Nghỉ bệnh', 'Công tác', 'Đã hủy') DEFAULT 'Đang làm việc',
                    ghi_chu TEXT NULL,
                    ngay_tao TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (bac_si_id) REFERENCES bacsi(id) ON DELETE CASCADE,
                    FOREIGN KEY (phong_kham_id) REFERENCES phongkham(id) ON DELETE SET NULL,
                    UNIQUE KEY unique_lich (bac_si_id, ngay_lam_viec)
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
            `);

            console.log('✅ Đã tạo bảng lichlamviec');
        } else {
            console.log('✅ Bảng lichlamviec đã tồn tại');

            // Kiểm tra cột ca_lam_viec
            const [columns] = await sequelize.query("SHOW COLUMNS FROM lichlamviec LIKE 'ca_lam_viec'");

            if (columns.length === 0) {
                console.log('📝 Thêm cột ca_lam_viec...');
                await sequelize.query(`
                    ALTER TABLE lichlamviec 
                    ADD COLUMN ca_lam_viec ENUM('Sáng', 'Chiều', 'Cả ngày') DEFAULT 'Cả ngày'
                    AFTER ngay_lam_viec;
                `);
                console.log('✅ Đã thêm cột ca_lam_viec');
            }

            // Cập nhật ENUM trang_thai
            console.log('📝 Cập nhật ENUM trang_thai...');
            await sequelize.query(`
                ALTER TABLE lichlamviec 
                MODIFY COLUMN trang_thai ENUM('Đang làm việc', 'Nghỉ phép', 'Nghỉ bệnh', 'Công tác', 'Đã hủy') 
                DEFAULT 'Đang làm việc';
            `);
            console.log('✅ Đã cập nhật ENUM trang_thai');

            // Thêm unique constraint nếu chưa có
            const [indexes] = await sequelize.query(`
                SHOW INDEX FROM lichlamviec WHERE Key_name = 'unique_lich';
            `);

            if (indexes.length === 0) {
                console.log('📝 Thêm unique constraint...');
                await sequelize.query(`
                    ALTER TABLE lichlamviec 
                    ADD UNIQUE KEY unique_lich (bac_si_id, ngay_lam_viec);
                `);
                console.log('✅ Đã thêm unique constraint');
            }
        }

        // ===== SEED DATA: Tạo lịch làm việc mặc định cho tất cả bác sĩ =====
        console.log('\n📅 BẮT ĐẦU SEED DATA: Lịch làm việc mặc định');
        console.log('='.repeat(70));

        // Lấy danh sách bác sĩ đang làm việc
        const [bacSiList] = await sequelize.query(`
            SELECT id, ma_bac_si FROM bacsi WHERE trang_thai = 'Đang làm việc';
        `);

        console.log(`✅ Tìm thấy ${bacSiList.length} bác sĩ đang làm việc`);

        if (bacSiList.length === 0) {
            console.log('⚠️  Không có bác sĩ nào trong hệ thống');
            return;
        }

        // Tạo lịch cho 30 ngày tiếp theo (chỉ thứ 2-6)
        const startDate = new Date();
        const endDate = new Date();
        endDate.setDate(endDate.getDate() + 30);

        let insertCount = 0;
        let skipCount = 0;

        for (const bacSi of bacSiList) {
            const currentDate = new Date(startDate);

            while (currentDate <= endDate) {
                const dayOfWeek = currentDate.getDay(); // 0 = CN, 1 = T2, ..., 6 = T7

                // Chỉ tạo lịch cho thứ 2-6 (1-5)
                if (dayOfWeek >= 1 && dayOfWeek <= 5) {
                    const ngayLamViec = currentDate.toISOString().split('T')[0];

                    try {
                        await sequelize.query(`
                            INSERT INTO lichlamviec 
                            (bac_si_id, ngay_lam_viec, ca_lam_viec, gio_bat_dau, gio_ket_thuc, trang_thai)
                            VALUES (?, ?, 'Cả ngày', '08:00:00', '17:00:00', 'Đang làm việc')
                            ON DUPLICATE KEY UPDATE trang_thai = trang_thai;
                        `, {
                            replacements: [bacSi.id, ngayLamViec]
                        });

                        insertCount++;
                    } catch (error) {
                        // Bỏ qua lỗi duplicate key
                        if (error.message.includes('Duplicate entry')) {
                            skipCount++;
                        } else {
                            console.error(`❌ Lỗi tạo lịch cho bác sĩ ${bacSi.ma_bac_si}:`, error.message);
                        }
                    }
                }

                // Chuyển sang ngày tiếp theo
                currentDate.setDate(currentDate.getDate() + 1);
            }
        }

        console.log('\n📊 KẾT QUẢ SEED DATA:');
        console.log(`   ✅ Đã tạo: ${insertCount} bản ghi mới`);
        console.log(`   ⏭️  Đã bỏ qua (trùng): ${skipCount} bản ghi`);
        console.log(`   📅 Thời gian: ${startDate.toLocaleDateString('vi-VN')} → ${endDate.toLocaleDateString('vi-VN')}`);
        console.log(`   👨‍⚕️ Số bác sĩ: ${bacSiList.length}`);
        console.log(`   📋 Lịch làm việc: Thứ 2-6, 08:00-17:00`);

        console.log('\n✅ MIGRATION HOÀN THÀNH');
        console.log('='.repeat(70));

    } catch (error) {
        console.error('\n❌ LỖI MIGRATION:', error);
        throw error;
    } finally {
        await sequelize.close();
    }
}

// Chạy migration
if (require.main === module) {
    improveLichLamViec()
        .then(() => process.exit(0))
        .catch((err) => {
            console.error(err);
            process.exit(1);
        });
}

module.exports = improveLichLamViec;
