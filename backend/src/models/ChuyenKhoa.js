const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ChuyenKhoa = sequelize.define('ChuyenKhoa', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ten_chuyen_khoa: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    mo_ta: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    icon: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    hinh_anh: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    trang_thai: {
        type: DataTypes.ENUM('Hoạt động', 'Tạm ngưng'),
        defaultValue: 'Hoạt động'
    },
    loai_kham: {
        type: DataTypes.ENUM('kham_benh', 'kham_suc_khoe', 'tat_ca'),
        defaultValue: 'kham_benh',
        comment: 'Phân loại: kham_benh (khám bệnh thường), kham_suc_khoe (khám định kỳ/sức khỏe), tat_ca (hiển thị ở cả 2)'
    },
    thu_tu_hien_thi: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    ngay_tao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'chuyenkhoa',
    timestamps: false
});

module.exports = ChuyenKhoa;
