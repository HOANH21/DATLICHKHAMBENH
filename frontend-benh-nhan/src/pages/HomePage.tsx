import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useState, useEffect } from 'react';
import chuyenKhoaApi from '@/api/chuyenKhoaApi';
import bacSiApi from '@/api/bacSiApi';
import {
    Calendar,
    Heart,
    Baby,
    Eye,
    Stethoscope,
    Activity,
    Clock,
    Users,
    Shield,
    Award,
    ArrowRight,
    CheckCircle,
    Star,
    Search,
    Phone,
    Mail,
    MapPin,
    Sparkles,
    Zap,
    TrendingUp
} from 'lucide-react';

// Icon mapping for specialties
const iconMap: { [key: string]: any } = {
    '❤️': Heart,
    '🧠': Activity,
    '👶': Baby,
    '👁️': Eye,
    '🦷': Stethoscope,
    '🦴': Activity,
    '👂': Activity,
    '🩺': Activity,
};

const HomePage = () => {
    const { isAuthenticated } = useAuth();
    const navigate = useNavigate();
    const [chuyenKhoas, setChuyenKhoas] = useState<any[]>([]);
    const [bacSis, setBacSis] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchKeyword, setSearchKeyword] = useState('');

    // Fetch data
    const fetchChuyenKhoa = async () => {
        try {
            const response: any = await chuyenKhoaApi.layDanhSach();
            let chuyenKhoaData = [];
            if (response?.success && Array.isArray(response.data)) {
                chuyenKhoaData = response.data.slice(0, 6);
            } else if (Array.isArray(response)) {
                chuyenKhoaData = response.slice(0, 6);
            }
            setChuyenKhoas(chuyenKhoaData);
        } catch (error) {
            console.error('Error fetching specialties:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchBacSi = async () => {
        try {
            const response: any = await bacSiApi.layDanhSach();
            let bacSiData = [];
            if (response?.success && Array.isArray(response.data)) {
                bacSiData = response.data.slice(0, 4);
            } else if (Array.isArray(response)) {
                bacSiData = response.slice(0, 4);
            }
            console.log('=== FETCHED DOCTORS ===', bacSiData);
            setBacSis(bacSiData);
        } catch (error) {
            console.error('Error fetching doctors:', error);
        }
    };

    useEffect(() => {
        fetchChuyenKhoa();
        fetchBacSi();
    }, []);

    const handleSearch = () => {
        if (searchKeyword.trim()) {
            navigate(`/bac-si?search=${encodeURIComponent(searchKeyword)}`);
        }
    };

    const benefits = [
        {
            icon: Clock,
            title: 'Đặt lịch nhanh chóng',
            description: 'Chỉ 2 phút để hoàn tất đặt lịch khám',
            color: 'from-primary-cyan to-primary-teal'
        },
        {
            icon: Shield,
            title: 'An toàn & bảo mật',
            description: 'Thông tin được mã hóa và bảo vệ tuyệt đối',
            color: 'from-primary-400 to-primary-600'
        },
        {
            icon: Award,
            title: 'Bác sĩ chất lượng',
            description: 'Đội ngũ bác sĩ giàu kinh nghiệm và tận tâm',
            color: 'from-primary-500 to-secondary-500'
        },
        {
            icon: TrendingUp,
            title: 'Tiết kiệm thời gian',
            description: 'Không phải chờ đợi, xác nhận ngay lập tức',
            color: 'from-secondary-400 to-primary-500'
        },
    ];

    return (
        <div className="bg-[#F5F5F5]">
            {/* Hero Section - Cyan-Teal Gradient */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#A8E6CF] via-white to-[#7DD3C0] py-20 md:py-32 px-4">
                {/* Decorative Elements */}
                <div className="absolute top-10 right-10 w-64 h-64 bg-[#6DD5ED] opacity-10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#2193B0] opacity-10 rounded-full blur-3xl"></div>

                <div className="container mx-auto max-w-6xl relative z-10">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-2 bg-white bg-opacity-80 px-5 py-2 rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                                <Sparkles className="text-primary-500" size={20} />
                                <span className="text-sm font-medium text-[#424242]">Hệ thống đặt lịch khám #1 Việt Nam</span>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-bold text-[#424242] leading-tight">
                                Bệnh viện Bình Dương{' '}
                                <span className="bg-gradient-to-r from-[#6DD5ED] to-[#2193B0] bg-clip-text text-transparent">chăm sóc sức khỏe</span> của bạn
                            </h1>

                            <p className="text-lg text-[#757575] leading-relaxed">
                                Đặt lịch khám bệnh trực tuyến nhanh chóng, kết nối với đội ngũ bác sĩ
                                chuyên môn cao, trải nghiệm dịch vụ y tế hiện đại và tận tâm.
                            </p>

                            {/* Search Bar */}
                            <div className="bg-white p-2 rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.12)] flex items-center gap-3 max-w-lg">
                                <Search className="text-[#757575] ml-4" size={20} />
                                <input
                                    type="text"
                                    value={searchKeyword}
                                    onChange={(e) => setSearchKeyword(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                    placeholder="Tìm bác sĩ, chuyên khoa..."
                                    className="flex-1 outline-none text-[#424242] placeholder-[#757575]"
                                />
                                <button
                                    onClick={handleSearch}
                                    className="bg-gradient-to-r from-[#6DD5ED] to-[#2193B0] text-white px-8 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300 shadow-cyan-lg hover:scale-105"
                                >
                                    Tìm kiếm
                                </button>
                            </div>

                            {/* Quick Stats */}
                            <div className="flex flex-wrap gap-6 pt-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                                        <CheckCircle className="text-primary-600" size={24} />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-[#424242]">200+</div>
                                        <div className="text-sm text-[#757575]">Bác sĩ</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center">
                                        <Users className="text-secondary-600" size={24} />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-[#424242]">50K+</div>
                                        <div className="text-sm text-[#757575]">Bệnh nhân</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-primary-200 rounded-full flex items-center justify-center">
                                        <Star className="text-primary-700" size={24} />
                                    </div>
                                    <div>
                                        <div className="text-2xl font-bold text-[#424242]">4.9/5</div>
                                        <div className="text-sm text-[#757575]">Đánh giá</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Illustration */}
                        <div className="hidden md:block relative">
                            <div className="bg-white bg-opacity-60 backdrop-blur-sm rounded-3xl p-8 shadow-[0_12px_40px_rgba(0,0,0,0.12)]">
                                <div className="aspect-square bg-gradient-to-br from-[#7DD3C0] to-[#2193B0] rounded-3xl flex items-center justify-center">
                                    <Heart className="text-white" size={120} />
                                </div>
                            </div>
                            {/* Floating cards */}
                            <div className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] animate-bounce">
                                <div className="flex items-center gap-2">
                                    <div className="w-10 h-10 bg-[#A5D6A7] rounded-full flex items-center justify-center">
                                        <CheckCircle className="text-white" size={20} />
                                    </div>
                                    <div>
                                        <div className="text-xs text-[#757575]">Hôm nay</div>
                                        <div className="font-semibold text-[#424242]">24 lịch hẹn</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-16 md:py-24 px-4 bg-white">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#424242] mb-4">
                            Ưu điểm của Bệnh viện Bình Dương
                        </h2>
                        <p className="text-[#757575] text-lg max-w-2xl mx-auto">
                            Trải nghiệm đặt lịch khám bệnh hiện đại, tiện lợi và an toàn cùng đội ngũ y bác sĩ chuyên nghiệp
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 text-center group hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300"
                            >
                                <div className={`w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:rotate-6 transition-all duration-300`}>
                                    <benefit.icon className="text-white" size={32} />
                                </div>
                                <h3 className="text-xl font-semibold text-[#424242] mb-3">
                                    {benefit.title}
                                </h3>
                                <p className="text-[#757575] leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specialties Section */}
            <section className="py-16 md:py-24 px-4 bg-[#F5F5F5]">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#424242] mb-4">
                            Chuyên khoa nổi bật
                        </h2>
                        <p className="text-[#757575] text-lg max-w-2xl mx-auto">
                            Đa dạng chuyên khoa với đội ngũ bác sĩ giàu kinh nghiệm
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {loading ? (
                            Array.from({ length: 6 }).map((_, i) => (
                                <div key={i} className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 animate-pulse">
                                    <div className="w-16 h-16 bg-gray-200 rounded-2xl mb-4"></div>
                                    <div className="h-6 bg-gray-200 rounded mb-2"></div>
                                    <div className="h-4 bg-gray-100 rounded"></div>
                                </div>
                            ))
                        ) : (
                            chuyenKhoas.map((chuyenKhoa, index) => {
                                const IconComponent = iconMap[chuyenKhoa.icon] || Stethoscope;
                                const colors = [
                                    'from-[#90CAF9] to-[#64B5F6]',
                                    'from-[#A5D6A7] to-[#81C784]',
                                    'from-[#FFB74D] to-[#FFA726]',
                                    'from-[#CE93D8] to-[#F48FB1]',
                                    'from-[#4DD0E1] to-[#26C6DA]',
                                    'from-[#EF9A9A] to-[#E57373]',
                                ];
                                return (
                                    <div
                                        key={chuyenKhoa.id}
                                        className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 group cursor-pointer hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300"
                                        onClick={() => navigate(`/chuyen-khoa/${chuyenKhoa.id}`)}
                                    >
                                        <div className={`w-16 h-16 bg-gradient-to-br ${colors[index % colors.length]} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-all duration-300`}>
                                            <IconComponent className="text-white" size={32} />
                                        </div>
                                        <h3 className="text-xl font-semibold text-[#424242] mb-3 group-hover:text-primary-teal transition-colors">
                                            {chuyenKhoa.ten_chuyen_khoa}
                                        </h3>
                                        <p className="text-[#757575] mb-4 line-clamp-2">
                                            {chuyenKhoa.mo_ta}
                                        </p>
                                        <div className="flex items-center gap-2 text-primary-teal font-medium group-hover:gap-3 transition-all">
                                            Xem chi tiết <ArrowRight size={16} />
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            to="/chuyen-khoa"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-primary-cyan to-primary-teal text-white px-8 py-4 rounded-full font-medium hover:from-primary-teal hover:to-primary-dark transition-all duration-300 shadow-[0_8px_20px_rgba(125,211,192,0.3)] hover:shadow-[0_12px_30px_rgba(125,211,192,0.4)] hover:scale-105"
                        >
                            Xem tất cả chuyên khoa
                            <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Doctors Section */}
            <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-[#F5F7FA] to-[#E3F2FD]">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md mb-6">
                            <Users className="text-primary-teal" size={24} />
                            <span className="text-primary-teal font-semibold">Đội ngũ chuyên gia</span>
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-[#212121] mb-4">
                            Đội ngũ bác sĩ hàng đầu
                        </h2>
                        <p className="text-[#757575] text-lg max-w-2xl mx-auto leading-relaxed">
                            Các bác sĩ giàu kinh nghiệm, tận tâm với nghề, luôn đặt sức khỏe bệnh nhân lên hàng đầu
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {bacSis.map((bacSi) => {
                            const hoTen = bacSi.ho_ten || bacSi.nguoiDung?.ho_ten || 'Chưa cập nhật';
                            const anhDaiDien = bacSi.anh_dai_dien;
                            const imageUrl = anhDaiDien
                                ? `http://localhost:5000${anhDaiDien}`
                                : null;

                            return (
                                <div
                                    key={bacSi.id}
                                    className="bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] overflow-hidden group cursor-pointer hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] hover:-translate-y-3 transition-all duration-500"
                                    onClick={() => navigate(`/bac-si/${bacSi.id}`)}
                                >
                                    {/* Avatar with blur background */}
                                    <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#90CAF9] to-[#A5D6A7]">
                                        {imageUrl ? (
                                            <>
                                                {/* Blurred background */}
                                                <div
                                                    className="absolute inset-0 bg-cover bg-center blur-xl scale-110"
                                                    style={{ backgroundImage: `url(${imageUrl})` }}
                                                />
                                                {/* Clear avatar */}
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <img
                                                        src={imageUrl}
                                                        alt={hoTen}
                                                        className="w-40 h-40 object-cover rounded-full border-4 border-white shadow-2xl relative z-10 group-hover:scale-105 transition-transform duration-500"
                                                        onError={(e) => {
                                                            console.log('Image load error:', imageUrl);
                                                            e.currentTarget.style.display = 'none';
                                                        }}
                                                    />
                                                </div>
                                            </>
                                        ) : (
                                            <div className="h-full flex items-center justify-center relative overflow-hidden">
                                                {/* Decorative circles */}
                                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white opacity-20 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                                                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white opacity-20 rounded-full group-hover:scale-150 transition-transform duration-700"></div>

                                                <div className="relative z-10 w-40 h-40 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white shadow-2xl group-hover:scale-105 transition-transform duration-500">
                                                    <Users className="text-white" size={64} />
                                                </div>
                                            </div>
                                        )}
                                    </div>                                    {/* Info */}
                                    <div className="p-6 text-center">
                                        <h3 className="text-xl font-bold text-[#212121] mb-2 group-hover:text-primary-teal transition-colors duration-300">
                                            {hoTen}
                                        </h3>
                                        <p className="text-[#757575] text-sm mb-4 flex items-center justify-center gap-2">
                                            <Stethoscope size={14} className="text-primary-teal" />
                                            {bacSi.chuyenKhoa?.ten_chuyen_khoa || 'Đa khoa'}
                                        </p>

                                        {/* Rating */}
                                        <div className="flex items-center justify-center gap-2 mb-6 pb-6 border-b border-gray-100">
                                            <div className="flex">
                                                {Array.from({ length: 5 }).map((_, i) => (
                                                    <Star key={i} className="text-[#FFB74D] fill-[#FFB74D]" size={16} />
                                                ))}
                                            </div>
                                            <span className="text-sm font-semibold text-[#424242]">5.0</span>
                                        </div>

                                        {/* CTA */}
                                        <div className="flex items-center justify-center gap-2 text-primary-teal font-semibold group-hover:gap-3 transition-all duration-300">
                                            <span>Xem chi tiết</span>
                                            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="text-center mt-16">
                        <Link
                            to="/bac-si"
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-primary-cyan to-primary-teal text-white px-10 py-5 rounded-full font-semibold hover:from-primary-teal hover:to-primary-dark transition-all duration-300 shadow-[0_12px_30px_rgba(125,211,192,0.4)] hover:shadow-[0_16px_40px_rgba(125,211,192,0.5)] hover:scale-105 text-lg"
                        >
                            <span>Xem tất cả bác sĩ</span>
                            <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-primary-light via-primary-50 to-primary-cyan relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                </div>

                <div className="container mx-auto max-w-4xl text-center relative z-10">
                    <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-3xl p-12 md:p-16 shadow-[0_12px_40px_rgba(0,0,0,0.12)]">
                        <Zap className="text-primary-teal mx-auto mb-6" size={48} />
                        <h2 className="text-3xl md:text-4xl font-bold text-[#424242] mb-6">
                            Sẵn sàng đặt lịch khám?
                        </h2>
                        <p className="text-lg text-[#757575] mb-8 max-w-2xl mx-auto leading-relaxed">
                            Chỉ với vài bước đơn giản, bạn có thể đặt lịch với bác sĩ chuyên khoa
                            uy tín ngay hôm nay. Chúng tôi luôn sẵn sàng chăm sóc sức khỏe của bạn.
                        </p>
                        {isAuthenticated ? (
                            <Link
                                to="/dat-lich"
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#6DD5ED] to-[#2193B0] text-white px-10 py-5 rounded-full text-lg font-semibold hover:shadow-2xl transition-all duration-300 shadow-cyan-lg hover:scale-105"
                            >
                                <Calendar size={24} />
                                Đặt lịch ngay
                            </Link>
                        ) : (
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link
                                    to="/dang-ky"
                                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#6DD5ED] to-[#2193B0] text-white px-10 py-5 rounded-full text-lg font-semibold hover:shadow-2xl transition-all duration-300 shadow-cyan-lg hover:scale-105"
                                >
                                    Đăng ký ngay
                                    <ArrowRight size={20} />
                                </Link>
                                <Link
                                    to="/dang-nhap"
                                    className="inline-flex items-center gap-2 bg-white text-primary-700 px-10 py-5 rounded-full text-lg font-semibold hover:bg-gray-50 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:scale-105 border-2 border-primary-200"
                                >
                                    Đăng nhập
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-16 md:py-24 px-4 bg-white">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 text-center hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-cyan to-primary-teal rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Phone className="text-white" size={28} />
                            </div>
                            <h3 className="text-lg font-semibold text-[#424242] mb-2">Hotline 24/7</h3>
                            <a href="tel:19002115" className="text-2xl font-bold text-primary-teal hover:text-primary-dark transition-colors">
                                1900 2115
                            </a>
                        </div>
                        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 text-center hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Mail className="text-white" size={28} />
                            </div>
                            <h3 className="text-lg font-semibold text-[#424242] mb-2">Email</h3>
                            <a href="mailto:contact@benhvienbinhduong.vn" className="text-lg text-primary-teal hover:text-primary-dark transition-colors">
                                contact@benhvienbinhduong.vn
                            </a>
                        </div>
                        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 text-center hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300">
                            <div className="w-16 h-16 bg-gradient-to-br from-secondary-400 to-secondary-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <MapPin className="text-white" size={28} />
                            </div>
                            <h3 className="text-lg font-semibold text-[#424242] mb-2">Địa chỉ</h3>
                            <p className="text-[#757575]">
                                13 Phạm Ngọc Thạch, Hiệp Thành, Thủ Dầu Một, Bình Dương
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
