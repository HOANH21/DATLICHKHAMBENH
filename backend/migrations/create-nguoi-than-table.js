require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function runMigration() {
    let connection;

    try {
        console.log('🔄 Bắt đầu migration: Tạo bảng nguoi_than...\n');

        // Kết nối database
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            port: process.env.DB_PORT || 3307,
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'datlichkhambenh_bd',
            multipleStatements: true
        });

        console.log('✅ Kết nối database thành công\n');

        // Đọc file SQL
        const sqlFile = path.join(__dirname, 'create-nguoi-than-table.sql');
        const sql = fs.readFileSync(sqlFile, 'utf8');

        // Thực thi SQL
        console.log('📝 Đang tạo bảng nguoi_than...');
        await connection.query(sql);
        console.log('✅ Đã tạo bảng nguoi_than thành công!\n');

        // Kiểm tra cấu trúc bảng
        const [columns] = await connection.query(`
            SELECT 
                COLUMN_NAME as 'col_name',
                COLUMN_TYPE as 'col_type',
                IS_NULLABLE as 'nullable',
                COLUMN_COMMENT as 'comment'
            FROM INFORMATION_SCHEMA.COLUMNS
            WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'nguoi_than'
            ORDER BY ORDINAL_POSITION
        `, [process.env.DB_NAME || 'datlichkhambenh_bd']);

        console.log('📊 Cấu trúc bảng nguoi_than:');
        console.table(columns);

        console.log('\n✅ MIGRATION HOÀN TẤT!\n');
        console.log('📋 Bảng "nguoi_than" đã được tạo với các tính năng:');
        console.log('   - Lưu thông tin người thân (tên, ngày sinh, giới tính, SĐT, địa chỉ, CCCD)');
        console.log('   - Quan hệ với người dùng (Cha/mẹ, Con, Vợ/chồng, v.v.)');
        console.log('   - Ghi chú (tiền sử bệnh, dị ứng)');
        console.log('   - Trạng thái (Hoạt động/Đã xóa)');
        console.log('   - Foreign key với bảng nguoidung\n');

    } catch (error) {
        console.error('\n❌ LỖI KHI CHẠY MIGRATION:', error.message);
        process.exit(1);
    } finally {
        if (connection) {
            await connection.end();
            console.log('🔌 Đã đóng kết nối database\n');
        }
    }
}

runMigration();
