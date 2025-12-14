const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const PhongKham = sequelize.define('PhongKham', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ma_phong: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true
    },
    ten_phong: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    chuyen_khoa_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    bac_si_phu_trach: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    tang: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    trang_thai: {
        type: DataTypes.ENUM('Sẵn sàng', 'Đang sử dụng', 'Bảo trì'),
        defaultValue: 'Sẵn sàng'
    },
    ghi_chu: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    ngay_tao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'phongkham',
    timestamps: false
});

module.exports = PhongKham;
