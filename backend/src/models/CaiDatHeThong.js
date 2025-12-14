const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const CaiDatHeThong = sequelize.define('CaiDatHeThong', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    khoa: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
        comment: 'Khóa cài đặt'
    },
    gia_tri: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Giá trị cài đặt'
    },
    nhom: {
        type: DataTypes.STRING(50),
        allowNull: true,
        comment: 'Nhóm cài đặt'
    },
    mo_ta: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment: 'Mô tả cài đặt'
    },
    loai_du_lieu: {
        type: DataTypes.ENUM('text', 'number', 'boolean', 'json'),
        defaultValue: 'text',
        comment: 'Loại dữ liệu'
    }
}, {
    tableName: 'cai_dat_he_thong',
    timestamps: true,
    createdAt: 'ngay_tao',
    updatedAt: 'ngay_cap_nhat'
});

module.exports = CaiDatHeThong;
