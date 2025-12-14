import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import chuyenKhoaApi from '@/api/chuyenKhoaApi';
import {
    Heart,
    Brain,
    Baby,
    Eye,
    Stethoscope,
    Activity,
    Bone,
    Ear,
    ArrowRight,
    Search,
    Loader2,
    Smile,
    Microscope,
    Users,
    Sparkles,
    Car,
    Building2,
    HeartPulse
} from 'lucide-react';

// Icon mapping for specialties
const iconMap: { [key: string]: any } = {
    '❤️': Heart,           // Tim Mạch
    '🧠': Brain,           // Thần Kinh
    '👶': Baby,            // Nhi Khoa (fallback)
    '😊': Smile,           // Nhi Khoa
    '👁️': Eye,             // Mắt
    '🦷': Stethoscope,     // Răng Hàm Mặt
    '🦴': Bone,            // Cơ Xương Khớp / Chấn Thương Chỉnh Hình
    '👂': Ear,             // Tai Mũi Họng
    '🩺': Activity,        // Khám Sức Khỏe Tổng Quát
    '🔬': Microscope,      // Ung Bướu
    '👥': Users,           // Y Học Gia Đình
    '💆': Sparkles,        // Da Liễu
    '🫀': HeartPulse,      // Gan Mật
    '⚕️': Stethoscope,     // Nội Tiết
    '👩‍⚕️': Activity,        // Phụ Khoa
    '🚗': Car,             // Giao Thông Vận Tải
    '🏥': Building2,       // Y Tế Công Cộng
};

const ChuyenKhoa = () => {
    const [chuyenKhoas, setChuyenKhoas] = useState<any[]>([]);
    const [filteredChuyenKhoas, setFilteredChuyenKhoas] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchKeyword, setSearchKeyword] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9; // 3 columns x 3 rows

    const fetchChuyenKhoa = async () => {
        try {
            setLoading(true);
            const response = await chuyenKhoaApi.layDanhSach();

            // Xử lý cả 2 trường hợp: response.data là array hoặc là object {success, data}
            let chuyenKhoaData = [];
            if (Array.isArray(response.data)) {
                chuyenKhoaData = response.data;
            } else if (response.data?.success && response.data?.data) {
                chuyenKhoaData = response.data.data;
            }

            setChuyenKhoas(chuyenKhoaData);
            setFilteredChuyenKhoas(chuyenKhoaData);
        } catch (error) {
            console.error('Lỗi khi tải danh sách chuyên khoa:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchChuyenKhoa();

        // Auto refresh mỗi 30 giây
        const interval = setInterval(() => {
            fetchChuyenKhoa();
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    // Refresh khi focus vào window
    useEffect(() => {
        const handleFocus = () => {
            console.log('Window focused - refreshing specialty list...');
            fetchChuyenKhoa();
        };

        window.addEventListener('focus', handleFocus);
        return () => window.removeEventListener('focus', handleFocus);
    }, []);

    useEffect(() => {
        // Lọc chuyên khoa khi tìm kiếm
        if (searchKeyword.trim() === '') {
            setFilteredChuyenKhoas(chuyenKhoas);
        } else {
            const filtered = chuyenKhoas.filter(ck =>
                ck.ten_chuyen_khoa.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                ck.mo_ta?.toLowerCase().includes(searchKeyword.toLowerCase())
            );
            setFilteredChuyenKhoas(filtered);
        }
        // Reset về trang 1 khi search thay đổi
        setCurrentPage(1);
    }, [searchKeyword, chuyenKhoas]);

    // Calculate pagination
    const totalPages = Math.ceil(filteredChuyenKhoas.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedChuyenKhoas = filteredChuyenKhoas.slice(startIndex, endIndex);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        // Scroll to top of the list
        window.scrollTo({ top: 500, behavior: 'smooth' });
    };

    return (
        <>
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[#90CAF9] via-white to-[#A5D6A7] py-16 px-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFB74D] opacity-10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#90CAF9] opacity-10 rounded-full blur-3xl"></div>

                <div className="container mx-auto max-w-6xl relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-[#424242] mb-4">
                        Các Chuyên Khoa
                    </h1>
                    <p className="text-lg text-[#757575]">
                        Khám và điều trị với các chuyên khoa hàng đầu
                    </p>
                </div>
            </section>

            {/* Search Section */}
            <section className="py-8 px-4 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                <div className="container mx-auto max-w-6xl">
                    <div className="relative max-w-2xl mx-auto">
                        <div className="flex items-center gap-2 bg-gray-50 rounded-full px-6 py-4 border-2 border-gray-200 focus-within:border-[#90CAF9] focus-within:ring-4 focus-within:ring-[#90CAF9] focus-within:ring-opacity-20 transition-all">
                            <Search className="text-[#757575]" size={20} />
                            <input
                                type="text"
                                value={searchKeyword}
                                onChange={(e) => setSearchKeyword(e.target.value)}
                                placeholder="Tìm kiếm chuyên khoa..."
                                className="flex-1 outline-none bg-transparent text-[#424242]"
                            />
                            {searchKeyword && (
                                <button
                                    onClick={() => setSearchKeyword('')}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Specialties Grid */}
            <section className="py-16 px-4 bg-[#F5F5F5]">
                <div className="container mx-auto max-w-6xl">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <Loader2 className="animate-spin text-[#90CAF9] mb-4" size={48} />
                            <p className="text-[#757575]">Đang tải danh sách chuyên khoa...</p>
                        </div>
                    ) : filteredChuyenKhoas.length === 0 ? (
                        <div className="text-center py-20">
                            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                                <Search className="text-[#757575]" size={40} />
                            </div>
                            <h3 className="text-xl font-semibold text-[#424242] mb-2">
                                Không tìm thấy chuyên khoa
                            </h3>
                            <p className="text-[#757575]">
                                {searchKeyword
                                    ? `Không có kết quả cho "${searchKeyword}"`
                                    : 'Chưa có dữ liệu chuyên khoa'
                                }
                            </p>
                            {searchKeyword && (
                                <button
                                    onClick={() => setSearchKeyword('')}
                                    className="mt-4 text-[#90CAF9] hover:text-[#64B5F6] font-medium"
                                >
                                    Xóa bộ lọc
                                </button>
                            )}
                        </div>
                    ) : (
                        <>
                            <div className="mb-8">
                                <p className="text-[#757575] text-lg">
                                    Tìm thấy <span className="font-semibold text-[#90CAF9]">{filteredChuyenKhoas.length}</span> chuyên khoa
                                    {searchKeyword && ` cho "${searchKeyword}"`}
                                    {totalPages > 1 && (
                                        <span className="ml-2">
                                            - Trang <span className="font-semibold text-[#90CAF9]">{currentPage}</span> / {totalPages}
                                        </span>
                                    )}
                                </p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {paginatedChuyenKhoas.map((chuyenKhoa, index) => {
                                    const IconComponent = iconMap[chuyenKhoa.icon] || Stethoscope;
                                    const colors = [
                                        { bg: 'from-[#E3F2FD] to-[#BBDEFB]', icon: 'text-[#1976D2]', iconBg: 'bg-[#1976D2]', hover: 'group-hover:bg-[#1976D2]' },
                                        { bg: 'from-[#F3E5F5] to-[#E1BEE7]', icon: 'text-[#7B1FA2]', iconBg: 'bg-[#7B1FA2]', hover: 'group-hover:bg-[#7B1FA2]' },
                                        { bg: 'from-[#E8F5E9] to-[#C8E6C9]', icon: 'text-[#388E3C]', iconBg: 'bg-[#388E3C]', hover: 'group-hover:bg-[#388E3C]' },
                                        { bg: 'from-[#FFF3E0] to-[#FFE0B2]', icon: 'text-[#F57C00]', iconBg: 'bg-[#F57C00]', hover: 'group-hover:bg-[#F57C00]' },
                                        { bg: 'from-[#FCE4EC] to-[#F8BBD0]', icon: 'text-[#C2185B]', iconBg: 'bg-[#C2185B]', hover: 'group-hover:bg-[#C2185B]' },
                                        { bg: 'from-[#E0F2F1] to-[#B2DFDB]', icon: 'text-[#00796B]', iconBg: 'bg-[#00796B]', hover: 'group-hover:bg-[#00796B]' },
                                    ];
                                    const color = colors[index % colors.length];

                                    return (
                                        <Link
                                            key={chuyenKhoa.id}
                                            to={`/chuyen-khoa/${chuyenKhoa.id}`}
                                            className="bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] hover:-translate-y-3 transition-all duration-500 group overflow-hidden"
                                        >
                                            {/* Gradient Header */}
                                            <div className={`h-32 bg-gradient-to-br ${color.bg} relative overflow-visible`}>
                                                {/* Decorative circles */}
                                                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white opacity-20 rounded-full group-hover:scale-150 transition-transform duration-700" />
                                                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white opacity-20 rounded-full group-hover:scale-150 transition-transform duration-700" />

                                                {/* Icon */}
                                                <div className="absolute bottom-0 left-6 transform translate-y-1/2">
                                                    <div className={`relative w-20 h-20 ${color.iconBg} bg-opacity-20 rounded-2xl flex items-center justify-center ${color.hover} group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg border-4 border-white`}>
                                                        <IconComponent className={`${color.icon} group-hover:text-white transition-colors duration-300`} size={36} />
                                                        {/* Glow effect */}
                                                        <div className={`absolute inset-0 ${color.iconBg} opacity-0 group-hover:opacity-30 blur-xl rounded-2xl transition-opacity duration-500`} />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="p-6 pt-14">
                                                {/* Title */}
                                                <h3 className={`text-xl font-bold text-[#424242] mb-3 line-clamp-2 h-14 group-hover:${color.icon} transition-colors duration-300`}>
                                                    {chuyenKhoa.ten_chuyen_khoa}
                                                </h3>

                                                {/* Description */}
                                                <p className="text-[#757575] mb-4 line-clamp-3 h-[72px] leading-relaxed text-sm">
                                                    {chuyenKhoa.mo_ta || 'Chuyên khoa chuyên nghiệp với đội ngũ bác sĩ giàu kinh nghiệm, trang thiết bị hiện đại'}
                                                </p>

                                                {/* Stats */}
                                                <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100">
                                                    <div className="flex items-center gap-1 text-sm text-[#757575]">
                                                        <Stethoscope size={14} className={color.icon} />
                                                        <span className="font-medium">10+ Bác sĩ</span>
                                                    </div>
                                                    <div className="flex items-center gap-1 text-sm text-[#757575]">
                                                        <Activity size={14} className={color.icon} />
                                                        <span className="font-medium">500+ Ca khám</span>
                                                    </div>
                                                </div>

                                                {/* Action Button */}
                                                <div className={`flex items-center justify-between ${color.icon} font-semibold group-hover:gap-3 transition-all`}>
                                                    <span>Xem chi tiết</span>
                                                    <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
                                                </div>

                                                {/* Status Badge */}
                                                {chuyenKhoa.trang_thai === 'active' && (
                                                    <div className="mt-4 inline-flex items-center gap-1.5 bg-gradient-to-r from-[#A5D6A7] to-[#81C784] text-white text-xs font-medium px-3 py-1.5 rounded-full shadow-sm">
                                                        <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                                                        Đang hoạt động
                                                    </div>
                                                )}
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex justify-center items-center gap-2 mt-12">
                                    {/* Previous Button */}
                                    <button
                                        onClick={() => handlePageChange(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${currentPage === 1
                                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                            : 'bg-white text-[#90CAF9] hover:bg-[#90CAF9] hover:text-white shadow-md hover:shadow-lg'
                                            }`}
                                    >
                                        <span>←</span>
                                        <span className="hidden sm:inline">Trước</span>
                                    </button>

                                    {/* Page Numbers */}
                                    <div className="flex gap-2">
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                                            // Show first page, last page, current page, and pages around current
                                            const showPage =
                                                page === 1 ||
                                                page === totalPages ||
                                                (page >= currentPage - 1 && page <= currentPage + 1);

                                            if (!showPage && page === currentPage - 2) {
                                                return (
                                                    <span key={page} className="px-3 py-2 text-gray-400">
                                                        ...
                                                    </span>
                                                );
                                            }

                                            if (!showPage && page === currentPage + 2) {
                                                return (
                                                    <span key={page} className="px-3 py-2 text-gray-400">
                                                        ...
                                                    </span>
                                                );
                                            }

                                            if (!showPage) return null;

                                            return (
                                                <button
                                                    key={page}
                                                    onClick={() => handlePageChange(page)}
                                                    className={`min-w-[40px] h-10 rounded-full font-medium transition-all ${currentPage === page
                                                        ? 'bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white shadow-lg scale-110'
                                                        : 'bg-white text-[#424242] hover:bg-[#E3F2FD] hover:text-[#90CAF9] shadow-md'
                                                        }`}
                                                >
                                                    {page}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Next Button */}
                                    <button
                                        onClick={() => handlePageChange(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${currentPage === totalPages
                                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                            : 'bg-white text-[#90CAF9] hover:bg-[#90CAF9] hover:text-white shadow-md hover:shadow-lg'
                                            }`}
                                    >
                                        <span className="hidden sm:inline">Sau</span>
                                        <span>→</span>
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4 bg-gradient-to-br from-[#90CAF9] to-[#A5D6A7] text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                </div>

                <div className="container mx-auto max-w-4xl text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Cần tư vấn về chuyên khoa?
                    </h2>
                    <p className="text-lg mb-8 opacity-90">
                        Liên hệ với chúng tôi để được tư vấn miễn phí về chuyên khoa phù hợp với tình trạng sức khỏe của bạn
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link
                            to="/dat-lich"
                            className="bg-white text-[#90CAF9] px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 hover:-translate-y-1 shadow-[0_8px_30px_rgba(0,0,0,0.15)]"
                        >
                            Đặt lịch khám
                        </Link>
                        <a
                            href="tel:19002115"
                            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#90CAF9] transition-all duration-300"
                        >
                            Gọi 1900 2115
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
};

export default ChuyenKhoa;
