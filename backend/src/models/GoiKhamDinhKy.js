const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const GoiKhamDinhKy = sequelize.define('GoiKhamDinhKy', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ten_goi: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    mo_ta: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    loai_kham: {
        type: DataTypes.ENUM(
            'Khám sức khỏe tổng quát',
            'Khám tim mạch định kỳ',
            'Khám tiểu đường định kỳ',
            'Khám gan mật định kỳ',
            'Khám phụ khoa định kỳ',
            'Khám nhi định kỳ',
            'Khám mắt định kỳ',
            'Khám răng định kỳ',
            'Khám da liễu định kỳ',
            'Khám xương khớp định kỳ',
            'Khám ung thư định kỳ'
        ),
        allowNull: false
    },
    gia_goi: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    chu_ky_mac_dinh: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'Chu kỳ mặc định (tháng)'
    },
    danh_sach_dich_vu: {
        type: DataTypes.JSON,
        allowNull: true,
        comment: 'Danh sách ID dịch vụ trong gói'
    },
    trang_thai: {
        type: DataTypes.ENUM('Hoạt động', 'Ngừng hoạt động'),
        defaultValue: 'Hoạt động'
    },
    chuyen_khoa_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'chuyenkhoa',
            key: 'id'
        }
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        field: 'created_at'
    },
    updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
        field: 'updated_at'
    }
}, {
    tableName: 'goi_kham_dinh_ky',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = GoiKhamDinhKy;
