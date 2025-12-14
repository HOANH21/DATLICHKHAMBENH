const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const GoiKhamXinViec = sequelize.define('GoiKhamXinViec', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ten_goi: {
        type: DataTypes.STRING(255),
        allowNull: false,
        comment: 'Tên gói khám: Gói khám tổng quát, Gói lái xe, etc.'
    },
    mo_ta: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Mô tả chi tiết gói khám'
    },
    gia_goi: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0,
        comment: 'Giá gói khám cố định'
    },
    yeu_cau_thanh_toan_truoc: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        comment: 'Bắt buộc thanh toán online trước'
    },
    mo_ta_gia: {
        type: DataTypes.TEXT,
        allowNull: true,
        comment: 'Mô tả chi tiết về giá và ưu đãi'
    },
    noi_dung_kham: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'Danh sách các hạng mục khám trong gói'
    },
    loai_hinh: {
        type: DataTypes.ENUM('Tổng quát', 'Lái xe', 'Xuất khẩu lao động', 'Khác'),
        defaultValue: 'Tổng quát',
        comment: 'Loại hình khám xin việc'
    },
    trang_thai: {
        type: DataTypes.ENUM('Hoạt động', 'Tạm dừng'),
        defaultValue: 'Hoạt động',
        comment: 'Trạng thái gói khám'
    },
    thu_tu_hien_thi: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        comment: 'Thứ tự hiển thị trên UI'
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'goi_kham_xin_viec',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        { fields: ['trang_thai'] },
        { fields: ['loai_hinh'] },
        { fields: ['thu_tu_hien_thi'] }
    ]
});

module.exports = GoiKhamXinViec;
