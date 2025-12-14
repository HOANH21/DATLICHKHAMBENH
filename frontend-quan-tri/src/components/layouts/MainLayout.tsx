import { Outlet, Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    Calendar,
    FileText,
    CreditCard,
    Settings,
    LogOut,
    Menu,
    X,
    UserCog,
    Stethoscope,
    ClipboardList,
    BarChart3,
    UserPlus,
    Building2,
    MessageSquare,
    Shield,
    Activity,
    User,
    RefreshCw
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import leTanApi from '@/api/leTanApi';

const MainLayout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { user, logout } = useAuth();
    const location = useLocation();
    const [lichChoXacNhan, setLichChoXacNhan] = useState(0);

    // Fetch số lượng lịch chờ xác nhận cho lễ tân
    useEffect(() => {
        const fetchLichChoXacNhan = async () => {
            if (user?.vai_tro === 'Lễ tân') {
                try {
                    const response = await leTanApi.getDashboard();
                    const count = response.data.lichChoXacNhan || 0;
                    console.log('🔔 Số lịch chờ xác nhận:', count);
                    setLichChoXacNhan(count);
                } catch (error) {
                    console.error('❌ Lỗi khi tải số lượng lịch chờ:', error);
                }
            }
        };

        fetchLichChoXacNhan();

        // Auto-refresh mỗi 30 giây
        const interval = setInterval(fetchLichChoXacNhan, 30000);
        return () => clearInterval(interval);
    }, [user]);

    // Menu items theo vai trò
    const getMenuItems = () => {
        const role = user?.vai_tro;

        // Menu riêng cho Lễ tân
        if (role === 'Lễ tân') {
            return [
                { path: '/le-tan/dashboard', label: 'Dashboard', icon: LayoutDashboard },
                { path: '/le-tan/lich-kham', label: 'Quản lý lịch khám', icon: Calendar },
                { path: '/le-tan/qr-checkin', label: '📱 Quét QR Check-in', icon: Users }, // ✅ Thêm menu QR check-in
                { path: '/le-tan/benh-nhan', label: 'Danh sách bệnh nhân', icon: Users }, // ✅ Thêm menu bệnh nhân
                { path: '/le-tan/hoa-don', label: 'Hóa đơn & doanh thu', icon: FileText },
                { path: '/le-tan/thanh-toan', label: 'Thanh toán dịch vụ', icon: CreditCard },
                { path: '/le-tan/tai-khoan', label: 'Tài khoản cá nhân', icon: Settings },
            ];
        }

        // Menu riêng cho Bác sĩ
        if (role === 'Bác sĩ') {
            return [
                { path: '/bac-si/lich-lam-viec', label: 'Lịch làm việc', icon: Calendar },
                { path: '/bac-si/benh-nhan', label: 'Xem hồ sơ bệnh nhân', icon: Users },
                { path: '/bac-si/de-xuat-tai-kham', label: 'Đề xuất tái khám', icon: RefreshCw },
                { path: '/bac-si/thong-ke', label: 'Xem thống kê cá nhân', icon: BarChart3 },
                { path: '/bac-si/tai-khoan', label: 'Quản lý tài khoản cá nhân', icon: Settings },
            ];
        }

        // Menu chung cho vai trò khác
        const allMenuItems = [
            // Dashboard - Admin chuyên dụng
            { path: '/quan-tri/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Quản trị viên (Admin)'] },
            { path: '/quan-tri/nguoi-dung', label: 'Quản lý người dùng', icon: Users, roles: ['Quản trị viên (Admin)'] },
            { path: '/quan-tri/phan-quyen', label: 'Quản lý phân quyền', icon: Shield, roles: ['Quản trị viên (Admin)'] },
            { path: '/quan-tri/cai-dat', label: 'Cài đặt hệ thống', icon: Settings, roles: ['Quản trị viên (Admin)'] },
            { path: '/quan-tri/nhat-ky', label: 'Nhật ký hoạt động', icon: Activity, roles: ['Quản trị viên (Admin)'] },
            { path: '/quan-tri/tai-khoan', label: 'Tài khoản cá nhân', icon: User, roles: ['Quản trị viên (Admin)'] },

            // Dashboard vai trò khác (không có Phòng nhân sự vì có dashboard riêng)
            { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Bác sĩ', 'Trưởng khoa'] },

            // Bác sĩ
            { path: '/bac-si/lich-lam-viec', label: 'Lịch làm việc', icon: Calendar, roles: ['Bác sĩ'] },
            { path: '/bac-si/benh-nhan', label: 'Bệnh nhân', icon: Users, roles: ['Bác sĩ'] },
            { path: '/bac-si/ke-don', label: 'Kê đơn thuốc', icon: ClipboardList, roles: ['Bác sĩ'] },

            // Trưởng khoa
            { path: '/truong-khoa/bac-si', label: 'Quản lý bác sĩ', icon: Stethoscope, roles: ['Trưởng khoa'] },
            { path: '/truong-khoa/chuyen-khoa', label: 'Chuyên khoa của tôi', icon: Building2, roles: ['Trưởng khoa'] },
            { path: '/truong-khoa/tat-ca-chuyen-khoa', label: 'Tất cả chuyên khoa', icon: Building2, roles: ['Trưởng khoa'] },
            { path: '/truong-khoa/dich-vu', label: 'Dịch vụ', icon: ClipboardList, roles: ['Trưởng khoa'] },
            { path: '/truong-khoa/bao-cao', label: 'Báo cáo & Thống kê', icon: BarChart3, roles: ['Trưởng khoa'] },
            { path: '/truong-khoa/thong-tin-ca-nhan', label: 'Thông tin cá nhân', icon: User, roles: ['Trưởng khoa'] },

            // Phòng nhân sự
            { path: '/nhan-su/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Phòng nhân sự'] },
            { path: '/nhan-su/nhan-vien', label: 'Quản lý nhân viên', icon: Users, roles: ['Phòng nhân sự'] },
            { path: '/nhan-su/ho-so-chung-chi', label: 'Hồ sơ & Chứng chỉ', icon: FileText, roles: ['Phòng nhân sự'] },
            { path: '/nhan-su/lich-lam-viec', label: 'Lịch làm việc', icon: Calendar, roles: ['Phòng nhân sự'] },

            { path: '/nhan-su/khen-thuong-ky-luat', label: 'Khen thưởng - Kỷ luật', icon: Shield, roles: ['Phòng nhân sự'] },
            { path: '/nhan-su/thong-tin-ca-nhan', label: 'Thông tin cá nhân', icon: User, roles: ['Phòng nhân sự'] },

            // Ban giám đốc
            { path: '/giam-doc/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['Ban giám đốc'] },
            { path: '/giam-doc/bao-cao', label: 'Báo cáo tài chính', icon: BarChart3, roles: ['Ban giám đốc'] },
            { path: '/giam-doc/thong-ke', label: 'Thống kê hoạt động', icon: Activity, roles: ['Ban giám đốc'] },
            { path: '/giam-doc/thong-tin-ca-nhan', label: 'Thông tin cá nhân', icon: User, roles: ['Ban giám đốc'] },
        ];

        // Lọc menu theo vai trò
        return allMenuItems.filter(item => item.roles.includes(role || ''));
    };

    const menuItems = getMenuItems();

    const getRoleBadgeColor = (roleId: number) => {
        const colors: { [key: number]: string } = {
            2: 'bg-green-100 text-green-800',      // Bác sĩ
            3: 'bg-orange-100 text-orange-800',    // Lễ tân
            4: 'bg-blue-100 text-blue-800',        // Admin
            5: 'bg-purple-100 text-purple-800',    // Trưởng khoa
            6: 'bg-pink-100 text-pink-800',        // Nhân sự
            8: 'bg-red-100 text-red-800',          // Ban giám đốc
        };
        return colors[roleId] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-40 border-b border-gray-200">
                <div className="px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
                        >
                            {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>

                        <div className="flex items-center gap-3">
                            <div className="text-3xl">🏥</div>
                            <div>
                                <h1 className="text-xl font-bold text-blue-700">Bệnh viện Bình Dương</h1>
                                <p className="text-xs text-gray-500">Hệ thống quản trị</p>
                            </div>
                        </div>
                    </div>

                    {user && (
                        <div className="flex items-center gap-4">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-medium text-gray-800">{user.ho_ten}</p>
                                <span className={`text-xs px-2 py-1 rounded-full ${getRoleBadgeColor(user.vai_tro_id)}`}>
                                    {user.vai_tro}
                                </span>
                            </div>
                            <button
                                onClick={logout}
                                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition"
                            >
                                <LogOut size={18} />
                                <span className="hidden sm:inline">Đăng xuất</span>
                            </button>
                        </div>
                    )}
                </div>
            </header>

            <div className="flex">
                {/* Sidebar */}
                <aside
                    className={`
                        fixed lg:static inset-y-0 left-0 z-30
                        w-64 bg-white shadow-lg transform transition-transform duration-200
                        lg:translate-x-0 border-r border-gray-200
                        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                        top-[65px] lg:top-0
                    `}
                >
                    <nav className="p-4 space-y-1 h-full overflow-y-auto">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = location.pathname === item.path;
                            const isLichKham = item.path === '/le-tan/lich-kham';
                            const hasNewAppointments = isLichKham && lichChoXacNhan > 0;

                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setIsSidebarOpen(false)}
                                    className={`
                                        flex items-center gap-3 px-4 py-3 rounded-lg transition relative
                                        ${isActive
                                            ? 'bg-blue-50 text-blue-700 font-medium'
                                            : hasNewAppointments
                                                ? 'text-gray-700 hover:bg-orange-50 bg-orange-50/30 animate-pulse'
                                                : 'text-gray-700 hover:bg-gray-100'
                                        }
                                    `}
                                >
                                    <Icon size={20} />
                                    <span className="flex-1">{item.label}</span>

                                    {/* Badge số lượng lịch chờ xác nhận */}
                                    {hasNewAppointments && (
                                        <span className="ml-auto bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full min-w-[24px] text-center animate-bounce">
                                            {lichChoXacNhan}
                                        </span>
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </aside>

                {/* Main content */}
                <main className="flex-1 p-6 lg:p-8 max-w-full overflow-x-hidden">
                    <Outlet />
                </main>
            </div>

            {/* Overlay for mobile */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
        </div>
    );
};

export default MainLayout;
