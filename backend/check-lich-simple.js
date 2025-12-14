require('dotenv').config();
const mysql = require('mysql2/promise');

async function checkLich() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 3307,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'datlichkhambenh_bd'
    });

    console.log('🔍 Kiểm tra lịch hẹn DL-82DE8EEF...\n');

    const [rows] = await connection.execute(`
    SELECT 
      lh.*,
      bn.ho_ten as ten_benh_nhan,
      bn.so_dien_thoai as sdt_benh_nhan,
      bs.ho_ten as ten_bac_si,
      bs.so_dien_thoai as sdt_bac_si,
      pk.ten_phong_kham,
      dv.ten_dich_vu
    FROM lichhen lh
    LEFT JOIN nguoidung bn ON lh.benh_nhan_id = bn.id
    LEFT JOIN nguoidung bs ON lh.bac_si_id = bs.id
    LEFT JOIN phongkham pk ON lh.phong_kham_id = pk.id
    LEFT JOIN dichvu dv ON lh.dich_vu_id = dv.id
    WHERE lh.ma_dat_lich = 'DL-82DE8EEF'
  `);

    if (rows.length === 0) {
        console.log('❌ Không tìm thấy lịch hẹn!');
    } else {
        console.log('✅ Tìm thấy lịch hẹn:');
        console.log(JSON.stringify(rows[0], null, 2));
    }

    await connection.end();
}

checkLich().catch(console.error);
