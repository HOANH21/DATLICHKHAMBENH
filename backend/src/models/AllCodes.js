const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AllCodes = sequelize.define('AllCodes', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    key: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    type: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    value_vi: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    value_en: {
        type: DataTypes.STRING(255),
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
    tableName: 'allcodes',
    timestamps: false
});

module.exports = AllCodes;
