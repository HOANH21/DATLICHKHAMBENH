const fs = require('fs');
const path = require('path');
require('dotenv').config(); // Load biến môi trường
const sequelize = require('../src/config/db');

async function runMigration() {
    try {
        console.log('🚀 Bắt đầu migration: Thêm các trường đặt lịch cho người thân...\n');

        // Đọc file SQL
        const sqlPath = path.join(__dirname, 'add-dat-cho-ai-fields.sql');
        const sqlContent = fs.readFileSync(sqlPath, 'utf8');

        // Tách các câu lệnh SQL (loại bỏ comments và câu SELECT cuối)
        const statements = sqlContent
            .split(';')
            .map(s => s.trim())
            .filter(s => s.length > 0 && !s.startsWith('--') && !s.startsWith('/*') && !s.toUpperCase().startsWith('SELECT'));

        console.log(`📝 Tìm thấy ${statements.length} câu lệnh SQL cần thực thi\n`);

        // Thực thi từng câu lệnh
        for (let i = 0; i < statements.length; i++) {
            const statement = statements[i];

            // Bỏ qua câu USE DATABASE
            if (statement.toUpperCase().startsWith('USE ')) {
                console.log(`⏭️  Bỏ qua câu lệnh: ${statement.substring(0, 50)}...`);
                continue;
            }

            console.log(`▶️  Đang thực thi câu lệnh ${i + 1}/${statements.length}...`);

            try {
                await sequelize.query(statement);
                console.log(`✅ Thành công!\n`);
            } catch (err) {
                // Nếu lỗi là "Duplicate column" thì bỏ qua
                if (err.original && err.original.code === 'ER_DUP_FIELDNAME') {
                    console.log(`⚠️  Cột đã tồn tại, bỏ qua...\n`);
                } else {
                    console.error(`❌ Lỗi:`, err.message);
                    throw err;
                }
            }
        }

        // Kiểm tra kết quả
        console.log('\n📊 Kiểm tra cấu trúc bảng datlich...');
        const [columns] = await sequelize.query(`
            SELECT 
                COLUMN_NAME, 
                DATA_TYPE, 
                COLUMN_COMMENT 
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_SCHEMA = 'datlichkhambenh_bd' 
                AND TABLE_NAME = 'datlich'
                AND (
                    COLUMN_NAME LIKE '%dat_cho_ai%' 
                    OR COLUMN_NAME LIKE '%benh_nhan%' 
                    OR COLUMN_NAME LIKE '%nguoi_than%'
                )
            ORDER BY ORDINAL_POSITION
        `);

        console.log('\n✨ Các cột mới đã được thêm:');
        console.table(columns.map(c => ({
            'Tên cột': c.COLUMN_NAME,
            'Kiểu dữ liệu': c.DATA_TYPE,
            'Ghi chú': c.COLUMN_COMMENT || '-'
        })));

        console.log('\n🎉 Migration hoàn tất thành công!');
        process.exit(0);

    } catch (error) {
        console.error('\n❌ Lỗi khi chạy migration:', error);
        process.exit(1);
    }
}

runMigration();
