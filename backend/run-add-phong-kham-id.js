const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function runMigration() {
    try {
        // Kết nối database
        const connection = await mysql.createConnection({
            host: 'localhost',
            port: 3307,
            user: 'root',
            password: '',
            database: 'datlichkhambenh_bd',
            multipleStatements: true
        });

        console.log('✅ Kết nối database thành công');

        // Đọc file migration
        const sqlFile = path.join(__dirname, 'migrations', 'add-phong-kham-id-to-lichlamviec.sql');
        const sql = fs.readFileSync(sqlFile, 'utf8');

        console.log('📄 Đang chạy migration...');
        console.log(sql);

        // Chạy migration
        await connection.query(sql);

        console.log('✅ Migration thành công!');

        // Kiểm tra cột mới
        const [columns] = await connection.query("SHOW COLUMNS FROM lichlamviec LIKE 'phong_kham_id'");
        console.log('✅ Cột phong_kham_id:', columns);

        await connection.end();
        process.exit(0);
    } catch (error) {
        console.error('❌ Lỗi:', error.message);
        process.exit(1);
    }
}

runMigration();
