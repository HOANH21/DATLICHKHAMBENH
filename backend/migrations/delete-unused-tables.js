/**
 * Migration Script: Xóa các bảng không sử dụng
 * Ngày: 2025-11-18
 * Đã phân tích kỹ - các bảng này không được dùng trong code
 * 
 * Chạy: node backend/migrations/delete-unused-tables.js
 */

require('dotenv').config();
const { sequelize } = require('../src/models');

async function deleteUnusedTables() {
    try {
        console.log('🔄 Bắt đầu xóa các bảng không sử dụng...\n');

        // Tắt foreign key checks
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 0');

        const tablesToDelete = [
            { name: 'hoadonitem', reason: 'Không dùng - bảng thanhtoan đã đủ thông tin' },
            { name: 'thuoc', reason: 'Không dùng - chỉ lưu text trong donthuocitem' },
            { name: 'lich_kham_tu_dong', reason: 'Tính năng tự động đặt lịch chưa triển khai' },
            { name: 'thong_bao_kham_dinh_ky', reason: 'Dùng bảng thongbao chung' },
            { name: 'dich_vu_goi_kham', reason: 'Quản lý dịch vụ gói khám chưa triển khai' },
            { name: 'cai_dat_nhac_nho', reason: 'Reminder settings chưa triển khai' },
            { name: 'lich_su_thay_doi_chuong_trinh', reason: 'History tracking chưa triển khai' },
            { name: 'lichsu', reason: 'General audit log chưa triển khai' },
            { name: 'vipham', reason: 'Quản lý vi phạm chưa triển khai' },
            { name: 'phanhoi', reason: 'Thực tế dùng bảng thongbao với loai="Phản hồi"' }
        ];

        let deletedCount = 0;
        let notFoundCount = 0;

        for (const table of tablesToDelete) {
            try {
                // Kiểm tra bảng có tồn tại không
                const [results] = await sequelize.query(`
                    SELECT COUNT(*) as count 
                    FROM information_schema.tables 
                    WHERE table_schema = '${process.env.DB_NAME}' 
                    AND table_name = '${table.name}'
                `);

                if (results[0].count > 0) {
                    await sequelize.query(`DROP TABLE IF EXISTS \`${table.name}\``);
                    console.log(`✅ Đã xóa: ${table.name}`);
                    console.log(`   Lý do: ${table.reason}\n`);
                    deletedCount++;
                } else {
                    console.log(`⏭️  Bỏ qua: ${table.name} (không tồn tại)\n`);
                    notFoundCount++;
                }
            } catch (error) {
                console.error(`❌ Lỗi khi xóa ${table.name}:`, error.message);
            }
        }

        // Bật lại foreign key checks
        await sequelize.query('SET FOREIGN_KEY_CHECKS = 1');

        console.log('\n========================================');
        console.log('KẾT QUẢ:');
        console.log(`✅ Đã xóa: ${deletedCount} bảng`);
        console.log(`⏭️  Không tồn tại: ${notFoundCount} bảng`);
        console.log('========================================\n');
        console.log('✨ Hoàn tất! Database đã được dọn dẹp.');

        process.exit(0);
    } catch (error) {
        console.error('❌ Lỗi:', error);
        process.exit(1);
    }
}

// Chạy migration
deleteUnusedTables();
