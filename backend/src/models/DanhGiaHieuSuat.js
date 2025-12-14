const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const DanhGiaHieuSuat = sequelize.define('DanhGiaHieuSuat', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nguoi_dung_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'ID nhân viên được đánh giá'
    },
    ky_danh_gia: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'Kỳ đánh giá: Tháng X/2025, Quý X/2025, Cả năm 2025'
    },
    diem_chuyen_mon: {
        type: DataTypes.DECIMAL(3, 1),
        allowNull: false,
        comment: 'Điểm chuyên môn (0-10)'
    },
    diem_thai_do: {
        type: DataTypes.DECIMAL(3, 1),
        allowNull: false,
        comment: 'Điểm thái độ (0-10)'
    },
    diem_ky_luat: {
        type: DataTypes.DECIMAL(3, 1),
        allowNull: false,
        comment: 'Điểm kỷ luật (0-10)'
    },
    diem_dong_gop: {
        type: DataTypes.DECIMAL(3, 1),
        allowNull: false,
        comment: 'Điểm đóng góp (0-10)'
    },
    tong_diem: {
        type: DataTypes.DECIMAL(3, 2),
        allowNull: false,
        comment: 'Tổng điểm trung bình'
    },
    xep_loai: {
        type: DataTypes.STRING(50),
        allowNull: false,
        comment: 'Xuất sắc, Tốt, Khá, Trung bình, Yếu'
    },
    nhan_xet: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Nhận xét chi tiết'
    },
    nguoi_danh_gia_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'ID người thực hiện đánh giá'
    },
    ngay_danh_gia: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    ngay_tao: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    ngay_cap_nhat: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'danh_gia_hieu_suat',
    timestamps: false
});

module.exports = DanhGiaHieuSuat;
