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
        console.log('🚀 Bắt đầu migration: Thêm các bảng động cho Khám Định Kỳ...\n');

        const fs = require('fs');
        const path = require('path');
        const sqlFile = path.join(__dirname, 'add-dynamic-periodic-health-tables.sql');
        const sql = fs.readFileSync(sqlFile, 'utf8');

        await connection.query(sql);

        console.log('✅ Migration thành công!\n');
        console.log('📋 Đã tạo/cập nhật các bảng:');
        console.log('   1. ✅ dich_vu_goi_kham - Chi tiết dịch vụ trong gói khám');
        console.log('   2. ✅ lich_kham_tu_dong - Lịch khám tự động theo chu kỳ');
        console.log('   3. ✅ thong_bao_kham_dinh_ky - Quản lý thông báo');
        console.log('   4. ✅ chi_so_suc_khoe - Theo dõi chỉ số sức khỏe');
        console.log('   5. ✅ cai_dat_nhac_nho - Cài đặt nhắc nhở');
        console.log('   6. ✅ lich_su_thay_doi_chuong_trinh - Lịch sử thay đổi');
        console.log('   7. ✅ Cập nhật bảng kham_dinh_ky');
        console.log('   8. ✅ Cập nhật bảng lich_su_kham_dinh_ky\n');

        // Kiểm tra các bảng đã tạo
        const [tables] = await connection.query(`
            SELECT TABLE_NAME, TABLE_COMMENT 
            FROM information_schema.TABLES 
            WHERE TABLE_SCHEMA = '${process.env.DB_NAME}' 
            AND TABLE_NAME IN (
                'dich_vu_goi_kham',
                'lich_kham_tu_dong',
                'thong_bao_kham_dinh_ky',
                'chi_so_suc_khoe',
                'cai_dat_nhac_nho',
                'lich_su_thay_doi_chuong_trinh'
            )
            ORDER BY TABLE_NAME
        `);

        console.log('📊 CHI TIẾT CÁC BẢNG:');
        console.table(tables.map(t => ({
            'Tên bảng': t.TABLE_NAME,
            'Mô tả': t.TABLE_COMMENT
        })));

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
            console.log('\n🎉 Hoàn thành migration!');
            console.log('💡 Các bảng mới cho phép:');
            console.log('   - Quản lý dịch vụ trong gói khám linh hoạt');
            console.log('   - Tự động tạo lịch nhắc khám');
            console.log('   - Gửi thông báo/email tự động');
            console.log('   - Theo dõi chỉ số sức khỏe qua thời gian');
            console.log('   - Vẽ biểu đồ sức khỏe');
            console.log('   - Lịch sử thay đổi đầy đủ\n');
            process.exit(0);
        })
        .catch(error => {
            console.error('💥 Lỗi:', error);
            process.exit(1);
        });
}

module.exports = runMigration;
