const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const DanhGia = sequelize.define('DanhGia', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    benh_nhan_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    bac_si_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    dat_lich_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    diem_danh_gia: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1,
            max: 5
        }
    },
    noi_dung: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    trang_thai: {
        type: DataTypes.ENUM('Đang chờ duyệt', 'Đã duyệt', 'Bị từ chối'),
        defaultValue: 'Đang chờ duyệt'
    },
    ngay_tao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'danhgia',
    timestamps: false
});

module.exports = DanhGia;
