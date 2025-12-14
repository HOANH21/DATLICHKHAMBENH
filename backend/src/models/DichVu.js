const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const DichVu = sequelize.define('DichVu', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ten_dich_vu: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    chuyen_khoa_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    mo_ta: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    gia_dich_vu: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    },
    thoi_gian_thuc_hien: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Thời gian thực hiện (phút)'
    },
    trang_thai: {
        type: DataTypes.ENUM('Hoạt động', 'Tạm ngưng'),
        defaultValue: 'Hoạt động'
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
    tableName: 'dichvu',
    timestamps: false
});

module.exports = DichVu;
