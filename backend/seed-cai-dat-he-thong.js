const { CaiDatHeThong } = require('./src/models');

const seedCaiDatHeThong = async () => {
    try {
        console.log('🌱 Bắt đầu seed dữ liệu cài đặt hệ thống...');

        const settings = [
            // Thông tin bệnh viện
            { khoa: 'benh_vien_ten', gia_tri: 'Bệnh viện Bình Dương', nhom: 'thong_tin', mo_ta: 'Tên bệnh viện', loai_du_lieu: 'text' },
            { khoa: 'benh_vien_sdt', gia_tri: '0274 123 4567', nhom: 'thong_tin', mo_ta: 'Số điện thoại', loai_du_lieu: 'text' },
            { khoa: 'benh_vien_email', gia_tri: 'info@benhvienbinhduong.vn', nhom: 'thong_tin', mo_ta: 'Email liên hệ', loai_du_lieu: 'text' },
            { khoa: 'benh_vien_website', gia_tri: 'https://benhvienbinhduong.vn', nhom: 'thong_tin', mo_ta: 'Website', loai_du_lieu: 'text' },
            { khoa: 'benh_vien_dia_chi', gia_tri: '123 Đường ABC, Phường XYZ, Thành phố Thủ Dầu Một, Bình Dương', nhom: 'thong_tin', mo_ta: 'Địa chỉ', loai_du_lieu: 'text' },

            // Email
            { khoa: 'email_smtp_host', gia_tri: 'smtp.gmail.com', nhom: 'email', mo_ta: 'SMTP Host', loai_du_lieu: 'text' },
            { khoa: 'email_smtp_port', gia_tri: '587', nhom: 'email', mo_ta: 'SMTP Port', loai_du_lieu: 'number' },
            { khoa: 'email_smtp_user', gia_tri: 'noreply@benhvienbinhduong.vn', nhom: 'email', mo_ta: 'SMTP Username', loai_du_lieu: 'text' },
            { khoa: 'email_smtp_pass', gia_tri: '', nhom: 'email', mo_ta: 'SMTP Password', loai_du_lieu: 'text' },
            { khoa: 'email_tu_email', gia_tri: 'noreply@benhvienbinhduong.vn', nhom: 'email', mo_ta: 'Email gửi đi', loai_du_lieu: 'text' },
            { khoa: 'email_tu_ten', gia_tri: 'Bệnh viện Bình Dương', nhom: 'email', mo_ta: 'Tên người gửi', loai_du_lieu: 'text' },

            // Thanh toán VNPay
            { khoa: 'vnpay_tmn_code', gia_tri: 'YOUR_TMN_CODE', nhom: 'thanh_toan', mo_ta: 'VNPay TMN Code', loai_du_lieu: 'text' },
            { khoa: 'vnpay_hash_secret', gia_tri: 'YOUR_HASH_SECRET', nhom: 'thanh_toan', mo_ta: 'VNPay Hash Secret', loai_du_lieu: 'text' },
            { khoa: 'vnpay_url', gia_tri: 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html', nhom: 'thanh_toan', mo_ta: 'VNPay URL', loai_du_lieu: 'text' },
            { khoa: 'vnpay_return_url', gia_tri: 'http://localhost:3000/thanh-toan/ket-qua', nhom: 'thanh_toan', mo_ta: 'URL trả về sau thanh toán', loai_du_lieu: 'text' },

            // Cài đặt chung
            { khoa: 'he_thong_mui_gio', gia_tri: 'Asia/Ho_Chi_Minh', nhom: 'chung', mo_ta: 'Múi giờ', loai_du_lieu: 'text' },
            { khoa: 'he_thong_ngon_ngu', gia_tri: 'vi', nhom: 'chung', mo_ta: 'Ngôn ngữ mặc định', loai_du_lieu: 'text' },
            { khoa: 'he_thong_dinh_dang_ngay', gia_tri: 'DD/MM/YYYY', nhom: 'chung', mo_ta: 'Định dạng ngày', loai_du_lieu: 'text' },
            { khoa: 'he_thong_dinh_dang_tien', gia_tri: 'VND', nhom: 'chung', mo_ta: 'Định dạng tiền tệ', loai_du_lieu: 'text' },

            // Đặt lịch
            { khoa: 'dat_lich_truoc_toi_thieu', gia_tri: '2', nhom: 'dat_lich', mo_ta: 'Số giờ đặt trước tối thiểu', loai_du_lieu: 'number' },
            { khoa: 'dat_lich_truoc_toi_da', gia_tri: '30', nhom: 'dat_lich', mo_ta: 'Số ngày đặt trước tối đa', loai_du_lieu: 'number' },
            { khoa: 'dat_lich_huy_truoc', gia_tri: '24', nhom: 'dat_lich', mo_ta: 'Số giờ hủy trước tối thiểu', loai_du_lieu: 'number' },
            { khoa: 'dat_lich_so_luong_toi_da', gia_tri: '10', nhom: 'dat_lich', mo_ta: 'Số lượng lịch tối đa/ngày', loai_du_lieu: 'number' },

            // Thông báo
            { khoa: 'thong_bao_email', gia_tri: 'true', nhom: 'thong_bao', mo_ta: 'Bật thông báo email', loai_du_lieu: 'boolean' },
            { khoa: 'thong_bao_sms', gia_tri: 'false', nhom: 'thong_bao', mo_ta: 'Bật thông báo SMS', loai_du_lieu: 'boolean' },
            { khoa: 'thong_bao_push', gia_tri: 'true', nhom: 'thong_bao', mo_ta: 'Bật thông báo push', loai_du_lieu: 'boolean' },
            { khoa: 'thong_bao_email_xac_nhan', gia_tri: 'true', nhom: 'thong_bao', mo_ta: 'Email xác nhận lịch', loai_du_lieu: 'boolean' },
            { khoa: 'thong_bao_email_nhac_lich', gia_tri: 'true', nhom: 'thong_bao', mo_ta: 'Email nhắc lịch', loai_du_lieu: 'boolean' },

            // Bảo mật
            { khoa: 'bao_mat_mat_khau_toi_thieu', gia_tri: '6', nhom: 'bao_mat', mo_ta: 'Độ dài mật khẩu tối thiểu', loai_du_lieu: 'number' },
            { khoa: 'bao_mat_yeu_cau_ky_tu_dac_biet', gia_tri: 'false', nhom: 'bao_mat', mo_ta: 'Yêu cầu ký tự đặc biệt', loai_du_lieu: 'boolean' },
            { khoa: 'bao_mat_so_lan_dang_nhap_sai', gia_tri: '5', nhom: 'bao_mat', mo_ta: 'Số lần đăng nhập sai tối đa', loai_du_lieu: 'number' },
            { khoa: 'bao_mat_thoi_gian_khoa', gia_tri: '30', nhom: 'bao_mat', mo_ta: 'Thời gian khóa tài khoản (phút)', loai_du_lieu: 'number' },
            { khoa: 'bao_mat_session_timeout', gia_tri: '60', nhom: 'bao_mat', mo_ta: 'Thời gian hết phiên (phút)', loai_du_lieu: 'number' }
        ];

        for (const setting of settings) {
            await CaiDatHeThong.upsert(setting);
        }

        console.log('✅ Seed dữ liệu cài đặt thành công!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Lỗi seed dữ liệu:', error);
        process.exit(1);
    }
};

seedCaiDatHeThong();
