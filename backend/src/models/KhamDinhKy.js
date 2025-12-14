const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const KhamDinhKy = sequelize.define('KhamDinhKy', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    benh_nhan_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'benhnhan',
            key: 'id'
        }
    },
    loai_kham_dinh_ky: {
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
    chu_ky: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: 'Chu kỳ khám (tháng): 1, 3, 6, 12'
    },
    ngay_bat_dau: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    ngay_ket_thuc: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    ngay_kham_tiep_theo: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    chuyen_khoa_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'chuyenkhoa',
            key: 'id'
        }
    },
    bac_si_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'bacsi',
            key: 'id'
        }
    },
    trang_thai: {
        type: DataTypes.ENUM('Đang hoạt động', 'Tạm dừng', 'Đã hoàn thành', 'Đã hủy'),
        defaultValue: 'Đang hoạt động'
    },
    so_lan_da_kham: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    ngay_kham_gan_nhat: {
        type: DataTypes.DATEONLY,
        allowNull: true
    },
    ghi_chu: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    ly_do_huy: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    goi_kham_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    gia_goi: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: true
    },
    nhan_thong_bao: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    nhan_email: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    nhan_sms: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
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
    tableName: 'kham_dinh_ky',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = KhamDinhKy;
