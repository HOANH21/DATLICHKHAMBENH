// Kiểm tra quyền theo vai trò
const checkRole = (roles) => {
    return (req, res, next) => {
        console.log('🔒 CheckRole - URL:', req.method, req.originalUrl);
        console.log('🔒 Vai trò người dùng:', req.nguoiDung?.vaiTro?.ten_vai_tro);
        console.log('🔒 Vai trò được phép:', roles);

        if (!req.nguoiDung || !req.nguoiDung.vaiTro) {
            console.log('❌ Không có nguoiDung hoặc vaiTro');
            return res.status(403).json({
                success: false,
                message: 'Không có quyền truy cập'
            });
        }

        const userRole = req.nguoiDung.vaiTro.ten_vai_tro;

        // Chấp nhận cả array và single string
        const allowedRoles = Array.isArray(roles) ? roles : [roles];

        if (!allowedRoles.includes(userRole)) {
            console.log(`❌ Vai trò "${userRole}" không nằm trong danh sách cho phép:`, allowedRoles);

            // Map vai trò thành tên dễ hiểu
            const roleNames = allowedRoles.map(role => {
                const roleMap = {
                    'admin': 'Quản trị viên',
                    'Quản trị viên (Admin)': 'Quản trị viên',
                    'le_tan': 'Lễ tân',
                    'Lễ tân': 'Lễ tân',
                    'bac_si': 'Bác sĩ',
                    'Bác sĩ': 'Bác sĩ',
                    'truong_khoa': 'Trưởng khoa',
                    'Trưởng khoa': 'Trưởng khoa'
                };
                return roleMap[role] || role;
            });

            return res.status(403).json({
                success: false,
                message: `Chỉ ${roleNames.join(' hoặc ')} mới có quyền thực hiện chức năng này`
            });
        }

        console.log('✅ CheckRole - PASS');
        next();
    };
};

// Kiểm tra quyền bệnh nhân (chỉ được thao tác với dữ liệu của mình)
const checkBenhNhan = async (req, res, next) => {
    console.log('🏥 CheckBenhNhan - URL:', req.method, req.originalUrl);
    console.log('   NguoiDung:', req.nguoiDung?.ho_ten);
    console.log('   BenhNhan object:', req.nguoiDung?.benhNhan ? 'CÓ' : 'KHÔNG CÓ');

    const { benhNhan } = req.nguoiDung;

    if (!benhNhan) {
        console.error('❌ KHÔNG TÌM THẤY BENHNHAN');
        console.error('   Full nguoiDung:', JSON.stringify(req.nguoiDung, null, 2));
        return res.status(403).json({
            success: false,
            message: 'Tài khoản không phải là bệnh nhân hoặc chưa được kích hoạt đầy đủ'
        });
    }

    console.log('   ✅ BenhNhan ID:', benhNhan.id);
    req.benhNhanId = benhNhan.id;
    next();
};

// Kiểm tra quyền bác sĩ
const checkBacSi = async (req, res, next) => {
    const { bacSi } = req.nguoiDung;

    if (!bacSi) {
        return res.status(403).json({
            success: false,
            message: 'Tài khoản không phải là bác sĩ'
        });
    }

    req.bacSiId = bacSi.id;
    next();
};

module.exports = {
    checkRole,
    checkBenhNhan,
    checkBacSi
};
