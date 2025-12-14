const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const CaiDat = sequelize.define('CaiDat', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    khoa: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
        comment: 'Khóa cài đặt: hospital_name, email_host, etc.'
    },
    gia_tri: {
        type: DataTypes.TEXT,
        allowNull: false,
        comment: 'Giá trị cài đặt (có thể là JSON)'
    },
    mo_ta: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment: 'Mô tả cài đặt'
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
    tableName: 'cai_dat_he_thong',
    timestamps: false
});

module.exports = CaiDat;
