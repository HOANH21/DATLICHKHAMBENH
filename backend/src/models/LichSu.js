const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const LichSu = sequelize.define('LichSu', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nguoi_dung_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'nguoidung',
            key: 'id'
        }
    },
    hanh_dong: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'Đăng nhập, Tạo dữ liệu, Cập nhật dữ liệu, Xóa dữ liệu, v.v.'
    },
    mo_ta: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    bang: {
        type: DataTypes.STRING(100),
        allowNull: true,
        comment: 'Tên bảng bị tác động: nguoidung, datlich, v.v.'
    },
    ban_ghi_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID của bản ghi bị tác động'
    },
    du_lieu_cu: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'Dữ liệu trước khi thay đổi (UPDATE/DELETE)'
    },
    du_lieu_moi: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'Dữ liệu sau khi thay đổi (CREATE/UPDATE)'
    },
    ip_address: {
        type: DataTypes.STRING(45),
        allowNull: true
    },
    user_agent: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'lich_su',
    timestamps: true,
    underscored: true,
    updatedAt: false
});

module.exports = LichSu;
