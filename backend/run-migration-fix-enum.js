const { Sequelize } = require('sequelize');
const fs = require('fs');
const path = require('path');

const sequelize = new Sequelize('datlichkhambenh_bd', 'root', '', {
    host: 'localhost',
    port: 3307,
    dialect: 'mysql',
    logging: console.log
});

async function runMigration() {
    try {
        await sequelize.authenticate();
        console.log('✅ Kết nối database thành công\n');

        const sqlFile = path.join(__dirname, 'migrations', 'fix-phuong-thuc-thanh-toan-enum.sql');
        const sqlContent = fs.readFileSync(sqlFile, 'utf8');

        // Loại bỏ comments và split theo semicolon
        const cleanedSQL = sqlContent
            .split('\n')
            .filter(line => !line.trim().startsWith('--'))
            .join('\n');

        const statements = cleanedSQL
            .split(';')
            .map(s => s.trim())
            .filter(s => s.length > 0);

        console.log(`📋 Thực thi ${statements.length} câu lệnh SQL...\n`);

        for (const statement of statements) {
            console.log('Executing:', statement.substring(0, 100) + '...');
            await sequelize.query(statement);
            console.log('✅ Success\n');
        }

        console.log('✅ Migration hoàn tất!');

        // Kiểm tra kết quả
        console.log('\n📊 Kiểm tra lại dữ liệu:');
        const result = await sequelize.query(`
            SELECT id, ma_thanh_toan, phuong_thuc_thanh_toan, trang_thai 
            FROM thanhtoan 
            ORDER BY id DESC LIMIT 5
        `, { type: Sequelize.QueryTypes.SELECT });

        console.table(result);

    } catch (error) {
        console.error('❌ Lỗi:', error.message);
        process.exit(1);
    } finally {
        await sequelize.close();
    }
}

runMigration();
