const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const NguoiDung = sequelize.define('NguoiDung', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ho_ten: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },
    mat_khau: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    so_dien_thoai: {
        type: DataTypes.STRING(15),
        allowNull: true
    },
    ngay_sinh: {
        type: DataTypes.DATE,
        allowNull: true
    },
    gioi_tinh: {
        type: DataTypes.ENUM('Nam', 'Nữ', 'Khác'),
        allowNull: true
    },
    dia_chi: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    cccd: {
        type: DataTypes.STRING(12),
        allowNull: true,
        comment: 'Số căn cước công dân'
    },
    avatar: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    vai_tro_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    chuyen_khoa_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID chuyên khoa cho Trưởng khoa'
    },
    trang_thai: {
        type: DataTypes.ENUM('Hoạt động', 'Tạm khóa', 'Đã xóa'),
        defaultValue: 'Hoạt động'
    },
    xac_thuc_email: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    token_xac_thuc: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    ngay_tao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    ngay_cap_nhat: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'nguoidung',
    timestamps: false
});

module.exports = NguoiDung;
