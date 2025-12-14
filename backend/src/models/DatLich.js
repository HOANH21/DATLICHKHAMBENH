const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const DatLich = sequelize.define('DatLich', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ma_dat_lich: {
        type: DataTypes.STRING(20),
        allowNull: true,  // ✅ Cho phép null để tự động tạo
        unique: true,
        defaultValue: null
    },
    benh_nhan_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    nguoi_dat_lich_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID người dùng đăng ký lịch khám (có thể khác với bệnh nhân nếu đặt cho người thân)'
    },
    bac_si_id: {
        type: DataTypes.INTEGER,
        allowNull: true  // ✅ Cho phép null cho thanh toán online
    },
    chuyen_khoa_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    ngay_kham: {
        type: DataTypes.DATEONLY,
        allowNull: true  // ✅ Cho phép null cho thanh toán online
    },
    gio_kham: {
        type: DataTypes.TIME,
        allowNull: true  // ✅ Cho phép null cho thanh toán online
    },
    phong_kham: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    ly_do_kham: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    trieu_chung: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    trang_thai: {
        type: DataTypes.ENUM('Chờ xác nhận', 'Đã xác nhận', 'Đang khám', 'Hoàn thành', 'Đã hủy', 'Không đến'),
        defaultValue: 'Chờ xác nhận'
    },
    loai_lich_kham: {
        type: DataTypes.ENUM('Khám thường', 'Khám định kỳ', 'Khám xin việc', 'Tái khám'),
        defaultValue: 'Khám thường',
        comment: 'Loại lịch khám để phân biệt mục đích khám'
    },
    kham_dinh_ky_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID chương trình khám định kỳ (nếu là khám định kỳ)'
    },
    kham_xin_viec_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID hồ sơ khám xin việc (nếu là khám xin việc)'
    },
    ly_do_huy: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    ghi_chu: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    la_tai_kham: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        comment: 'True nếu đây là lịch tái khám'
    },
    de_xuat_tai_kham_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID đề xuất tái khám (nếu là lịch tái khám)'
    },
    dat_lich_goc_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID lịch khám gốc (lần khám trước đó)'
    },
    // ✅ CÁC CỘT ĐÃ CÓ TRONG DATABASE (theo file SQL mới nhất):
    benh_nhan_ho_ten: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    benh_nhan_ngay_sinh: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    benh_nhan_gioi_tinh: {
        type: DataTypes.STRING(10),
        allowNull: true
    },
    benh_nhan_so_dien_thoai: {
        type: DataTypes.STRING(15),
        allowNull: true
    },
    benh_nhan_dia_chi: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    benh_nhan_cccd: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    benh_nhan_bao_hiem: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    benh_nhan_nguoi_lien_he: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    benh_nhan_sdt_lien_he: {
        type: DataTypes.STRING(15),
        allowNull: true
    },
    benh_nhan_quan_he_lien_he: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    nguoi_than_quan_he: {
        type: DataTypes.STRING(50),
        allowNull: true,
        comment: 'Quan hệ với người đặt lịch (khi đặt cho người thân)'
    },
    ngay_dat: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    ngay_cap_nhat: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'datlich',
    timestamps: false
});

module.exports = DatLich;
