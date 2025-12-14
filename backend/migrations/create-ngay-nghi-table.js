/**
 * Migration: Tạo bảng ngay_nghi (Ngày nghỉ, ngày lễ, tết)
 * Mục đích: Không cho phép đặt lịch vào các ngày bệnh viện nghỉ
 */

require('dotenv').config();
const { sequelize } = require('../src/models');

async function createNgayNghiTable() {
    try {
        console.log('🔧 BẮT ĐẦU MIGRATION: Tạo bảng ngay_nghi');
        console.log('='.repeat(70));

        // Tạo bảng ngay_nghi
        await sequelize.query(`
            CREATE TABLE IF NOT EXISTS ngay_nghi (
                id INT AUTO_INCREMENT PRIMARY KEY,
                ngay_nghi DATE NOT NULL UNIQUE,
                ten_ngay_le VARCHAR(200) NOT NULL,
                loai ENUM('Lễ quốc gia', 'Tết', 'Nghỉ bệnh viện') DEFAULT 'Lễ quốc gia',
                ghi_chu VARCHAR(500) NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                INDEX idx_ngay_nghi (ngay_nghi),
                INDEX idx_loai (loai)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `);

        console.log('✅ Đã tạo bảng ngay_nghi');

        // ===== SEED DATA: Ngày lễ 2025-2026 =====
        console.log('\n📅 BẮT ĐẦU SEED DATA: Ngày lễ Việt Nam 2025-2026');
        console.log('='.repeat(70));

        const ngayLeList = [
            // ===== NĂM 2025 =====
            { ngay: '2025-01-01', ten: 'Tết Dương Lịch', loai: 'Lễ quốc gia' },
            { ngay: '2025-01-28', ten: 'Tết Nguyên Đán (29 Tết)', loai: 'Tết' },
            { ngay: '2025-01-29', ten: 'Tết Nguyên Đán (30 Tết)', loai: 'Tết' },
            { ngay: '2025-01-30', ten: 'Tết Nguyên Đán (Mùng 1)', loai: 'Tết' },
            { ngay: '2025-01-31', ten: 'Tết Nguyên Đán (Mùng 2)', loai: 'Tết' },
            { ngay: '2025-02-01', ten: 'Tết Nguyên Đán (Mùng 3)', loai: 'Tết' },
            { ngay: '2025-02-02', ten: 'Tết Nguyên Đán (Mùng 4)', loai: 'Tết' },
            { ngay: '2025-02-03', ten: 'Tết Nguyên Đán (Mùng 5)', loai: 'Tết' },
            { ngay: '2025-04-10', ten: 'Giỗ Tổ Hùng Vương (10/3 ÂL)', loai: 'Lễ quốc gia' },
            { ngay: '2025-04-30', ten: 'Ngày Giải Phóng Miền Nam', loai: 'Lễ quốc gia' },
            { ngay: '2025-05-01', ten: 'Quốc Tế Lao Động', loai: 'Lễ quốc gia' },
            { ngay: '2025-09-01', ten: 'Nghỉ bù Quốc Khánh', loai: 'Lễ quốc gia' },
            { ngay: '2025-09-02', ten: 'Quốc Khánh 2/9', loai: 'Lễ quốc gia' },
            { ngay: '2025-09-03', ten: 'Nghỉ bù Quốc Khánh', loai: 'Lễ quốc gia' },

            // ===== NĂM 2026 =====
            { ngay: '2026-01-01', ten: 'Tết Dương Lịch', loai: 'Lễ quốc gia' },
            { ngay: '2026-02-16', ten: 'Tết Nguyên Đán (29 Tết)', loai: 'Tết' },
            { ngay: '2026-02-17', ten: 'Tết Nguyên Đán (30 Tết)', loai: 'Tết' },
            { ngay: '2026-02-18', ten: 'Tết Nguyên Đán (Mùng 1)', loai: 'Tết' },
            { ngay: '2026-02-19', ten: 'Tết Nguyên Đán (Mùng 2)', loai: 'Tết' },
            { ngay: '2026-02-20', ten: 'Tết Nguyên Đán (Mùng 3)', loai: 'Tết' },
            { ngay: '2026-02-21', ten: 'Tết Nguyên Đán (Mùng 4)', loai: 'Tết' },
            { ngay: '2026-02-22', ten: 'Tết Nguyên Đán (Mùng 5)', loai: 'Tết' },
            { ngay: '2026-03-30', ten: 'Giỗ Tổ Hùng Vương (10/3 ÂL)', loai: 'Lễ quốc gia' },
            { ngay: '2026-04-30', ten: 'Ngày Giải Phóng Miền Nam', loai: 'Lễ quốc gia' },
            { ngay: '2026-05-01', ten: 'Quốc Tế Lao Động', loai: 'Lễ quốc gia' },
            { ngay: '2026-09-02', ten: 'Quốc Khánh 2/9', loai: 'Lễ quốc gia' }
        ];

        let insertCount = 0;
        let skipCount = 0;

        for (const ngayLe of ngayLeList) {
            try {
                await sequelize.query(`
                    INSERT INTO ngay_nghi (ngay_nghi, ten_ngay_le, loai)
                    VALUES (?, ?, ?)
                    ON DUPLICATE KEY UPDATE ten_ngay_le = ten_ngay_le;
                `, {
                    replacements: [ngayLe.ngay, ngayLe.ten, ngayLe.loai]
                });
                insertCount++;
                console.log(`   ✅ ${ngayLe.ngay} - ${ngayLe.ten}`);
            } catch (error) {
                if (error.message.includes('Duplicate entry')) {
                    skipCount++;
                    console.log(`   ⏭️  ${ngayLe.ngay} - ${ngayLe.ten} (đã tồn tại)`);
                } else {
                    console.error(`   ❌ Lỗi thêm ${ngayLe.ten}:`, error.message);
                }
            }
        }

        console.log('\n📊 KẾT QUẢ SEED DATA:');
        console.log(`   ✅ Đã thêm: ${insertCount} ngày lễ`);
        console.log(`   ⏭️  Đã bỏ qua (trùng): ${skipCount} ngày`);
        console.log(`   📅 Thời gian: 2025-2026`);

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
    createNgayNghiTable()
        .then(() => process.exit(0))
        .catch((err) => {
            console.error(err);
            process.exit(1);
        });
}

module.exports = createNgayNghiTable;
