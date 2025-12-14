const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const BacSi = sequelize.define('BacSi', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nguoi_dung_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    ma_bac_si: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true
    },
    chuyen_khoa_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    hoc_vi: {
        type: DataTypes.STRING(50),
        allowNull: true,
        comment: 'BS, ThS, TS, PGS, GS'
    },
    chung_chi: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Các chứng chỉ, bằng cấp'
    },
    kinh_nghiem: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Số năm kinh nghiệm'
    },
    mo_ta: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    anh_dai_dien: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment: 'Đường dẫn ảnh đại diện bác sĩ'
    },
    gia_kham: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    danh_gia_trung_binh: {
        type: DataTypes.DECIMAL(3, 2),
        defaultValue: 0
    },
    so_luot_danh_gia: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    trang_thai: {
        type: DataTypes.ENUM('Đang làm việc', 'Nghỉ phép', 'Đã nghỉ'),
        defaultValue: 'Đang làm việc'
    },
    ngay_bat_dau: {
        type: DataTypes.DATE,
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
    tableName: 'bacsi',
    timestamps: false
});

module.exports = BacSi;
