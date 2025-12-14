/**
 * Migration: Thêm trường CCCD vào bảng nguoidung và quan_he vào bảng benhnhan
 * Ngày tạo: 2025-11-03
 */

module.exports = {
    up: async (queryInterface, Sequelize) => {
        // Thêm cột cccd vào bảng nguoidung
        await queryInterface.addColumn('nguoidung', 'cccd', {
            type: Sequelize.STRING(12),
            allowNull: true,
            comment: 'Số căn cước công dân',
            after: 'dia_chi'
        });

        // Thêm cột quan_he vào bảng benhnhan (quan hệ của người liên hệ khẩn cấp với bệnh nhân)
        await queryInterface.addColumn('benhnhan', 'quan_he_nguoi_lien_he', {
            type: Sequelize.STRING(50),
            allowNull: true,
            comment: 'Quan hệ của người liên hệ khẩn cấp với bệnh nhân',
            after: 'sdt_lien_he_khan_cap'
        });

        console.log('✅ Migration completed: Đã thêm cột cccd và quan_he_nguoi_lien_he');
    },

    down: async (queryInterface, Sequelize) => {
        // Rollback: Xóa các cột đã thêm
        await queryInterface.removeColumn('nguoidung', 'cccd');
        await queryInterface.removeColumn('benhnhan', 'quan_he_nguoi_lien_he');

        console.log('✅ Rollback completed: Đã xóa cột cccd và quan_he_nguoi_lien_he');
    }
};
