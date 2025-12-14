const { sequelize, LichHen, NguoiDung, PhongKham, DichVu, BacSi, ChuyenKhoa } = require('./src/models');

async function checkLich() {
    try {
        await sequelize.authenticate();
        console.log('✅ Kết nối database thành công\n');

        const lich = await LichHen.findOne({
            where: { ma_dat_lich: 'DL-82DE8EEF' },
            include: [
                {
                    model: NguoiDung,
                    as: 'BenhNhan',
                    attributes: ['id', 'ho_ten', 'so_dien_thoai', 'email', 'ngay_sinh']
                },
                {
                    model: NguoiDung,
                    as: 'BacSi',
                    attributes: ['id', 'ho_ten', 'so_dien_thoai', 'email'],
                    include: [
                        {
                            model: BacSi,
                            as: 'bacSi',
                            attributes: ['id', 'ma_bac_si', 'hoc_vi', 'chuyen_khoa_id', 'kinh_nghiem', 'trang_thai'],
                            include: [
                                {
                                    model: ChuyenKhoa,
                                    as: 'chuyenKhoa',
                                    attributes: ['id', 'ten_chuyen_khoa']
                                }
                            ]
                        }
                    ]
                },
                {
                    model: PhongKham,
                    attributes: ['id', 'ten_phong_kham', 'vi_tri']
                },
                {
                    model: DichVu,
                    attributes: ['id', 'ten_dich_vu', 'gia_dich_vu', 'mo_ta']
                }
            ]
        });

        if (lich) {
            console.log('📋 ===== THÔNG TIN LỊCH HẸN DL-82DE8EEF =====');
            console.log('Mã đặt lịch:', lich.ma_dat_lich);
            console.log('Ngày khám:', lich.ngay_kham);
            console.log('Giờ khám:', lich.gio_kham);
            console.log('Trạng thái:', lich.trang_thai);
            console.log('Lý do khám:', lich.ly_do_kham || 'Không có');

            console.log('\n👤 ===== THÔNG TIN BỆNH NHÂN =====');
            if (lich.BenhNhan) {
                console.log('ID:', lich.BenhNhan.id);
                console.log('Họ tên:', lich.BenhNhan.ho_ten);
                console.log('SĐT:', lich.BenhNhan.so_dien_thoai);
                console.log('Email:', lich.BenhNhan.email);
                console.log('Ngày sinh:', lich.BenhNhan.ngay_sinh);
            } else {
                console.log('❌ KHÔNG CÓ THÔNG TIN BỆNH NHÂN');
                console.log('benh_nhan_id từ DB:', lich.benh_nhan_id);
            }

            console.log('\n👨‍⚕️ ===== THÔNG TIN BÁC SĨ =====');
            console.log('bac_si_id từ DB:', lich.bac_si_id);
            if (lich.BacSi) {
                console.log('ID người dùng:', lich.BacSi.id);
                console.log('Họ tên:', lich.BacSi.ho_ten);
                console.log('SĐT:', lich.BacSi.so_dien_thoai);
                console.log('Email:', lich.BacSi.email);

                if (lich.BacSi.bacSi) {
                    console.log('\n📝 Thông tin bác sĩ chi tiết:');
                    console.log('  - ID bảng bac_si:', lich.BacSi.bacSi.id);
                    console.log('  - Mã bác sĩ:', lich.BacSi.bacSi.ma_bac_si);
                    console.log('  - Học vị:', lich.BacSi.bacSi.hoc_vi);
                    console.log('  - Kinh nghiệm:', lich.BacSi.bacSi.kinh_nghiem, 'năm');
                    console.log('  - Trạng thái:', lich.BacSi.bacSi.trang_thai);

                    if (lich.BacSi.bacSi.chuyenKhoa) {
                        console.log('  - Chuyên khoa:', lich.BacSi.bacSi.chuyenKhoa.ten_chuyen_khoa);
                    } else {
                        console.log('  - Chuyên khoa: NULL (chuyen_khoa_id:', lich.BacSi.bacSi.chuyen_khoa_id, ')');
                    }
                } else {
                    console.log('❌ KHÔNG TÌM THẤY THÔNG TIN BÁC SĨ TRONG BẢNG bac_si');
                }
            } else {
                console.log('❌ KHÔNG CÓ THÔNG TIN BÁC SĨ');
            }

            console.log('\n🏥 ===== THÔNG TIN PHÒNG KHÁM & DỊCH VỤ =====');
            if (lich.PhongKham) {
                console.log('Phòng khám:', lich.PhongKham.ten_phong_kham);
                console.log('Vị trí:', lich.PhongKham.vi_tri);
            } else {
                console.log('Phòng khám: NULL');
            }

            if (lich.DichVu) {
                console.log('Dịch vụ:', lich.DichVu.ten_dich_vu);
                console.log('Giá:', lich.DichVu.gia_dich_vu);
            } else {
                console.log('Dịch vụ: NULL');
            }

            // Kiểm tra quan hệ
            console.log('\n🔍 ===== KIỂM TRA QUAN HỆ =====');

            if (lich.bac_si_id) {
                // Tìm bác sĩ trực tiếp từ bảng bac_si
                const bacSiRecord = await BacSi.findOne({
                    where: { id: lich.bac_si_id },
                    include: [
                        {
                            model: NguoiDung,
                            as: 'nguoiDung',
                            attributes: ['id', 'ho_ten', 'so_dien_thoai']
                        },
                        {
                            model: ChuyenKhoa,
                            as: 'chuyenKhoa',
                            attributes: ['ten_chuyen_khoa']
                        }
                    ]
                });

                if (bacSiRecord) {
                    console.log('✅ Tìm thấy bác sĩ trong bảng bac_si:');
                    console.log('  - ID:', bacSiRecord.id);
                    console.log('  - Mã bác sĩ:', bacSiRecord.ma_bac_si);
                    console.log('  - nguoi_dung_id:', bacSiRecord.nguoi_dung_id);
                    console.log('  - Tên:', bacSiRecord.nguoiDung ? bacSiRecord.nguoiDung.ho_ten : 'NULL');
                    console.log('  - Chuyên khoa:', bacSiRecord.chuyenKhoa ? bacSiRecord.chuyenKhoa.ten_chuyen_khoa : 'NULL');
                } else {
                    console.log('❌ KHÔNG TÌM THẤY bac_si_id =', lich.bac_si_id, 'trong bảng bac_si');
                }
            } else {
                console.log('⚠️ bac_si_id là NULL trong lịch hẹn');
            }

        } else {
            console.log('❌ Không tìm thấy lịch hẹn với mã: DL-82DE8EEF');
        }

        await sequelize.close();
        process.exit(0);
    } catch (err) {
        console.error('❌ Lỗi:', err.message);
        console.error(err);
        process.exit(1);
    }
}

checkLich();
