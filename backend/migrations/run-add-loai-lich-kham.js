require('dotenv').config();
const fs = require('fs');
const path = require('path');
const db = require('../src/config/db');

async function runMigration() {
    try {
        console.log('🔄 Đang chạy migration: Thêm loai_lich_kham vào bảng datlich...\n');

        // Danh sách các lệnh SQL theo thứ tự
        const migrations = [
            {
                name: 'Thêm cột loai_lich_kham',
                sql: `ALTER TABLE datlich
                      ADD COLUMN loai_lich_kham ENUM('Khám thường','Khám định kỳ','Khám xin việc','Tái khám') 
                      DEFAULT 'Khám thường' 
                      COMMENT 'Loại lịch khám để phân biệt mục đích khám'
                      AFTER trang_thai`
            },
            {
                name: 'Thêm cột kham_dinh_ky_id',
                sql: `ALTER TABLE datlich
                      ADD COLUMN kham_dinh_ky_id INT NULL 
                      COMMENT 'ID chương trình khám định kỳ (nếu là khám định kỳ)'
                      AFTER loai_lich_kham`
            },
            {
                name: 'Thêm cột kham_xin_viec_id',
                sql: `ALTER TABLE datlich
                      ADD COLUMN kham_xin_viec_id INT NULL 
                      COMMENT 'ID hồ sơ khám xin việc (nếu là khám xin việc)'
                      AFTER kham_dinh_ky_id`
            },
            {
                name: 'Cập nhật lịch tái khám',
                sql: `UPDATE datlich SET loai_lich_kham = 'Tái khám' WHERE la_tai_kham = 1`
            },
            {
                name: 'Cập nhật lịch khám định kỳ',
                sql: `UPDATE datlich SET loai_lich_kham = 'Khám định kỳ' 
                      WHERE ly_do_kham LIKE '%định kỳ%' OR ly_do_kham LIKE '%Định kỳ%'`
            },
            {
                name: 'Cập nhật lịch khám xin việc',
                sql: `UPDATE datlich SET loai_lich_kham = 'Khám xin việc' 
                      WHERE ly_do_kham LIKE '%xin việc%' OR ly_do_kham LIKE '%tuyển dụng%' OR ly_do_kham LIKE '%lái xe%'`
            },
            {
                name: 'Tạo index cho loai_lich_kham',
                sql: `CREATE INDEX idx_loai_lich_kham ON datlich(loai_lich_kham)`
            },
            {
                name: 'Tạo index cho kham_dinh_ky_id',
                sql: `CREATE INDEX idx_kham_dinh_ky ON datlich(kham_dinh_ky_id)`
            },
            {
                name: 'Tạo index cho kham_xin_viec_id',
                sql: `CREATE INDEX idx_kham_xin_viec ON datlich(kham_xin_viec_id)`
            }
        ];

        // Thực thi từng migration
        for (let i = 0; i < migrations.length; i++) {
            const migration = migrations[i];
            console.log(`📝 [${i + 1}/${migrations.length}] ${migration.name}...`);

            try {
                await db.query(migration.sql);
                console.log(`   ✅ Thành công!\n`);
            } catch (error) {
                // Bỏ qua lỗi nếu cột/index đã tồn tại
                if (error.code === 'ER_DUP_FIELDNAME' ||
                    error.code === 'ER_DUP_KEYNAME' ||
                    error.code === 'ER_CANT_DROP_FIELD_OR_KEY') {
                    console.log(`   ⚠️  Đã tồn tại, bỏ qua...\n`);
                } else {
                    throw error;
                }
            }
        }

        // Kiểm tra kết quả
        console.log('📊 Kiểm tra kết quả migration:');
        const [result] = await db.query(`
            SELECT 
                loai_lich_kham,
                COUNT(*) as so_luong,
                COUNT(CASE WHEN trang_thai = 'Hoàn thành' THEN 1 END) as da_hoan_thanh
            FROM datlich
            GROUP BY loai_lich_kham
            ORDER BY loai_lich_kham
        `);

        console.table(result);

        console.log('\n✅ Migration hoàn tất!');
        console.log('📝 Đã thêm các cột:');
        console.log('   - loai_lich_kham: Phân loại lịch khám (Khám thường, Khám định kỳ, Khám xin việc, Tái khám)');
        console.log('   - kham_dinh_ky_id: Liên kết với chương trình khám định kỳ');
        console.log('   - kham_xin_viec_id: Liên kết với hồ sơ khám xin việc');

        process.exit(0);
    } catch (error) {
        console.error('❌ Lỗi khi chạy migration:', error.message);
        console.error(error);
        process.exit(1);
    }
}

runMigration();
