const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const VaiTro = sequelize.define('VaiTro', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ten_vai_tro: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    },
    mo_ta: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    ngay_tao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'vaitro',
    timestamps: false
});

module.exports = VaiTro;
