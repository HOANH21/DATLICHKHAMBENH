const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const NguoiThan = sequelize.define('NguoiThan', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nguoi_dung_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'ID người dùng sở hữu (người đặt lịch)'
    },
    ho_ten: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'Họ tên người thân'
    },
    ngay_sinh: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        comment: 'Ngày sinh người thân'
    },
    gioi_tinh: {
        type: DataTypes.ENUM('Nam', 'Nữ', 'Khác'),
        defaultValue: 'Khác'
    },
    so_dien_thoai: {
        type: DataTypes.STRING(15),
        allowNull: true,
        comment: 'Số điện thoại người thân'
    },
    dia_chi: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Địa chỉ người thân'
    },
    cccd: {
        type: DataTypes.STRING(12),
        allowNull: true,
        comment: 'Số CCCD người thân'
    },
    quan_he: {
        type: DataTypes.STRING(50),
        allowNull: false,
        comment: 'Quan hệ với người dùng (Cha/mẹ, Con, Vợ/chồng, Anh/chị/em, Bạn bè, Khác)'
    },
    ghi_chu: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Ghi chú về người thân (tiền sử bệnh, dị ứng, v.v.)'
    },
    trang_thai: {
        type: DataTypes.ENUM('Hoạt động', 'Đã xóa'),
        defaultValue: 'Hoạt động'
    }
}, {
    tableName: 'nguoi_than',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = NguoiThan;
