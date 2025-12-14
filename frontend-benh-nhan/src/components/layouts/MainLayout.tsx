import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import {
    Home,
    Calendar,
    FileText,
    CreditCard,
    User,
    LogOut,
    Menu,
    X,
    Users
} from 'lucide-react';
import { useState } from 'react';

const MainLayout = () => {
    const { user, logout, isAuthenticated } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();

    // Check if current route is public (no sidebar/header needed)
    const isPublicRoute = location.pathname === '/';

    const menuItems = [
        { path: '/dashboard', icon: Home, label: 'Trang chủ' },
        { path: '/dat-lich', icon: Calendar, label: 'Đặt lịch khám' },
        { path: '/lich-su-dat-lich', icon: FileText, label: 'Lịch sử đặt lịch' },
        { path: '/ho-so-benh-an', icon: FileText, label: 'Hồ sơ bệnh án' },
        { path: '/nguoi-than', icon: Users, label: 'Người thân' },
        { path: '/thanh-toan', icon: CreditCard, label: 'Thanh toán' },
        { path: '/thong-tin-ca-nhan', icon: User, label: 'Thông tin cá nhân' },
    ];

    // Render only Outlet for public routes (landing page has its own header/footer)
    if (isPublicRoute) {
        return <Outlet />;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-40">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        {isAuthenticated && (
                            <button
                                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                                className="lg:hidden text-gray-600 hover:text-gray-800"
                            >
                                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        )}
                        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary-teal hover:text-primary-dark transition-colors">
                            <Home size={24} />
                            <span className="hidden sm:inline">Bệnh viện Bình Dương</span>
                        </Link>
                    </div>

                    {isAuthenticated && user && (
                        <div className="flex items-center gap-4">
                            <Link
                                to="/thong-tin-ca-nhan"
                                className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary-teal transition-colors"
                            >
                                <User size={18} />
                                <span className="hidden md:inline">{user.ho_ten}</span>
                            </Link>
                            <button
                                onClick={logout}
                                className="flex items-center gap-2 text-red-600 hover:text-red-700 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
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
                {isAuthenticated && (
                    <aside
                        className={`
              fixed lg:static inset-y-0 left-0 z-30
              w-64 bg-white shadow-lg transform transition-transform duration-200 ease-in-out
              ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
              top-[73px] lg:top-0
            `}
                    >
                        <nav className="p-4 space-y-2">
                            {menuItems.map((item) => (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setIsSidebarOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-primary-50 hover:text-primary-teal transition-colors"
                                >
                                    <item.icon size={20} />
                                    <span>{item.label}</span>
                                </Link>
                            ))}
                        </nav>
                    </aside>
                )}

                {/* Main Content */}
                <main className="flex-1 p-6">
                    <Outlet />
                </main>
            </div>

            {/* Overlay for mobile sidebar */}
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
