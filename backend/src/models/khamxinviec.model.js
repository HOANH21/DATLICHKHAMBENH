const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const KhamXinViec = sequelize.define('KhamXinViec', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    dat_lich_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references: {
            model: 'dat_lich',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    benh_nhan_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'benh_nhan',
            key: 'id'
        },
        onDelete: 'CASCADE'
    },

    // Thông tin loại khám
    loai_kham: {
        type: DataTypes.STRING(255),
        allowNull: false,
        comment: 'Loại khám: tổng quát, lái xe, xuất khẩu lao động...'
    },

    // Thông tin công ty tuyển dụng
    cong_ty_tuyen_dung: {
        type: DataTypes.STRING(255),
        allowNull: false,
        comment: 'Tên công ty đang tuyển dụng'
    },
    vi_tri_ung_tuyen: {
        type: DataTypes.STRING(255),
        allowNull: false,
        comment: 'Vị trí/chức danh ứng tuyển'
    },
    dia_chi_cong_ty: {
        type: DataTypes.STRING(500),
        allowNull: true,
        defaultValue: '',
        comment: 'Địa chỉ công ty'
    },
    email_hr: {
        type: DataTypes.STRING(255),
        allowNull: true,
        defaultValue: '',
        comment: 'Email phòng nhân sự để gửi kết quả'
    },
    sdt_lien_he: {
        type: DataTypes.STRING(20),
        allowNull: true,
        defaultValue: '',
        comment: 'SĐT liên hệ của công ty/HR'
    },

    // Yêu cầu đặc biệt từ công ty
    yeu_cau_dac_biet: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: '',
        comment: 'Các yêu cầu đặc biệt: xét nghiệm ma túy, HIV, etc.'
    },

    // Kết quả khám (sau khi bác sĩ khám xong)
    ket_qua_kham: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: '',
        comment: 'Kết quả chi tiết từ bác sĩ'
    },
    dat_yeu_cau: {
        type: DataTypes.ENUM('Đạt', 'Không đạt', 'Chưa có kết quả'),
        defaultValue: 'Chưa có kết quả',
        allowNull: false,
        comment: 'Kết luận cuối cùng'
    },
    ghi_chu_bac_si: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: '',
        comment: 'Ghi chú của bác sĩ khám'
    },
    ly_do_khong_dat: {
        type: DataTypes.TEXT,
        allowNull: true,
        defaultValue: '',
        comment: 'Lý do không đạt (nếu có)'
    },

    // File đính kèm
    file_ket_qua: {
        type: DataTypes.STRING(500),
        allowNull: true,
        comment: 'Đường dẫn file PDF kết quả khám'
    },
    file_giay_kham_suc_khoe: {
        type: DataTypes.STRING(500),
        allowNull: true,
        comment: 'Đường dẫn giấy khám sức khỏe đã ký'
    },

    // Trạng thái gửi kết quả
    da_gui_email_hr: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        comment: 'Đã gửi email kết quả cho HR chưa'
    },
    ngay_gui_email: {
        type: DataTypes.DATE,
        allowNull: true,
        comment: 'Ngày giờ gửi email kết quả'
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
    tableName: 'kham_xin_viec',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        { fields: ['benh_nhan_id'] },
        { fields: ['dat_lich_id'] },
        { fields: ['cong_ty_tuyen_dung'] },
        { fields: ['dat_yeu_cau'] },
        { fields: ['created_at'] }
    ]
});

module.exports = KhamXinViec;
