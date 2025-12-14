module.exports = {
    up: async (queryInterface, Sequelize) => {
        // Thêm cột thoi_gian_check_in vào bảng datlich
        await queryInterface.addColumn('datlich', 'thoi_gian_check_in', {
            type: Sequelize.DATE,
            allowNull: true,
            defaultValue: null,
            comment: 'Thời gian bệnh nhân check-in tại lễ tân'
        });

        console.log('✅ Đã thêm cột thoi_gian_check_in vào bảng datlich');
    },

    down: async (queryInterface, Sequelize) => {
        // Xóa cột thoi_gian_check_in
        await queryInterface.removeColumn('datlich', 'thoi_gian_check_in');
        console.log('✅ Đã xóa cột thoi_gian_check_in khỏi bảng datlich');
    }
};
