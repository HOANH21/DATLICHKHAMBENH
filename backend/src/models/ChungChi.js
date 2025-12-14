const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ChungChi = sequelize.define('ChungChi', {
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
    ten_chung_chi: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    loai_chung_chi: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'Bằng cấp, Chứng chỉ hành nghề, Chứng chỉ chuyên môn, v.v.'
    },
    noi_cap: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    ngay_cap: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    ngay_het_han: {
        type: DataTypes.DATEONLY,
        allowNull: true,
        comment: 'NULL = Vô thời hạn'
    },
    file_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment: 'File scan chứng chỉ'
    },
    ghi_chu: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'chung_chi',
    timestamps: true,
    underscored: true
});

module.exports = ChungChi;
