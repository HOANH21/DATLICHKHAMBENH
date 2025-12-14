const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const HoSoBenhAn = sequelize.define('HoSoBenhAn', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    dat_lich_id: {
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
    ngay_kham: {
        type: DataTypes.DATE,
        allowNull: false
    },
    chan_doan: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    trieu_chung: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    huyet_ap: {
        type: DataTypes.STRING(20),
        allowNull: true,
        comment: 'VD: 120/80'
    },
    nhip_tim: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'Nhịp/phút'
    },
    nhiet_do: {
        type: DataTypes.DECIMAL(4, 2),
        allowNull: true,
        comment: 'Độ C'
    },
    can_nang: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true,
        comment: 'kg'
    },
    chieu_cao: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true,
        comment: 'cm'
    },
    ket_qua_xet_nghiem: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    hinh_anh_ket_qua: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'JSON lưu đường dẫn hình ảnh'
    },
    ke_hoach_dieu_tri: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    loi_khuyen: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    hen_tai_kham: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    ghi_chu: {
        type: DataTypes.TEXT,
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
    tableName: 'hosobenhan',
    timestamps: false
});

module.exports = HoSoBenhAn;
