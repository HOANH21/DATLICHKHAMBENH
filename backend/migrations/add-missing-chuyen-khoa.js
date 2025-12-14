require('dotenv').config();
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function addMissingChuyenKhoa() {
    let connection;

    try {
        console.log('\n🏥 THÊM CÁC CHUYÊN KHOA CÒN THIẾU\n');
        console.log('='.repeat(50));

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
        const sqlFile = path.join(__dirname, 'add-missing-chuyen-khoa.sql');
        const sqlContent = fs.readFileSync(sqlFile, 'utf8');

        // Thực thi SQL
        console.log('📝 Đang thêm chuyên khoa mới...\n');
        const [results] = await connection.query(sqlContent);

        // Hiển thị kết quả
        console.log('✅ Hoàn thành!\n');
        console.log('📋 Danh sách chuyên khoa hiện tại:\n');

        const [chuyenKhoas] = await connection.query(
            'SELECT id, ten_chuyen_khoa, mo_ta FROM chuyenkhoa ORDER BY id'
        );

        chuyenKhoas.forEach(ck => {
            console.log(`[ID: ${ck.id}] ${ck.ten_chuyen_khoa}`);
            console.log(`    → ${ck.mo_ta}\n`);
        });

        console.log('='.repeat(50));
        console.log(`✅ Tổng số chuyên khoa: ${chuyenKhoas.length}`);

        await connection.end();
        process.exit(0);

    } catch (error) {
        console.error('\n❌ Lỗi:', error.message);
        if (connection) await connection.end();
        process.exit(1);
    }
}

addMissingChuyenKhoa();
