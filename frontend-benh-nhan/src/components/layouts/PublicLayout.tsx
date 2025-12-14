import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Phone, User, LogOut, Calendar, Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';

const PublicLayout = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isActive = (path: string) => {
        return location.pathname === path || location.pathname.startsWith(path + '/');
    };

    return (
        <div className="min-h-screen bg-[#FAFBFC] font-sans">
            {/* PREMIUM MEDICAL HEADER */}
            <header className="bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)] sticky top-0 z-50 border-b border-[#F0F0F0]">
                <div className="container mx-auto px-8 py-4">
                    <div className="flex items-center justify-between gap-16">

                        {/* LEFT: Logo + Slogan */}
                        <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity duration-300 flex-shrink-0">
                            <div className="bg-gradient-to-br from-[#7DD3FC] to-[#A7F3D0] p-2.5 rounded-2xl shadow-sm">
                                <Heart className="text-white" size={32} strokeWidth={2.5} />
                            </div>
                            <div className="flex flex-col">
                                <h1 className="text-xl font-semibold text-[#2D3748] leading-tight tracking-tight">
                                    Bệnh viện Bình Dương
                                </h1>
                                <p className="text-xs text-[#718096] font-normal mt-0.5">Chăm sóc sức khỏe tận tâm</p>
                            </div>
                        </Link>

                        {/* CENTER: Navigation Menu */}
                        <nav className="hidden lg:flex items-center gap-10 flex-1 justify-center mr-8">
                            <Link
                                to="/"
                                className={`text-[15px] font-normal transition-all duration-200 relative pb-1 ${isActive('/') && location.pathname === '/'
                                    ? 'text-[#4FA8FF]'
                                    : 'text-[#444444] hover:text-[#4FA8FF]'
                                    }`}
                            >
                                Trang chủ
                                {isActive('/') && location.pathname === '/' && (
                                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#4FA8FF] rounded-full"></span>
                                )}
                            </Link>
                            <Link
                                to="/gioi-thieu"
                                className={`text-[15px] font-normal transition-all duration-200 relative pb-1 ${isActive('/gioi-thieu')
                                    ? 'text-[#4FA8FF]'
                                    : 'text-[#444444] hover:text-[#4FA8FF]'
                                    }`}
                            >
                                Giới thiệu
                                {isActive('/gioi-thieu') && (
                                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#4FA8FF] rounded-full"></span>
                                )}
                            </Link>
                            <Link
                                to="/chuyen-khoa"
                                className={`text-[15px] font-normal transition-all duration-200 relative pb-1 ${isActive('/chuyen-khoa')
                                    ? 'text-[#4FA8FF]'
                                    : 'text-[#444444] hover:text-[#4FA8FF]'
                                    }`}
                            >
                                Chuyên khoa
                                {isActive('/chuyen-khoa') && (
                                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#4FA8FF] rounded-full"></span>
                                )}
                            </Link>
                            <Link
                                to="/bac-si"
                                className={`text-[15px] font-normal transition-all duration-200 relative pb-1 ${isActive('/bac-si')
                                    ? 'text-[#4FA8FF]'
                                    : 'text-[#444444] hover:text-[#4FA8FF]'
                                    }`}
                            >
                                Bác sĩ
                                {isActive('/bac-si') && (
                                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#4FA8FF] rounded-full"></span>
                                )}
                            </Link>
                            <Link
                                to="/dich-vu"
                                className={`text-[15px] font-normal transition-all duration-200 relative pb-1 ${isActive('/dich-vu')
                                    ? 'text-[#4FA8FF]'
                                    : 'text-[#444444] hover:text-[#4FA8FF]'
                                    }`}
                            >
                                Dịch vụ
                                {isActive('/dich-vu') && (
                                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#4FA8FF] rounded-full"></span>
                                )}
                            </Link>
                        </nav>

                        {/* RIGHT: Hotline + CTA + User */}
                        <div className="flex items-center gap-3.5 flex-shrink-0">

                            {/* Hotline Capsule */}
                            <div className="hidden md:flex items-center gap-2.5 bg-gradient-to-r from-[#E0F2FE] to-[#D1FAE5] px-4 py-2 rounded-full border border-[#7DD3FC]/20">
                                <Phone size={16} className="text-[#0EA5E9]" strokeWidth={2.5} />
                                <span className="text-[15px] font-semibold text-[#0C4A6E]">1900 2115</span>
                            </div>

                            {/* CTA Đặt lịch */}
                            {isAuthenticated ? (
                                <Link
                                    to="/dat-lich"
                                    className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-[#FB923C] to-[#FDBA74] text-white px-5 py-2.5 rounded-full hover:shadow-[0_2px_8px_rgba(251,146,60,0.15)] transition-all duration-300 font-medium text-[15px]"
                                >
                                    <Calendar size={18} strokeWidth={2.5} />
                                    <span>Đặt lịch</span>
                                </Link>
                            ) : (
                                <Link
                                    to="/dang-ky"
                                    className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-[#FB923C] to-[#FDBA74] text-white px-5 py-2.5 rounded-full hover:shadow-[0_2px_8px_rgba(251,146,60,0.15)] transition-all duration-300 font-medium text-[15px]"
                                >
                                    <Calendar size={18} strokeWidth={2.5} />
                                    <span>Đặt lịch</span>
                                </Link>
                            )}

                            {/* User Chip / Auth Buttons */}
                            {isAuthenticated ? (
                                <>
                                    <Link
                                        to="/thong-tin-ca-nhan"
                                        className="hidden lg:flex items-center gap-2 bg-[#F1F5F9] text-[#445566] px-4 py-2 rounded-full hover:bg-[#E2E8F0] transition-all duration-200 border border-gray-200"
                                    >
                                        <User size={14} strokeWidth={2.5} />
                                        <span className="text-[13px] font-medium">{user?.ho_ten}</span>
                                    </Link>
                                    <button
                                        onClick={logout}
                                        className="hidden lg:flex items-center justify-center w-9 h-9 text-[#64748B] hover:text-[#EF4444] hover:bg-[#FEF2F2] rounded-full transition-all duration-200"
                                    >
                                        <LogOut size={18} strokeWidth={2.5} />
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        to="/dang-nhap"
                                        className="hidden lg:block text-[#444444] hover:text-[#4FA8FF] px-5 py-2 rounded-full hover:bg-[#F0F9FF] transition-all duration-200 text-[15px] font-normal"
                                    >
                                        Đăng nhập
                                    </Link>
                                    <Link
                                        to="/dang-ky"
                                        className="hidden lg:block bg-gradient-to-r from-[#4FA8FF] to-[#7DD3FC] text-white px-5 py-2 rounded-full hover:shadow-[0_2px_8px_rgba(79,168,255,0.15)] transition-all duration-300 text-[15px] font-medium"
                                    >
                                        Đăng ký
                                    </Link>
                                </>
                            )}

                            {/* Mobile Menu Toggle */}
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="lg:hidden p-2 rounded-xl hover:bg-[#F1F5F9] transition-all duration-200 text-[#64748B]"
                            >
                                {mobileMenuOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Menu Dropdown */}
                    {mobileMenuOpen && (
                        <div className="lg:hidden mt-4 pb-4 border-t border-gray-100 pt-4 space-y-2 animate-fadeIn">
                            <Link
                                to="/"
                                className={`block px-4 py-3 rounded-xl transition-all duration-200 text-[15px] font-medium ${isActive('/') && location.pathname === '/'
                                    ? 'bg-gradient-to-r from-[#E0F2FE] to-[#F0F9FF] text-[#4FA8FF]'
                                    : 'text-[#4A4A4A] hover:bg-[#F8FAFC]'
                                    }`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Trang chủ
                            </Link>
                            <Link
                                to="/gioi-thieu"
                                className={`block px-4 py-3 rounded-xl transition-all duration-200 text-[15px] font-medium ${isActive('/gioi-thieu')
                                    ? 'bg-gradient-to-r from-[#E0F2FE] to-[#F0F9FF] text-[#4FA8FF]'
                                    : 'text-[#4A4A4A] hover:bg-[#F8FAFC]'
                                    }`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Giới thiệu
                            </Link>
                            <Link
                                to="/chuyen-khoa"
                                className={`block px-4 py-3 rounded-xl transition-all duration-200 text-[15px] font-medium ${isActive('/chuyen-khoa')
                                    ? 'bg-gradient-to-r from-[#E0F2FE] to-[#F0F9FF] text-[#4FA8FF]'
                                    : 'text-[#4A4A4A] hover:bg-[#F8FAFC]'
                                    }`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Chuyên khoa
                            </Link>
                            <Link
                                to="/bac-si"
                                className={`block px-4 py-3 rounded-xl transition-all duration-200 text-[15px] font-medium ${isActive('/bac-si')
                                    ? 'bg-gradient-to-r from-[#E0F2FE] to-[#F0F9FF] text-[#4FA8FF]'
                                    : 'text-[#4A4A4A] hover:bg-[#F8FAFC]'
                                    }`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Bác sĩ
                            </Link>
                            <Link
                                to="/dich-vu"
                                className={`block px-4 py-3 rounded-xl transition-all duration-200 text-[15px] font-medium ${isActive('/dich-vu')
                                    ? 'bg-gradient-to-r from-[#E0F2FE] to-[#F0F9FF] text-[#4FA8FF]'
                                    : 'text-[#4A4A4A] hover:bg-[#F8FAFC]'
                                    }`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Dịch vụ
                            </Link>

                            {!isAuthenticated && (
                                <>
                                    <Link
                                        to="/dang-nhap"
                                        className="block mt-3 px-4 py-3 text-center bg-[#F0F9FF] text-[#4FA8FF] rounded-xl font-medium text-[15px] hover:bg-[#E0F2FE] transition-all duration-200"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Đăng nhập
                                    </Link>
                                    <Link
                                        to="/dang-ky"
                                        className="block px-4 py-3 text-center bg-gradient-to-r from-[#4FA8FF] to-[#7DD3FC] text-white rounded-xl font-medium text-[15px] shadow-sm"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Đăng ký
                                    </Link>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </header>

            <main>
                <Outlet />
            </main>

            <footer className="bg-gradient-to-br from-gray-800 to-gray-900 text-white py-16 md:py-24 px-4 mt-auto">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        <div className="lg:col-span-2">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="bg-gradient-to-br from-[#66BB6A] to-[#81C784] p-3 rounded-2xl">
                                    <Heart className="text-white" size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">Bệnh viện Bình Dương</h3>
                                    <p className="text-xs text-gray-400">Chăm sóc sức khỏe tận tâm</p>
                                </div>
                            </div>
                            <p className="text-gray-300 mb-6 leading-relaxed">
                                Hệ thống đặt lịch khám bệnh trực tuyến hiện đại, kết nối bạn với các bác sĩ chuyên khoa hàng đầu.
                                Chăm sóc sức khỏe của bạn là ưu tiên của chúng tôi.
                            </p>
                            <div className="flex items-center gap-3 bg-white bg-opacity-10 px-5 py-3 rounded-full inline-flex mb-6">
                                <Phone size={20} className="text-[#FFB74D]" />
                                <div>
                                    <p className="text-xs text-gray-400">Hotline 24/7</p>
                                    <p className="text-lg font-bold">1900 2115</p>
                                </div>
                            </div>

                            {/* Google Map */}
                            <div className="mt-6">
                                <h4 className="font-semibold text-sm mb-3 text-[#90CAF9]">📍 Vị trí bệnh viện</h4>
                                <div className="rounded-xl overflow-hidden border-2 border-gray-700">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.8547789892583!2d106.65478731533354!3d10.980959992205298!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3174d19d7b2f2c45%3A0x7e8f4b0e7b2f2c45!2s13%20Ph%E1%BA%A1m%20Ng%E1%BB%8Dc%20Th%E1%BA%A1ch%2C%20Hi%E1%BB%87p%20Th%C3%A0nh%2C%20Th%E1%BB%A7%20D%E1%BA%A7u%20M%E1%BB%99t%2C%20B%C3%ACnh%20D%C6%B0%C6%A1ng!5e0!3m2!1svi!2s!4v1234567890123!5m2!1svi!2s"
                                        width="100%"
                                        height="200"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Vị trí Bệnh viện Bình Dương"
                                    ></iframe>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold text-lg mb-6 text-[#66BB6A]">Liên kết nhanh</h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link to="/" className="text-gray-300 hover:text-[#66BB6A] transition-colors duration-300 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 bg-[#66BB6A] rounded-full"></span>
                                        Trang chủ
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/gioi-thieu" className="text-gray-300 hover:text-[#66BB6A] transition-colors duration-300 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 bg-[#66BB6A] rounded-full"></span>
                                        Giới thiệu
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/chuyen-khoa" className="text-gray-300 hover:text-[#66BB6A] transition-colors duration-300 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 bg-[#66BB6A] rounded-full"></span>
                                        Chuyên khoa
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/bac-si" className="text-gray-300 hover:text-[#66BB6A] transition-colors duration-300 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 bg-[#66BB6A] rounded-full"></span>
                                        Bác sĩ
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/dich-vu" className="text-gray-300 hover:text-[#FFB74D] transition-colors duration-300 flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 bg-[#FFB74D] rounded-full"></span>
                                        Dịch vụ
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="font-semibold text-lg mb-6 text-[#90CAF9]">Liên hệ</h3>
                            <ul className="space-y-4 text-gray-300 text-sm">
                                <li className="flex items-start gap-3">
                                    <span className="text-[#A5D6A7]">📍</span>
                                    <span>13 Phạm Ngọc Thạch, Hiệp Thành, Thủ Dầu Một, Bình Dương</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-[#A5D6A7]">✉️</span>
                                    <span>contact@benhvienbinhduong.vn</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-[#A5D6A7]">🕐</span>
                                    <span>Phục vụ 24/7</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-700 mt-12 pt-8 text-center">
                        <p className="text-gray-400 text-sm">
                            © 2025 <span className="text-[#90CAF9] font-semibold">Bệnh viện Bình Dương</span> - Hệ thống đặt lịch khám bệnh trực tuyến.
                            <span className="text-[#FFB74D]"> ❤️ </span> Made with care
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;
