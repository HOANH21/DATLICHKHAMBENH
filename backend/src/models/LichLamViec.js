const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const LichLamViec = sequelize.define('LichLamViec', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    bac_si_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'ID bác sĩ'
    },
    phong_kham_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID phòng khám'
    },
    ngay_lam_viec: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        comment: 'Ngày làm việc'
    },
    ca_lam_viec: {
        type: DataTypes.ENUM('Sáng', 'Chiều', 'Cả ngày'),
        defaultValue: 'Cả ngày',
        comment: 'Ca làm việc trong ngày'
    },
    gio_bat_dau: {
        type: DataTypes.TIME,
        allowNull: false,
        defaultValue: '08:00:00',
        comment: 'Giờ bắt đầu làm việc'
    },
    gio_ket_thuc: {
        type: DataTypes.TIME,
        allowNull: false,
        defaultValue: '17:00:00',
        comment: 'Giờ kết thúc làm việc'
    },
    phong_kham: {
        type: DataTypes.STRING(50),
        allowNull: true,
        comment: 'Tên phòng khám'
    },
    so_benh_nhan_toi_da: {
        type: DataTypes.INTEGER,
        allowNull: true,
        defaultValue: 20,
        comment: 'Số bệnh nhân tối đa trong ca'
    },
    trang_thai: {
        type: DataTypes.ENUM('Đang làm việc', 'Nghỉ phép', 'Nghỉ bệnh', 'Công tác', 'Đã hủy'),
        defaultValue: 'Đang làm việc',
        comment: 'Trạng thái làm việc'
    },
    ghi_chu: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Ghi chú'
    },
    ngay_tao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'lichlamviec',
    timestamps: false,
    indexes: [
        {
            unique: true,
            fields: ['bac_si_id', 'ngay_lam_viec'],
            name: 'unique_lich'
        }
    ]
});

module.exports = LichLamViec;
