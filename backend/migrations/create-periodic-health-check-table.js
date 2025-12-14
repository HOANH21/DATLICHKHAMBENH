const mysql = require('mysql2/promise');
require('dotenv').config();

const runMigration = async () => {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3307,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'datlichkhambenh_bd',
        multipleStatements: true
    });

    try {
        console.log('🚀 Bắt đầu migration: Tạo bảng khám định kỳ...');

        const fs = require('fs');
        const path = require('path');
        const sqlFile = path.join(__dirname, 'create-periodic-health-check-table.sql');
        const sql = fs.readFileSync(sqlFile, 'utf8');

        await connection.query(sql);

        console.log('✅ Migration thành công!');
        console.log('📋 Đã tạo các bảng:');
        console.log('   - kham_dinh_ky');
        console.log('   - goi_kham_dinh_ky');
        console.log('   - lich_su_kham_dinh_ky');

    } catch (error) {
        console.error('❌ Migration thất bại:', error.message);
        throw error;
    } finally {
        await connection.end();
    }
};

// Chạy migration nếu file được gọi trực tiếp
if (require.main === module) {
    runMigration()
        .then(() => {
            console.log('🎉 Hoàn thành migration!');
            process.exit(0);
        })
        .catch(error => {
            console.error('💥 Lỗi:', error);
            process.exit(1);
        });
}

module.exports = runMigration;
