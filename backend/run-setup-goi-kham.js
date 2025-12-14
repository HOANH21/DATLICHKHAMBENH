const mysql = require('mysql2/promise');
const fs = require('fs');

(async () => {
    try {
        const conn = await mysql.createConnection({
            host: 'localhost',
            port: 3307,
            user: 'root',
            password: '',
            database: 'datlichkhambenh_bd',
            multipleStatements: true
        });

        console.log('✓ Kết nối database thành công!');

        const sql = fs.readFileSync('./migrations/setup-online-payment-data.sql', 'utf8');

        // Tách các câu lệnh SQL
        const statements = sql
            .split(';')
            .map(s => s.trim())
            .filter(s => s && !s.startsWith('--') && s.toLowerCase() !== 'use datlichkhambenh_bd');

        console.log(`\n📝 Tìm thấy ${statements.length} câu lệnh SQL\n`);

        for (let i = 0; i < statements.length; i++) {
            const stmt = statements[i];
            if (stmt) {
                try {
                    await conn.query(stmt);
                    const preview = stmt.substring(0, 60).replace(/\s+/g, ' ');
                    console.log(`✓ [${i + 1}/${statements.length}] ${preview}...`);
                } catch (e) {
                    if (e.code === 'ER_TABLE_EXISTS_CREATE') {
                        console.log(`⚠ [${i + 1}/${statements.length}] Bảng đã tồn tại (bỏ qua)`);
                    } else if (e.code === 'ER_DUP_ENTRY') {
                        console.log(`⚠ [${i + 1}/${statements.length}] Dữ liệu đã tồn tại (bỏ qua)`);
                    } else {
                        console.log(`✗ [${i + 1}/${statements.length}] Lỗi: ${e.message}`);
                    }
                }
            }
        }

        // Kiểm tra dữ liệu đã insert
        const [rows] = await conn.query('SELECT COUNT(*) as total FROM goi_kham_xin_viec');
        console.log(`\n✅ Hoàn tất! Database có ${rows[0].total} gói khám xin việc`);

        // Hiển thị danh sách
        const [packages] = await conn.query(`
      SELECT id, ten_goi, gia_goi, loai_hinh, trang_thai 
      FROM goi_kham_xin_viec 
      ORDER BY thu_tu_hien_thi
    `);

        console.log('\n📋 Danh sách gói khám:');
        packages.forEach(p => {
            console.log(`   ${p.id}. ${p.ten_goi} - ${Number(p.gia_goi).toLocaleString('vi-VN')}đ [${p.loai_hinh}] - ${p.trang_thai}`);
        });

        await conn.end();
    } catch (error) {
        console.error('❌ Lỗi:', error.message);
        process.exit(1);
    }
})();
