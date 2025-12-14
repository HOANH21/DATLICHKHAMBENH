const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const DonThuoc = sequelize.define('DonThuoc', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ho_so_benh_an_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    benh_nhan_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    bac_si_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    ngay_ke_don: {
        type: DataTypes.DATE,
        allowNull: false
    },
    chan_doan: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    loi_dan: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    tong_tien: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    trang_thai: {
        type: DataTypes.ENUM('Chưa mua', 'Đã mua', 'Đã hủy'),
        defaultValue: 'Chưa mua'
    },
    ngay_tao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'donthuoc',
    timestamps: false
});

module.exports = DonThuoc;
