require('dotenv').config();
const { ChuyenKhoa, DichVu, BacSi, NguoiDung } = require('./src/models');
const bcrypt = require('bcryptjs');

async function seedChuyenKhoaData() {
    try {
        console.log('🔍 Kiểm tra dữ liệu các chuyên khoa...\n');

        const allDepts = await ChuyenKhoa.findAll({
            include: [
                { model: DichVu, as: 'dichVu' },
                { model: BacSi, as: 'bacSi' }
            ],
            order: [['id', 'ASC']]
        });

        console.log('📊 Tổng quan:');
        allDepts.forEach(dept => {
            const bacSiCount = dept.bacSi?.length || 0;
            const dichVuCount = dept.dichVu?.length || 0;
            const status = (bacSiCount === 0 && dichVuCount === 0) ? '❌ THIẾU' :
                (bacSiCount === 0 || dichVuCount === 0) ? '⚠️ THIẾU 1 PHẦN' : '✅ ĐẦY ĐỦ';
            console.log(`${status} ${dept.id}. ${dept.icon} ${dept.ten_chuyen_khoa} - BS: ${bacSiCount}, DV: ${dichVuCount}`);
        });

        console.log('\n🔧 Bắt đầu thêm dữ liệu...\n');

        // Mảng dữ liệu dịch vụ cho từng chuyên khoa
        const dichVuData = {
            11: [ // Nội Tiết
                { ten: 'Khám bệnh tiểu đường', gia: 250000, mo_ta: 'Khám và điều trị tiểu đường' },
                { ten: 'Khám bệnh tuyến giáp', gia: 300000, mo_ta: 'Khám và điều trị bệnh giáp' },
                { ten: 'Xét nghiệm nội tiết', gia: 400000, mo_ta: 'Xét nghiệm hormone nội tiết' },
                { ten: 'Tư vấn điều trị nội tiết', gia: 350000, mo_ta: 'Tư vấn điều trị rối loạn nội tiết' }
            ],
            12: [ // Phụ Khoa
                { ten: 'Khám phụ khoa định kỳ', gia: 200000, mo_ta: 'Khám sức khỏe sinh sản phụ nữ' },
                { ten: 'Siêu âm thai', gia: 300000, mo_ta: 'Siêu âm kiểm tra thai nhi' },
                { ten: 'Xét nghiệm phụ khoa', gia: 250000, mo_ta: 'Xét nghiệm tầm soát ung thư' },
                { ten: 'Tư vấn kế hoạch hóa gia đình', gia: 150000, mo_ta: 'Tư vấn về phương pháp tránh thai' }
            ],
            13: [ // Răng Hàm Mặt
                { ten: 'Khám răng tổng quát', gia: 100000, mo_ta: 'Kiểm tra sức khỏe răng miệng' },
                { ten: 'Lấy cao răng', gia: 200000, mo_ta: 'Vệ sinh răng miệng' },
                { ten: 'Trám răng', gia: 300000, mo_ta: 'Trám răng sâu' },
                { ten: 'Nhổ răng', gia: 150000, mo_ta: 'Nhổ răng khôn, răng sữa' }
            ],
            14: [ // Khám Sức Khỏe Tổng Quát
                { ten: 'Gói khám cơ bản', gia: 500000, mo_ta: 'Khám tổng quát, xét nghiệm máu, nước tiểu' },
                { ten: 'Gói khám nâng cao', gia: 1500000, mo_ta: 'Khám toàn diện, xét nghiệm + siêu âm + điện tim' },
                { ten: 'Gói khám VIP', gia: 3000000, mo_ta: 'Khám cao cấp với bác sĩ chuyên khoa giỏi' },
                { ten: 'Khám sức khỏe định kỳ', gia: 800000, mo_ta: 'Khám sức khỏe định kỳ cho doanh nghiệp' }
            ],
            15: [ // Giao Thông Vận Tải
                { ten: 'Khám sức khỏe lái xe ô tô', gia: 150000, mo_ta: 'Khám sức khỏe cho bằng lái xe B1, B2, C' },
                { ten: 'Khám sức khỏe lái xe máy', gia: 100000, mo_ta: 'Khám sức khỏe cho bằng lái xe A1, A2' },
                { ten: 'Khám sức khỏe lái xe container', gia: 200000, mo_ta: 'Khám sức khỏe cho bằng lái xe D, E, F' },
                { ten: 'Cấp giấy khám sức khỏe', gia: 50000, mo_ta: 'Phí cấp giấy chứng nhận sức khỏe' }
            ],
            16: [ // Y Tế Công Cộng
                { ten: 'Tiêm chủng vắc xin', gia: 200000, mo_ta: 'Tiêm phòng các bệnh truyền nhiễm' },
                { ten: 'Tư vấn sức khỏe cộng đồng', gia: 100000, mo_ta: 'Tư vấn về vệ sinh, dinh dưỡng' },
                { ten: 'Khám sàng lọc bệnh', gia: 150000, mo_ta: 'Sàng lọc bệnh truyền nhiễm' },
                { ten: 'Chăm sóc sức khỏe ban đầu', gia: 120000, mo_ta: 'Khám bệnh ban đầu tại cộng đồng' }
            ],
            17: [ // Nội Khoa Tổng Quát
                { ten: 'Khám nội tổng quát', gia: 200000, mo_ta: 'Khám và điều trị bệnh nội khoa' },
                { ten: 'Tư vấn dinh dưỡng', gia: 150000, mo_ta: 'Tư vấn chế độ ăn uống phù hợp' },
                { ten: 'Điều trị truyền dịch', gia: 500000, mo_ta: 'Truyền dịch, truyền thuốc nội trú' },
                { ten: 'Theo dõi bệnh mãn tính', gia: 300000, mo_ta: 'Khám và theo dõi bệnh lý mãn tính' }
            ],
            18: [ // Ngoại Khoa
                { ten: 'Khám ngoại tổng quát', gia: 250000, mo_ta: 'Khám các bệnh cần phẫu thuật' },
                { ten: 'Phẫu thuật nhỏ', gia: 1000000, mo_ta: 'Cắt u nhỏ, mụn cóc, polyp' },
                { ten: 'Phẫu thuật trung bình', gia: 5000000, mo_ta: 'Phẫu thuật ruột thừa, sỏi mật' },
                { ten: 'Thay băng vết thương', gia: 100000, mo_ta: 'Chăm sóc và thay băng sau mổ' }
            ],
            19: [ // Hô Hấp
                { ten: 'Khám bệnh hô hấp', gia: 250000, mo_ta: 'Khám và điều trị các bệnh đường hô hấp' },
                { ten: 'Đo chức năng hô hấp', gia: 300000, mo_ta: 'Đo và đánh giá chức năng phổi' },
                { ten: 'Nội soi phế quản', gia: 2000000, mo_ta: 'Nội soi chẩn đoán bệnh phổi' },
                { ten: 'Chụp X-quang ngực', gia: 150000, mo_ta: 'Chụp X-quang kiểm tra phổi' }
            ],
            20: [ // Tiêu Hóa
                { ten: 'Khám bệnh tiêu hóa', gia: 250000, mo_ta: 'Khám và điều trị bệnh đường tiêu hóa' },
                { ten: 'Nội soi dạ dày', gia: 1200000, mo_ta: 'Nội soi chẩn đoán bệnh dạ dày' },
                { ten: 'Nội soi đại tràng', gia: 1500000, mo_ta: 'Nội soi kiểm tra ruột già' },
                { ten: 'Xét nghiệm HP', gia: 200000, mo_ta: 'Xét nghiệm vi khuẩn HP' }
            ],
            21: [ // Tai Mũi Họng
                { ten: 'Khám tai mũi họng', gia: 150000, mo_ta: 'Khám và điều trị bệnh tai mũi họng' },
                { ten: 'Nội soi tai mũi họng', gia: 300000, mo_ta: 'Nội soi kiểm tra tai, mũi, họng' },
                { ten: 'Lấy ráy tai', gia: 100000, mo_ta: 'Vệ sinh tai' },
                { ten: 'Đo thính lực', gia: 200000, mo_ta: 'Kiểm tra chức năng nghe' }
            ],
            22: [ // Thận - Tiết Niệu
                { ten: 'Khám bệnh thận', gia: 250000, mo_ta: 'Khám và điều trị bệnh thận' },
                { ten: 'Siêu âm thận', gia: 300000, mo_ta: 'Siêu âm kiểm tra thận, bàng quang' },
                { ten: 'Xét nghiệm nước tiểu', gia: 100000, mo_ta: 'Xét nghiệm chức năng thận' },
                { ten: 'Nội soi bàng quang', gia: 1500000, mo_ta: 'Nội soi chẩn đoán bệnh bàng quang' }
            ],
            23: [ // Xét Nghiệm
                { ten: 'Xét nghiệm máu tổng quát', gia: 150000, mo_ta: 'Xét nghiệm công thức máu' },
                { ten: 'Xét nghiệm sinh hóa', gia: 200000, mo_ta: 'Xét nghiệm chức năng gan, thận' },
                { ten: 'Xét nghiệm nước tiểu', gia: 100000, mo_ta: 'Xét nghiệm đường, protein tiểu' },
                { ten: 'Xét nghiệm vi sinh', gia: 250000, mo_ta: 'Xét nghiệm cấy khuẩn' }
            ],
            24: [ // Chẩn Đoán Hình Ảnh
                { ten: 'Chụp X-quang', gia: 150000, mo_ta: 'Chụp X-quang các vị trí' },
                { ten: 'Siêu âm bụng tổng quát', gia: 300000, mo_ta: 'Siêu âm gan, thận, lách, tụy' },
                { ten: 'Chụp CT Scanner', gia: 2000000, mo_ta: 'Chụp cắt lớp vi tính' },
                { ten: 'Chụp MRI', gia: 3500000, mo_ta: 'Chụp cộng hưởng từ' }
            ]
        };

        // Thêm dịch vụ
        for (const [deptId, services] of Object.entries(dichVuData)) {
            const dept = await ChuyenKhoa.findByPk(deptId);
            if (!dept) continue;

            const existingServices = await DichVu.count({ where: { chuyen_khoa_id: deptId } });
            if (existingServices > 0) {
                console.log(`⏭️  ${dept.ten_chuyen_khoa}: Đã có ${existingServices} dịch vụ, bỏ qua`);
                continue;
            }

            for (const sv of services) {
                await DichVu.create({
                    ten_dich_vu: sv.ten,
                    gia_dich_vu: sv.gia,
                    mo_ta: sv.mo_ta,
                    chuyen_khoa_id: parseInt(deptId),
                    trang_thai: 'Hoạt động'
                });
            }
            console.log(`✅ ${dept.ten_chuyen_khoa}: Đã thêm ${services.length} dịch vụ`);
        }

        // Thêm bác sĩ mẫu cho các khoa thiếu
        const bacSiMau = [
            { ho_ten: 'Nguyễn Thị Bảo', ma_bs: 'BS011', chuyen_khoa_ids: [11, 14] }, // Nội Tiết, Khám SK Tổng Quát
            { ho_ten: 'Trần Văn Hải', ma_bs: 'BS012', chuyen_khoa_ids: [12] }, // Phụ Khoa
            { ho_ten: 'Lê Minh Đức', ma_bs: 'BS013', chuyen_khoa_ids: [13] }, // Răng Hàm Mặt
            { ho_ten: 'Phạm Thị Thu', ma_bs: 'BS014', chuyen_khoa_ids: [15, 16] }, // Giao Thông, Y Tế Công Cộng
            { ho_ten: 'Hoàng Văn Sơn', ma_bs: 'BS015', chuyen_khoa_ids: [17] }, // Nội Khoa Tổng Quát
            { ho_ten: 'Vũ Thị Hồng', ma_bs: 'BS016', chuyen_khoa_ids: [18] }, // Ngoại Khoa
            { ho_ten: 'Đặng Minh Quang', ma_bs: 'BS017', chuyen_khoa_ids: [19] }, // Hô Hấp
            { ho_ten: 'Nguyễn Văn Thành', ma_bs: 'BS018', chuyen_khoa_ids: [20] }, // Tiêu Hóa
            { ho_ten: 'Trần Thị Lan', ma_bs: 'BS019', chuyen_khoa_ids: [21] }, // Tai Mũi Họng
            { ho_ten: 'Lê Văn Hùng', ma_bs: 'BS020', chuyen_khoa_ids: [22] }, // Thận - Tiết Niệu
            { ho_ten: 'Phạm Thị Nga', ma_bs: 'BS021', chuyen_khoa_ids: [23] }, // Xét Nghiệm
            { ho_ten: 'Hoàng Minh Tuấn', ma_bs: 'BS022', chuyen_khoa_ids: [24] }, // Chẩn Đoán Hình Ảnh
        ];

        const hashedPassword = await bcrypt.hash('123456', 10);

        for (const bs of bacSiMau) {
            const existingUser = await NguoiDung.findOne({ where: { email: `${bs.ma_bs.toLowerCase()}@binhduong.vn` } });
            if (existingUser) continue;

            // Tạo người dùng
            const nguoiDung = await NguoiDung.create({
                ho_ten: bs.ho_ten,
                email: `${bs.ma_bs.toLowerCase()}@binhduong.vn`,
                mat_khau: hashedPassword,
                so_dien_thoai: `09${Math.floor(Math.random() * 100000000)}`,
                vai_tro: 'Bác sĩ',
                trang_thai: 'Hoạt động'
            });

            // Tạo bác sĩ cho từng chuyên khoa
            for (const ckId of bs.chuyen_khoa_ids) {
                await BacSi.create({
                    nguoi_dung_id: nguoiDung.id,
                    chuyen_khoa_id: ckId,
                    ma_bac_si: `${bs.ma_bs}-CK${ckId}`,
                    bang_cap: 'Thạc sĩ',
                    kinh_nghiem: Math.floor(Math.random() * 10) + 3,
                    trang_thai: 'Đang làm việc'
                });
                const dept = await ChuyenKhoa.findByPk(ckId);
                console.log(`✅ Đã thêm BS ${bs.ho_ten} vào ${dept.ten_chuyen_khoa}`);
            }
        }

        console.log('\n✅ Hoàn thành! Kiểm tra lại:\n');

        const updatedDepts = await ChuyenKhoa.findAll({
            include: [
                { model: DichVu, as: 'dichVu' },
                { model: BacSi, as: 'bacSi' }
            ],
            order: [['id', 'ASC']]
        });

        updatedDepts.forEach(dept => {
            const bacSiCount = dept.bacSi?.length || 0;
            const dichVuCount = dept.dichVu?.length || 0;
            const status = (bacSiCount > 0 && dichVuCount > 0) ? '✅' : '⚠️';
            console.log(`${status} ${dept.id}. ${dept.icon} ${dept.ten_chuyen_khoa} - BS: ${bacSiCount}, DV: ${dichVuCount}`);
        });

    } catch (error) {
        console.error('❌ Lỗi:', error);
    } finally {
        process.exit(0);
    }
}

seedChuyenKhoaData();
