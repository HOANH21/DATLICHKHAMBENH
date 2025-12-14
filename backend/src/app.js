require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

// ✅ Global error handlers
process.on('uncaughtException', (error) => {
    console.error('💥 UNCAUGHT EXCEPTION:', error);
    console.error('Stack:', error.stack);
    console.error('❌ Server sẽ KHÔNG tự thoát để debug');
    // KHÔNG gọi process.exit() để server tiếp tục chạy
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('💥 UNHANDLED REJECTION at:', promise);
    console.error('Reason:', reason);
    console.error('❌ Server sẽ KHÔNG tự thoát để debug');
    // KHÔNG gọi process.exit() để server tiếp tục chạy
});

process.on('SIGTERM', () => {
    console.log('👋 SIGTERM signal received: closing HTTP server');
});

process.on('SIGINT', () => {
    console.log('👋 SIGINT signal received: closing HTTP server');
    process.exit(0);
});

// Import database
const db = require('./config/db');

// Import routes
const authRoutes = require('./routes/auth.routes');
const vaiTroRoutes = require('./routes/vaitro.routes');
const nguoiDungRoutes = require('./routes/nguoidung.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const datLichRoutes = require('./routes/datlich.routes');
const dichVuRoutes = require('./routes/dichvu.routes');
const bacSiRoutes = require('./routes/bacsi.routes');
const chuyenKhoaRoutes = require('./routes/chuyenkhoa.routes');
const hoSoBenhAnRoutes = require('./routes/hosobenhan.routes');
const thanhToanRoutes = require('./routes/thanhtoan.routes');
const baoCaoRoutes = require('./routes/baocao.routes');
const thongBaoRoutes = require('./routes/thongbao.routes');
const lichLamViecRoutes = require('./routes/lichlamviec.routes');
const phongKhamRoutes = require('./routes/phongkham.routes');
const danhGiaRoutes = require('./routes/danhgia.routes');
const phanHoiRoutes = require('./routes/phanhoi.routes');
const settingsRoutes = require('./routes/settings.routes');
const leTanRoutes = require('./routes/letan.routes');
const truongKhoaRoutes = require('./routes/truongkhoa.routes');
const taiKhamRoutes = require('./routes/taikham.routes');
const nguoiThanRoutes = require('./routes/nguoithan.routes');
const khamDinhKyRoutes = require('./routes/khamdinhky.routes');
const khamXinViecRoutes = require('./routes/khamxinviec.routes'); // ✅ Thêm route khám xin việc
const goiKhamXinViecRoutes = require('./routes/goi-kham-xin-viec.routes'); // ✅ Route gói khám xin việc
// const goiKhamChuyenKhoaRoutes = require('../routes/goi-kham-chuyen-khoa.routes'); // ❌ File đã xóa
const benhNhanRoutes = require('./routes/benhnhan.routes'); // ✅ Public route bệnh nhân
const validationRoutes = require('./routes/validation.routes'); // ✅ Validation API cho frontend
// const danhGiaHieuSuatRoutes = require('../routes/danhgiahieusuat.routes'); // ❌ File đã xóa
// const khenThuongKyLuatRoutes = require('../routes/khen-thuong-ky-luat.routes'); // ❌ File đã xóa
// const chungChiRoutes = require('../routes/chung-chi.routes'); // ❌ File đã xóa
const checkinRoutes = require('./routes/checkin.routes'); // ✅ Route check-in QR code
const caiDatHeThongRoutes = require('./routes/caidatheothong.routes'); // ✅ Route cài đặt hệ thống
const chatbotRoutes = require('./routes/chatbot.routes'); // ✅ Route chatbot AI

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/vai-tro', vaiTroRoutes);
app.use('/api/nguoi-dung', nguoiDungRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/dat-lich', datLichRoutes);
app.use('/api/dich-vu', dichVuRoutes);
app.use('/api/bac-si', bacSiRoutes);
app.use('/api/chuyen-khoa', chuyenKhoaRoutes);
app.use('/api/ho-so-benh-an', hoSoBenhAnRoutes);
app.use('/api/thanhtoan', thanhToanRoutes); // ✅ Sửa thành không có dấu gạch ngang
app.use('/api/bao-cao', baoCaoRoutes);
app.use('/api/thong-bao', thongBaoRoutes);
app.use('/api/lich-lam-viec', lichLamViecRoutes);
app.use('/api/phong-kham', phongKhamRoutes);
app.use('/api/danh-gia', danhGiaRoutes);
app.use('/api/phan-hoi', phanHoiRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/le-tan', leTanRoutes); // ✅ Đổi về /api/le-tan để khớp frontend
app.use('/api/truong-khoa', truongKhoaRoutes);
app.use('/api/tai-kham', taiKhamRoutes);
app.use('/api/nguoi-than', nguoiThanRoutes);
app.use('/api/kham-dinh-ky', khamDinhKyRoutes);
app.use('/api/kham-xin-viec', khamXinViecRoutes); // ✅ Thêm route khám xin việc
app.use('/api/goi-kham-xin-viec', goiKhamXinViecRoutes); // ✅ Route gói khám xin việc
// app.use('/api/goi-kham', goiKhamChuyenKhoaRoutes); // ❌ Route đã xóa
app.use('/api/benh-nhan', benhNhanRoutes); // ✅ Public route bệnh nhân
app.use('/api/validation', validationRoutes); // ✅ Validation API cho frontend
// app.use('/api/danh-gia-hieu-suat', danhGiaHieuSuatRoutes); // ❌ Route đã xóa
// app.use('/api/khen-thuong-ky-luat', khenThuongKyLuatRoutes); // ❌ Route đã xóa
// app.use('/api/chung-chi', chungChiRoutes); // ❌ Route đã xóa
app.use('/api/checkin', checkinRoutes); // ✅ Route check-in QR code
app.use('/api/cai-dat-he-thong', caiDatHeThongRoutes); // ✅ Route cài đặt hệ thống
app.use('/api/chatbot', chatbotRoutes); // ✅ Route chatbot AI

// Test route
app.get('/', (req, res) => {
    res.json({
        message: 'API Hệ thống Đặt lịch khám bệnh - Bệnh viện Bình Dương',
        version: '1.0.0',
        timestamp: new Date().toISOString()
    });
});

// Test route để kiểm tra auth
app.get('/api/test-auth', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.json({
                status: 'NO_TOKEN',
                message: 'Không có token trong request'
            });
        }

        const jwt = require('jsonwebtoken');
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const { NguoiDung, BenhNhan } = require('./models');
        const user = await NguoiDung.findByPk(decoded.id, {
            include: [{ model: BenhNhan, as: 'benhNhan' }]
        });

        res.json({
            status: 'OK',
            user_id: decoded.id,
            has_benhnhan: !!user?.benhNhan,
            benhnhan_id: user?.benhNhan?.id || null,
            user_name: user?.ho_ten
        });

    } catch (error) {
        res.json({
            status: 'ERROR',
            message: error.message
        });
    }
});

// DEBUG: Endpoint xóa lịch khám của bệnh nhân ID 186
app.delete('/api/debug/xoa-lich-kham-186', async (req, res) => {
    try {
        const { DatLich } = require('./models');

        const count = await DatLich.count({ where: { benh_nhan_id: 186 } });
        console.log(`📊 Tìm thấy ${count} lịch khám của benh_nhan_id = 186`);

        if (count === 0) {
            return res.json({ success: true, message: 'Không có lịch khám nào để xóa', deleted: 0 });
        }

        const result = await DatLich.destroy({
            where: { benh_nhan_id: 186 },
            force: true
        });

        console.log(`✅ Đã xóa ${result} lịch khám của benh_nhan_id = 186`);
        res.json({ success: true, message: `Đã xóa ${result} lịch khám`, deleted: result });
    } catch (error) {
        console.error('❌ Lỗi:', error);
        res.status(500).json({ success: false, message: error.message });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || 'Lỗi server',
        error: process.env.NODE_ENV === 'development' ? err : {}
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Không tìm thấy route'
    });
});

// ==================== CRONJOB ====================
// Import cronjobs
const { taoLichHenDinhKyTuDong, guiThongBaoNhacLich, huyLichQuaHan } = require('./cron/khamDinhKyCron');

// Test database connection và start server
const PORT = process.env.PORT || 5000;

db.authenticate()
    .then(() => {
        console.log('✓ Kết nối database thành công');
        const server = app.listen(PORT, () => {
            console.log(`✓ Server đang chạy tại port ${PORT}`);
            console.log(`✓ Environment: ${process.env.NODE_ENV}`);
            console.log(`✓ Server address:`, server.address());
            console.log(`✓ Có thể truy cập tại: http://localhost:${PORT}`);

            // ✅ Khởi động cronjobs
            console.log('\n🔄 Khởi động Cronjobs...');
            taoLichHenDinhKyTuDong.start();
            console.log('   ✓ Cronjob "Tạo lịch hẹn định kỳ" đã kích hoạt (chạy mỗi ngày 00:00)');
            guiThongBaoNhacLich.start();
            console.log('   ✓ Cronjob "Gửi thông báo nhắc lịch" đã kích hoạt (chạy mỗi ngày 08:00)');
            huyLichQuaHan.start();
            console.log('   ✓ Cronjob "Hủy lịch quá hạn" đã kích hoạt (chạy mỗi 30 phút)');
            console.log('');
        });

        server.on('error', (error) => {
            console.error('✗ Lỗi khi start server:', error);
            process.exit(1);
        });
    })
    .catch(err => {
        console.error('✗ Không thể kết nối database:', err);
        process.exit(1);
    });

module.exports = app;
