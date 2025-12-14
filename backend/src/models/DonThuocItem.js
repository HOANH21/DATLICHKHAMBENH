const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const DonThuocItem = sequelize.define('DonThuocItem', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    don_thuoc_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    thuoc_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    so_luong: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    lieu_luong: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'VD: 1 viên/lần, 2 lần/ngày'
    },
    cach_dung: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    thoi_gian_dung: {
        type: DataTypes.STRING(100),
        allowNull: true,
        comment: 'VD: Sau ăn, trước khi ngủ'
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
    tableName: 'donthuocitem',
    timestamps: false
});

module.exports = DonThuocItem;
