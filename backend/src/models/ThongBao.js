const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ThongBao = sequelize.define('ThongBao', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ma_ticket: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    nguoi_dung_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    tieu_de: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    noi_dung: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    loai: {
        type: DataTypes.ENUM('Hệ thống', 'Đặt lịch', 'Khám bệnh', 'Thanh toán', 'Phản hồi', 'Khác'),
        defaultValue: 'Hệ thống'
    },
    loai_phan_hoi: {
        type: DataTypes.ENUM('Khiếu nại', 'Góp ý', 'Câu hỏi', 'Kỹ thuật'),
        allowNull: true
    },
    do_uu_tien: {
        type: DataTypes.ENUM('Thấp', 'Trung bình', 'Cao', 'Khẩn cấp'),
        defaultValue: 'Trung bình'
    },
    trang_thai_phan_hoi: {
        type: DataTypes.ENUM('Mới', 'Đang xử lý', 'Đã giải quyết', 'Đã đóng'),
        defaultValue: 'Mới'
    },
    noi_dung_tra_loi: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    nguoi_tra_loi_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    ngay_tra_loi: {
        type: DataTypes.DATE,
        allowNull: true
    },
    danh_gia: {
        type: DataTypes.INTEGER,
        allowNull: true,
        validate: {
            min: 1,
            max: 5
        }
    },
    nhan_xet_danh_gia: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    da_doc: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    lien_ket: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    ngay_tao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'thongbao',
    timestamps: false
});

module.exports = ThongBao;
