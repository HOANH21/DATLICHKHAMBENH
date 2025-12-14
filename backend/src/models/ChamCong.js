const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ChamCong = sequelize.define('ChamCong', {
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
    ngay: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    gio_vao: {
        type: DataTypes.TIME,
        allowNull: true
    },
    gio_ra: {
        type: DataTypes.TIME,
        allowNull: true
    },
    tong_gio: {
        type: DataTypes.DECIMAL(4, 2),
        allowNull: true,
        comment: 'Tổng giờ làm việc trong ngày'
    },
    trang_thai: {
        type: DataTypes.ENUM('Đúng giờ', 'Đi muộn', 'Về sớm', 'Nghỉ'),
        allowNull: false,
        defaultValue: 'Đúng giờ'
    },
    ghi_chu: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'cham_cong',
    timestamps: true,
    underscored: true,
    indexes: [
        {
            unique: true,
            fields: ['nguoi_dung_id', 'ngay']
        }
    ]
});

module.exports = ChamCong;
