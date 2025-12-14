require('dotenv').config();
const sequelize = require('../src/config/db');

async function addLoaiKhamField() {
    try {
        await sequelize.authenticate();
        console.log('✓ Kết nối database thành công\n');

        console.log('=== THÊM TRƯỜNG LOAI_KHAM VÀO BẢNG CHUYENKHOA ===\n');

        // Bước 1: Thêm cột loai_kham
        console.log('📝 Bước 1: Thêm cột loai_kham...');
        await sequelize.query(`
            ALTER TABLE chuyenkhoa 
            ADD COLUMN loai_kham ENUM('kham_benh', 'kham_suc_khoe', 'tat_ca') 
            DEFAULT 'kham_benh' 
            AFTER trang_thai
        `);
        console.log('✓ Đã thêm cột loai_kham\n');

        // Bước 2: Cập nhật các chuyên khoa khám định kỳ/sức khỏe
        console.log('📝 Bước 2: Cập nhật loại khám cho các chuyên khoa...');
        await sequelize.query(`
            UPDATE chuyenkhoa 
            SET loai_kham = 'kham_suc_khoe' 
            WHERE id IN (14, 15, 16)
        `);
        console.log('✓ Đã cập nhật:');
        console.log('  - ID 14: Khám Sức Khỏe Tổng Quát → kham_suc_khoe');
        console.log('  - ID 15: Giao Thông Vận Tải → kham_suc_khoe');
        console.log('  - ID 16: Y Tế Công Cộng → kham_suc_khoe\n');

        // Bước 3: Kiểm tra kết quả
        console.log('📝 Bước 3: Kiểm tra kết quả...\n');
        const [results] = await sequelize.query(`
            SELECT id, ten_chuyen_khoa, loai_kham 
            FROM chuyenkhoa 
            ORDER BY id
        `);

        console.log('=== KẾT QUẢ ===\n');

        let khamBenh = 0;
        let khamSucKhoe = 0;

        results.forEach(ck => {
            const icon = ck.loai_kham === 'kham_benh' ? '🏥' : '🔬';
            const label = ck.loai_kham === 'kham_benh' ? 'Khám bệnh' : 'Khám sức khỏe';
            console.log(`${icon} ID ${ck.id}: ${ck.ten_chuyen_khoa.padEnd(35)} → ${label}`);

            if (ck.loai_kham === 'kham_benh') khamBenh++;
            else if (ck.loai_kham === 'kham_suc_khoe') khamSucKhoe++;
        });

        console.log('\n=== THỐNG KÊ ===');
        console.log(`🏥 Khám bệnh thông thường: ${khamBenh} chuyên khoa`);
        console.log(`🔬 Khám định kỳ/sức khỏe: ${khamSucKhoe} chuyên khoa`);
        console.log('\n✅ Migration hoàn thành!');

        process.exit(0);
    } catch (error) {
        if (error.original && error.original.code === 'ER_DUP_FIELDNAME') {
            console.log('⚠️  Cột loai_kham đã tồn tại. Đang kiểm tra dữ liệu...\n');

            const [results] = await sequelize.query(`
                SELECT id, ten_chuyen_khoa, loai_kham 
                FROM chuyenkhoa 
                ORDER BY id
            `);

            results.forEach(ck => {
                const icon = ck.loai_kham === 'kham_benh' ? '🏥' : '🔬';
                const label = ck.loai_kham === 'kham_benh' ? 'Khám bệnh' : 'Khám sức khỏe';
                console.log(`${icon} ID ${ck.id}: ${ck.ten_chuyen_khoa.padEnd(35)} → ${label}`);
            });

            process.exit(0);
        }

        console.error('❌ Lỗi:', error.message);
        process.exit(1);
    }
}

addLoaiKhamField();
