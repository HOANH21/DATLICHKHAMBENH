const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const KhenThuongKyLuat = sequelize.define('KhenThuongKyLuat', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nguoi_dung_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'nguoidung',
            key: 'id'
        }
    },
    loai: {
        type: DataTypes.ENUM('Khen thưởng', 'Kỷ luật'),
        allowNull: false
    },
    hinh_thuc: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'Giấy khen, Bằng khen, Tiền thưởng, Nhắc nhở, Cảnh cáo, v.v.'
    },
    ly_do: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    ngay_ap_dung: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    gia_tri: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Giá trị tiền thưởng hoặc mức phạt'
    },
    thoi_gian_ap_dung: {
        type: DataTypes.STRING(50),
        allowNull: true,
        comment: 'Thời gian áp dụng kỷ luật: 1 tháng, 3 tháng, v.v.'
    },
    nguoi_quyet_dinh_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'nguoidung',
            key: 'id'
        },
        comment: 'ID người ra quyết định (Giám đốc, Trưởng khoa, v.v.)'
    },
    file_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment: 'File quyết định đính kèm'
    },
    ghi_chu: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'khen_thuong_ky_luat',
    timestamps: true,
    underscored: true
});

module.exports = KhenThuongKyLuat;
