const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const NgayNghi = sequelize.define('NgayNghi', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ngay_nghi: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        unique: true,
        comment: 'Ngày nghỉ (DATE)'
    },
    ten_ngay_le: {
        type: DataTypes.STRING(200),
        allowNull: false,
        comment: 'Tên ngày lễ/tết'
    },
    loai: {
        type: DataTypes.ENUM('Lễ quốc gia', 'Tết', 'Nghỉ bệnh viện'),
        defaultValue: 'Lễ quốc gia',
        comment: 'Loại ngày nghỉ'
    },
    ghi_chu: {
        type: DataTypes.STRING(500),
        allowNull: true,
        comment: 'Ghi chú'
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'ngay_nghi',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            fields: ['ngay_nghi']
        },
        {
            fields: ['loai']
        }
    ]
});

module.exports = NgayNghi;
