const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const DeXuatTaiKham = sequelize.define('DeXuatTaiKham', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ho_so_benh_an_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'Liên kết với hồ sơ bệnh án gốc'
    },
    dat_lich_goc_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'Lịch khám gốc (lần khám trước)'
    },
    benh_nhan_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'ID bệnh nhân'
    },
    bac_si_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'ID bác sĩ đề xuất tái khám'
    },
    chuyen_khoa_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'Chuyên khoa tái khám'
    },
    ngay_de_xuat: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        comment: 'Ngày đề xuất tái khám (recommended date)'
    },
    khoang_thoi_gian: {
        type: DataTypes.STRING(50),
        allowNull: true,
        comment: 'VD: "7 ngày", "2 tuần", "1 tháng"'
    },
    ly_do_tai_kham: {
        type: DataTypes.TEXT,
        allowNull: false,
        comment: 'Lý do bác sĩ đề xuất tái khám'
    },
    chan_doan_lien_quan: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Chẩn đoán liên quan từ lần khám trước'
    },
    luu_y: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Lưu ý của bác sĩ cho lần tái khám'
    },
    muc_do_khan: {
        type: DataTypes.ENUM('Thấp', 'Trung bình', 'Cao', 'Khẩn cấp'),
        defaultValue: 'Trung bình',
        comment: 'Mức độ khẩn cấp của lần tái khám'
    },
    trang_thai: {
        type: DataTypes.ENUM('Đang chờ', 'Đã đặt lịch', 'Đã hoàn thành', 'Đã hủy'),
        defaultValue: 'Đang chờ',
        comment: 'Trạng thái của đề xuất tái khám'
    },
    dat_lich_tai_kham_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID của lịch tái khám (khi bệnh nhân đã đặt)'
    },
    ngay_tao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    ngay_cap_nhat: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    ghi_chu: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'dexuattaikham',
    timestamps: false,
    indexes: [
        {
            fields: ['benh_nhan_id']
        },
        {
            fields: ['bac_si_id']
        },
        {
            fields: ['trang_thai']
        },
        {
            fields: ['ngay_de_xuat']
        }
    ]
});

module.exports = DeXuatTaiKham;
