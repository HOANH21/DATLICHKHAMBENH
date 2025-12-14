/**
 * Migration Script: Tạo bảng dexuattaikham và cập nhật bảng datlich
 * Chức năng: Tái khám (Follow-up Appointment)
 * 
 * Chạy: node backend/migrations/create-taikham-tables.js
 */

require('dotenv').config();
const { sequelize } = require('../src/models');

async function createTaiKhamTables() {
    try {
        console.log('🔄 Bắt đầu tạo bảng tái khám...');

        // 1. Tạo bảng dexuattaikham
        await sequelize.query(`
            CREATE TABLE IF NOT EXISTS dexuattaikham (
                id INT AUTO_INCREMENT PRIMARY KEY,
                ho_so_benh_an_id INT NOT NULL,
                dat_lich_goc_id INT NOT NULL,
                benh_nhan_id INT NOT NULL,
                bac_si_id INT NOT NULL,
                chuyen_khoa_id INT NOT NULL,
                ngay_de_xuat DATE NOT NULL COMMENT 'Ngày đề xuất tái khám (recommended date)',
                khoang_thoi_gian VARCHAR(50) COMMENT 'VD: "7 ngày", "2 tuần", "1 tháng"',
                ly_do_tai_kham TEXT NOT NULL COMMENT 'Lý do bác sĩ đề xuất tái khám',
                chan_doan_lien_quan TEXT COMMENT 'Chẩn đoán liên quan từ lần khám trước',
                luu_y TEXT COMMENT 'Lưu ý của bác sĩ cho lần tái khám',
                muc_do_khan ENUM('Thấp', 'Trung bình', 'Cao', 'Khẩn cấp') DEFAULT 'Trung bình' COMMENT 'Mức độ khẩn cấp',
                trang_thai ENUM('Đang chờ', 'Đã đặt lịch', 'Đã hoàn thành', 'Đã hủy') DEFAULT 'Đang chờ',
                dat_lich_tai_kham_id INT NULL COMMENT 'ID của lịch tái khám (khi bệnh nhân đã đặt)',
                ngay_tao DATETIME DEFAULT CURRENT_TIMESTAMP,
                ngay_cap_nhat DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                ghi_chu TEXT,
                
                INDEX idx_benh_nhan (benh_nhan_id),
                INDEX idx_bac_si (bac_si_id),
                INDEX idx_trang_thai (trang_thai),
                INDEX idx_ngay_de_xuat (ngay_de_xuat),
                
                FOREIGN KEY (ho_so_benh_an_id) REFERENCES hosobenhan(id) ON DELETE CASCADE,
                FOREIGN KEY (dat_lich_goc_id) REFERENCES datlich(id) ON DELETE CASCADE,
                FOREIGN KEY (benh_nhan_id) REFERENCES benhnhan(id) ON DELETE CASCADE,
                FOREIGN KEY (bac_si_id) REFERENCES bacsi(id) ON DELETE CASCADE,
                FOREIGN KEY (chuyen_khoa_id) REFERENCES chuyenkhoa(id) ON DELETE CASCADE,
                FOREIGN KEY (dat_lich_tai_kham_id) REFERENCES datlich(id) ON DELETE SET NULL
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
            COMMENT='Bảng đề xuất tái khám từ bác sĩ';
        `);
        console.log('✅ Tạo bảng dexuattaikham thành công');

        // 2. Thêm cột vào bảng datlich
        await sequelize.query(`
            ALTER TABLE datlich
            ADD COLUMN IF NOT EXISTS la_tai_kham BOOLEAN DEFAULT FALSE COMMENT 'True nếu đây là lịch tái khám',
            ADD COLUMN IF NOT EXISTS de_xuat_tai_kham_id INT NULL COMMENT 'ID đề xuất tái khám (nếu là lịch tái khám)',
            ADD COLUMN IF NOT EXISTS dat_lich_goc_id INT NULL COMMENT 'ID lịch khám gốc (lần khám trước đó)';
        `);
        console.log('✅ Thêm cột tái khám vào bảng datlich thành công');

        // 3. Thêm foreign keys cho bảng datlich
        await sequelize.query(`
            ALTER TABLE datlich
            ADD CONSTRAINT fk_datlich_dexuat FOREIGN KEY (de_xuat_tai_kham_id) 
                REFERENCES dexuattaikham(id) ON DELETE SET NULL,
            ADD CONSTRAINT fk_datlich_goc FOREIGN KEY (dat_lich_goc_id) 
                REFERENCES datlich(id) ON DELETE SET NULL;
        `).catch(() => {
            console.log('ℹ️  Foreign keys đã tồn tại hoặc không thể tạo');
        });

        // 4. Tạo indexes
        await sequelize.query(`
            CREATE INDEX IF NOT EXISTS idx_datlich_taikham ON datlich(la_tai_kham);
        `);
        console.log('✅ Tạo indexes thành công');

        console.log('\n✨ Hoàn thành! Cấu trúc bảng tái khám đã được tạo.');
        console.log('\n📋 Thống kê:');

        // Kiểm tra bảng đã tạo
        const [tables] = await sequelize.query(`
            SELECT TABLE_NAME, TABLE_COMMENT 
            FROM information_schema.TABLES 
            WHERE TABLE_SCHEMA = DATABASE() 
            AND TABLE_NAME = 'dexuattaikham';
        `);

        const [columns] = await sequelize.query(`
            SELECT COLUMN_NAME, DATA_TYPE, COLUMN_COMMENT 
            FROM information_schema.COLUMNS 
            WHERE TABLE_SCHEMA = DATABASE() 
            AND TABLE_NAME = 'datlich' 
            AND COLUMN_NAME IN ('la_tai_kham', 'de_xuat_tai_kham_id', 'dat_lich_goc_id');
        `);

        console.log(`  - Bảng dexuattaikham: ${tables.length > 0 ? '✓' : '✗'}`);
        console.log(`  - Cột mới trong datlich: ${columns.length}/3`);

        process.exit(0);

    } catch (error) {
        console.error('❌ Lỗi khi tạo bảng tái khám:', error);
        process.exit(1);
    }
}

// Chạy migration
createTaiKhamTables();
