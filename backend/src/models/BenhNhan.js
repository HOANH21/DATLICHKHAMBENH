const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const BenhNhan = sequelize.define('BenhNhan', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nguoi_dung_id: {
        type: DataTypes.INTEGER,
        allowNull: true, // ✅ Cho phép NULL - dùng cho người thân không có tài khoản
        comment: 'ID người dùng - NULL nếu là người thân được đặt lịch'
    },
    ma_benh_nhan: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true
    },
    nhom_mau: {
        type: DataTypes.ENUM('A', 'B', 'AB', 'O', 'Không rõ'),
        defaultValue: 'Không rõ'
    },
    chieu_cao: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true
    },
    can_nang: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: true
    },
    tien_su_benh: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    di_ung: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    ghi_chu: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    nguoi_lien_he_khan_cap: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    sdt_lien_he_khan_cap: {
        type: DataTypes.STRING(15),
        allowNull: true
    },
    quan_he_nguoi_lien_he: {
        type: DataTypes.STRING(50),
        allowNull: true,
        comment: 'Quan hệ của người liên hệ khẩn cấp với bệnh nhân'
    },
    bao_hiem_y_te: {
        type: DataTypes.STRING(50),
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
    tableName: 'benhnhan',
    timestamps: false
});

module.exports = BenhNhan;
