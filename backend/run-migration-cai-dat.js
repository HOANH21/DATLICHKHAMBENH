require('dotenv').config();
const fs = require('fs');
const path = require('path');
const db = require('./src/config/db');

async function runMigration() {
    try {
        console.log('🔄 Đang chạy migration cập nhật bảng cai_dat_he_thong...');

        const sqlFile = path.join(__dirname, 'migrations', 'update-cai-dat-he-thong-add-columns.sql');
        const sql = fs.readFileSync(sqlFile, 'utf8');

        // Tách các câu lệnh SQL (không thể chạy nhiều câu lệnh cùng lúc)
        const statements = sql
            .split(';')
            .map(s => s.trim())
            .filter(s => s && !s.startsWith('--'));

        for (const statement of statements) {
            if (statement) {
                try {
                    await db.query(statement);
                } catch (error) {
                    // Bỏ qua lỗi nếu cột đã tồn tại
                    if (!error.message.includes('Duplicate column')) {
                        console.error('⚠️ Lỗi khi chạy statement:', error.message);
                    }
                }
            }
        }

        console.log('✅ Migration hoàn thành!');

    } catch (error) {
        console.error('❌ Lỗi:', error);
    } finally {
        process.exit(0);
    }
}

runMigration();
