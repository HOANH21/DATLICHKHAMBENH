const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const ChiSoSucKhoe = sequelize.define('ChiSoSucKhoe', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    kham_dinh_ky_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'kham_dinh_ky',
            key: 'id'
        },
        comment: 'ID chương trình khám định kỳ'
    },
    dat_lich_id: {
        type: DataTypes.INTEGER,
        references: {
            model: 'datlich',
            key: 'id'
        },
        comment: 'ID lịch khám (nếu có)'
    },
    ngay_do: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        comment: 'Ngày đo chỉ số'
    },
    chieu_cao: {
        type: DataTypes.DECIMAL(5, 2),
        comment: 'Chiều cao (cm)'
    },
    can_nang: {
        type: DataTypes.DECIMAL(5, 2),
        comment: 'Cân nặng (kg)'
    },
    bmi: {
        type: DataTypes.DECIMAL(5, 2),
        comment: 'Chỉ số BMI'
    },
    huyet_ap_tam_thu: {
        type: DataTypes.INTEGER,
        comment: 'Huyết áp tâm thu (mmHg)'
    },
    huyet_ap_tam_truong: {
        type: DataTypes.INTEGER,
        comment: 'Huyết áp tâm trương (mmHg)'
    },
    nhip_tim: {
        type: DataTypes.INTEGER,
        comment: 'Nhịp tim (bpm)'
    },
    duong_huyet: {
        type: DataTypes.DECIMAL(5, 2),
        comment: 'Đường huyết (mmol/L)'
    },
    cholesterol_tong: {
        type: DataTypes.DECIMAL(5, 2),
        comment: 'Cholesterol tổng (mmol/L)'
    },
    hdl: {
        type: DataTypes.DECIMAL(5, 2),
        comment: 'HDL cholesterol (mmol/L)'
    },
    ldl: {
        type: DataTypes.DECIMAL(5, 2),
        comment: 'LDL cholesterol (mmol/L)'
    },
    triglyceride: {
        type: DataTypes.DECIMAL(5, 2),
        comment: 'Triglyceride (mmol/L)'
    },
    chi_so_khac: {
        type: DataTypes.JSON,
        comment: 'Các chỉ số khác (JSON)'
    },
    ghi_chu_bac_si: {
        type: DataTypes.TEXT,
        comment: 'Ghi chú của bác sĩ'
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
    tableName: 'chi_so_suc_khoe',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            fields: ['kham_dinh_ky_id']
        },
        {
            fields: ['ngay_do']
        }
    ]
});

module.exports = ChiSoSucKhoe;
