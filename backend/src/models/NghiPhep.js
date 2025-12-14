const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const NghiPhep = sequelize.define('NghiPhep', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nguoi_dung_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'nguoidung',
            key: 'id'
        }
    },
    loai_nghi: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: 'Nghỉ phép năm, Nghỉ ốm, Nghỉ việc riêng, v.v.'
    },
    tu_ngay: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    den_ngay: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    so_ngay: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    ly_do: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    trang_thai: {
        type: DataTypes.ENUM('Chờ duyệt', 'Đã duyệt', 'Từ chối'),
        allowNull: false,
        defaultValue: 'Chờ duyệt'
    },
    nguoi_duyet_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: {
            model: 'nguoidung',
            key: 'id'
        }
    },
    ngay_duyet: {
        type: DataTypes.DATE,
        allowNull: true
    },
    ly_do_tu_choi: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    file_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
        comment: 'File đơn nghỉ phép hoặc giấy chứng nhận'
    }
}, {
    tableName: 'nghi_phep',
    timestamps: true,
    underscored: true
});

module.exports = NghiPhep;
