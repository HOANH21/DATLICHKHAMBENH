const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ThanhToan = sequelize.define('ThanhToan', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ma_thanh_toan: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true
    },
    dat_lich_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    benh_nhan_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    tong_tien: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0
    },
    tien_kham: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    tien_thuoc: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    tien_dich_vu: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    giam_gia: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    bao_hiem_chi_tra: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    benh_nhan_tra: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    phuong_thuc_thanh_toan: {
        type: DataTypes.ENUM('Tiền mặt', 'Chuyển khoản', 'Thẻ', 'Ví điện tử', 'VNPay', 'MoMo', 'ZaloPay'),
        defaultValue: 'Tiền mặt'
    },
    loai_thanh_toan: {
        type: DataTypes.ENUM('Tại quầy', 'Online'),
        defaultValue: 'Tại quầy',
        comment: 'Phương thức thanh toán'
    },
    loai_dich_vu: {
        type: DataTypes.ENUM('Khám thường', 'Khám xin việc', 'Khám định kỳ'),
        defaultValue: 'Khám thường',
        comment: 'Loại dịch vụ'
    },
    payment_gateway: {
        type: DataTypes.STRING(50),
        allowNull: true,
        comment: 'Cổng thanh toán: VNPay, MoMo, ZaloPay'
    },
    transaction_id: {
        type: DataTypes.STRING(100),
        allowNull: true,
        comment: 'Mã giao dịch từ cổng thanh toán'
    },
    payment_metadata: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'Thông tin chi tiết từ VNPay/MoMo'
    },
    invoice_url: {
        type: DataTypes.STRING(500),
        allowNull: true,
        comment: 'Link hóa đơn điện tử'
    },
    kham_xin_viec_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID khám xin việc nếu có'
    },
    kham_dinh_ky_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID khám định kỳ nếu có'
    },
    trang_thai: {
        type: DataTypes.ENUM('Chưa thanh toán', 'Đã thanh toán', 'Hoàn tiền'),
        defaultValue: 'Chưa thanh toán'
    },
    ngay_thanh_toan: {
        type: DataTypes.DATE,
        allowNull: true
    },
    nguoi_thu: {
        type: DataTypes.INTEGER,
        allowNull: true,
        comment: 'ID nhân viên lễ tân'
    },
    ghi_chu: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    ngay_tao: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'thanhtoan',
    timestamps: false
});

module.exports = ThanhToan;
