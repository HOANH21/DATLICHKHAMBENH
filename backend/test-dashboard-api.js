require('dotenv').config();
const { DatLich, BenhNhan, BacSi, ChuyenKhoa, NguoiDung } = require('./src/models');

(async () => {
    try {
        const homNay = new Date().toISOString().split('T')[0];

        const lich = await DatLich.findOne({
            where: { ma_dat_lich: 'DL-82DE8EEF' },
            include: [
                {
                    model: BenhNhan,
                    as: 'benhNhan',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten', 'so_dien_thoai']
                    }]
                },
                {
                    model: BacSi,
                    as: 'bacSi',
                    include: [{
                        model: NguoiDung,
                        as: 'nguoiDung',
                        attributes: ['ho_ten']
                    }]
                },
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['ten_chuyen_khoa']
                }
            ]
        });

        console.log('\n📋 KẾT QUẢ API DASHBOARD:');
        console.log('\n👤 BỆNH NHÂN:');
        console.log('  - ID:', lich.benhNhan?.id);
        console.log('  - Họ tên:', lich.benhNhan?.nguoiDung?.ho_ten || '❌ KHÔNG CÓ');
        console.log('  - SĐT:', lich.benhNhan?.nguoiDung?.so_dien_thoai || '❌ KHÔNG CÓ');

        console.log('\n👨‍⚕️ BÁC SĨ:');
        console.log('  - ID:', lich.bacSi?.id);
        console.log('  - nguoi_dung_id:', lich.bacSi?.nguoi_dung_id);
        console.log('  - Họ tên:', lich.bacSi?.nguoiDung?.ho_ten || '❌ KHÔNG CÓ');

        console.log('\n🔍 DEBUG bacSi object:');
        console.log(JSON.stringify(lich.bacSi, null, 2));

        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        console.error(err.stack);
        process.exit(1);
    }
})();
