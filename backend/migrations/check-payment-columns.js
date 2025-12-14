// Script kiểm tra và chạy migration thanh toán online
require('dotenv').config(); // ✅ Load environment variables
const sequelize = require('../src/config/db');

async function checkAndRunMigration() {
    try {
        console.log('🔍 Kiểm tra các cột thanh toán...');

        // Kiểm tra xem bảng thanhtoan đã có cột kham_dinh_ky_id chưa
        const [results] = await sequelize.query(`
            SELECT COLUMN_NAME 
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_SCHEMA = 'duan_kham_benh' 
            AND TABLE_NAME = 'thanhtoan'
            AND COLUMN_NAME IN ('kham_dinh_ky_id', 'kham_xin_viec_id', 'loai_dich_vu', 'payment_gateway')
        `);

        console.log('✅ Các cột đã có:', results.map(r => r.COLUMN_NAME));

        if (results.length === 0 || results.length < 4) {
            console.log('⚠️ Chưa đủ cột thanh toán, đang chạy migration...');

            // Đọc và chạy SQL migration
            const fs = require('fs');
            const path = require('path');
            const sqlFile = path.join(__dirname, 'add-online-payment-fields.sql');
            const sql = fs.readFileSync(sqlFile, 'utf8');

            // Tách các câu lệnh SQL
            const statements = sql
                .split(';')
                .map(s => s.trim())
                .filter(s => s.length > 0 && !s.startsWith('--'));

            for (const statement of statements) {
                try {
                    await sequelize.query(statement);
                    console.log('✅ Thực thi thành công:', statement.substring(0, 50) + '...');
                } catch (error) {
                    if (error.message.includes('Duplicate column') || error.message.includes('already exists')) {
                        console.log('⚠️ Cột đã tồn tại, bỏ qua...');
                    } else {
                        console.error('❌ Lỗi:', error.message);
                    }
                }
            }

            console.log('✅ Migration hoàn tất!');
        } else {
            console.log('✅ Tất cả cột thanh toán đã tồn tại!');
        }

        // Kiểm tra lại
        const [finalResults] = await sequelize.query(`
            SELECT COLUMN_NAME, DATA_TYPE 
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_SCHEMA = 'duan_kham_benh' 
            AND TABLE_NAME = 'thanhtoan'
            ORDER BY ORDINAL_POSITION
        `);

        console.log('\n📋 Cấu trúc bảng thanhtoan:');
        finalResults.forEach(col => {
            console.log(`   - ${col.COLUMN_NAME}: ${col.DATA_TYPE}`);
        });

        process.exit(0);
    } catch (error) {
        console.error('❌ Lỗi migration:', error);
        process.exit(1);
    }
}

checkAndRunMigration();
