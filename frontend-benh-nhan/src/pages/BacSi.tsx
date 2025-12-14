import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import bacSiApi from '@/api/bacSiApi';
import chuyenKhoaApi from '@/api/chuyenKhoaApi';
import {
    Users,
    Search,
    Loader2,
    Star,
    Award,
    ArrowRight,
    Phone,
    Mail,
    MapPin,
    Filter,
    X,
    Eye,
    Calendar
} from 'lucide-react';

const BacSi = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const [bacSis, setBacSis] = useState<any[]>([]);
    const [filteredBacSis, setFilteredBacSis] = useState<any[]>([]);
    const [chuyenKhoas, setChuyenKhoas] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchKeyword, setSearchKeyword] = useState('');
    const [selectedChuyenKhoa, setSelectedChuyenKhoa] = useState<number | null>(null);
    const [showFilter, setShowFilter] = useState(false);

    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 9; // 3x3 grid

    const fetchData = async () => {
        try {
            setLoading(true);

            // Fetch doctors
            const bacSiResponse: any = await bacSiApi.layDanhSach();
            let bacSiData = [];
            if (bacSiResponse?.success && Array.isArray(bacSiResponse.data)) {
                bacSiData = bacSiResponse.data;
            } else if (Array.isArray(bacSiResponse)) {
                bacSiData = bacSiResponse;
            }

            // Fetch specialties
            const chuyenKhoaResponse: any = await chuyenKhoaApi.layDanhSach();
            let chuyenKhoaData = [];
            if (chuyenKhoaResponse?.success && Array.isArray(chuyenKhoaResponse.data)) {
                chuyenKhoaData = chuyenKhoaResponse.data;
            } else if (Array.isArray(chuyenKhoaResponse)) {
                chuyenKhoaData = chuyenKhoaResponse;
            }

            setBacSis(bacSiData);
            setFilteredBacSis(bacSiData);
            setChuyenKhoas(chuyenKhoaData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    // Read chuyenKhoaId from URL query parameter when component loads
    useEffect(() => {
        const chuyenKhoaId = searchParams.get('chuyenKhoaId');
        if (chuyenKhoaId) {
            setSelectedChuyenKhoa(parseInt(chuyenKhoaId));
            setShowFilter(true); // Show filter panel when coming from specialty page
        }
    }, [searchParams]);

    useEffect(() => {
        filterBacSi();
        setCurrentPage(1); // Reset to page 1 when filter changes
    }, [searchKeyword, selectedChuyenKhoa, bacSis]);

    const filterBacSi = () => {
        let filtered = bacSis;

        // Filter by search keyword
        if (searchKeyword.trim()) {
            filtered = filtered.filter((bs) => {
                const hoTen = bs.nguoiDung?.ho_ten || bs.ho_ten || '';
                const chuyenMon = bs.chuyen_mon || '';
                const chuyenKhoa = bs.chuyenKhoa?.ten_chuyen_khoa || '';

                const searchLower = searchKeyword.toLowerCase();
                return (
                    hoTen.toLowerCase().includes(searchLower) ||
                    chuyenMon.toLowerCase().includes(searchLower) ||
                    chuyenKhoa.toLowerCase().includes(searchLower)
                );
            });
        }

        // Filter by specialty
        if (selectedChuyenKhoa) {
            filtered = filtered.filter((bs) => {
                // Try multiple fields to ensure compatibility
                return (
                    bs.chuyen_khoa_id === selectedChuyenKhoa ||
                    bs.ma_chuyen_khoa === selectedChuyenKhoa ||
                    bs.chuyenKhoa?.id === selectedChuyenKhoa
                );
            });
        }

        console.log('Filtered result:', {
            total: bacSis.length,
            filtered: filtered.length,
            searchKeyword,
            selectedChuyenKhoa
        });

        setFilteredBacSis(filtered);
    };

    // Pagination logic
    const totalPages = Math.ceil(filteredBacSis.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentBacSis = filteredBacSis.slice(startIndex, endIndex);

    const goToPage = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-[#F5F5F5]">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-[#90CAF9] via-white to-[#A5D6A7] py-16 px-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFB74D] opacity-10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#90CAF9] opacity-10 rounded-full blur-3xl"></div>

                <div className="container mx-auto max-w-6xl relative z-10">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl md:text-5xl font-bold text-[#424242] mb-4">
                            Đội ngũ bác sĩ chuyên môn cao
                        </h1>
                    </div>

                    {/* Search & Filter Section */}
                    <div className="bg-white rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] p-6 max-w-4xl mx-auto">
                        <div className="flex flex-col md:flex-row gap-4">
                            {/* Search Box */}
                            <div className="flex-1 relative">
                                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-light" size={20} />
                                <input
                                    type="text"
                                    value={searchKeyword}
                                    onChange={(e) => setSearchKeyword(e.target.value)}
                                    placeholder="Tìm kiếm bác sĩ theo tên, chuyên môn..."
                                    className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-gray-200 focus:border-[#90CAF9] focus:ring-4 focus:ring-[#90CAF9] focus:ring-opacity-20 transition-all outline-none"
                                />
                                {searchKeyword && (
                                    <button
                                        onClick={() => setSearchKeyword('')}
                                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#757575] hover:text-[#424242]"
                                    >
                                        <X size={20} />
                                    </button>
                                )}
                            </div>

                            {/* Filter Button */}
                            <button
                                onClick={() => setShowFilter(!showFilter)}
                                className={`flex items-center gap-2 px-6 py-4 rounded-full font-medium transition-all duration-300 ${showFilter || selectedChuyenKhoa
                                    ? 'bg-[#90CAF9] text-white shadow-[0_8px_20px_rgba(144,202,249,0.3)]'
                                    : 'bg-gray-100 text-[#424242] hover:bg-gray-200'
                                    }`}
                            >
                                <Filter size={20} />
                                <span className="hidden sm:inline">Lọc theo chuyên khoa</span>
                                <span className="sm:hidden">Lọc</span>
                            </button>
                        </div>

                        {/* Filter Options */}
                        {showFilter && (
                            <div className="mt-6 pt-6 border-t border-gray-200 animate-fadeIn">
                                <h3 className="text-sm font-semibold text-[#424242] mb-3">Chọn chuyên khoa:</h3>
                                <div className="flex flex-wrap gap-3">
                                    <button
                                        onClick={() => {
                                            setSelectedChuyenKhoa(null);
                                            console.log('Reset filter to show all doctors');
                                        }}
                                        className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${!selectedChuyenKhoa
                                            ? 'bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white shadow-[0_8px_20px_rgba(144,202,249,0.4)] scale-105'
                                            : 'bg-gray-100 text-[#424242] hover:bg-gray-200 hover:scale-105'
                                            }`}
                                    >
                                        ✓ Tất cả ({bacSis.length})
                                    </button>
                                    {chuyenKhoas.map((ck) => {
                                        const count = bacSis.filter(bs =>
                                            bs.chuyen_khoa_id === ck.id ||
                                            bs.ma_chuyen_khoa === ck.id ||
                                            bs.chuyenKhoa?.id === ck.id
                                        ).length;

                                        return (
                                            <button
                                                key={ck.id}
                                                onClick={() => {
                                                    setSelectedChuyenKhoa(ck.id);
                                                    console.log('Selected specialty:', ck.ten_chuyen_khoa, 'ID:', ck.id);
                                                }}
                                                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${selectedChuyenKhoa === ck.id
                                                    ? 'bg-gradient-to-r from-[#A5D6A7] to-[#81C784] text-white shadow-[0_8px_30px_rgba(165,214,167,0.4)] scale-105'
                                                    : 'bg-gray-100 text-[#424242] hover:bg-gray-200 hover:scale-105'
                                                    }`}
                                            >
                                                {ck.ten_chuyen_khoa} ({count})
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Doctors List */}
            <section className="py-16 md:py-24 px-4">
                <div className="container mx-auto max-w-6xl">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <Loader2 className="text-[#90CAF9] animate-spin mb-4" size={48} />
                            <p className="text-[#757575] text-lg">Đang tải danh sách bác sĩ...</p>
                        </div>
                    ) : filteredBacSis.length === 0 ? (
                        <div className="text-center py-20">
                            <Users className="text-[#757575] mx-auto mb-4" size={64} />
                            <h3 className="text-2xl font-semibold text-[#424242] mb-2">
                                Không tìm thấy bác sĩ
                            </h3>
                            <p className="text-[#757575]">
                                Vui lòng thử lại với từ khóa hoặc chuyên khoa khác
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="mb-8 flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-[#424242]">
                                        Tìm thấy {filteredBacSis.length} bác sĩ
                                    </h2>
                                    {(searchKeyword || selectedChuyenKhoa) && (
                                        <p className="text-[#757575] mt-2">
                                            {searchKeyword && `Từ khóa: "${searchKeyword}"`}
                                            {searchKeyword && selectedChuyenKhoa && ' • '}
                                            {selectedChuyenKhoa &&
                                                `Chuyên khoa: ${chuyenKhoas.find(ck => ck.id === selectedChuyenKhoa)?.ten_chuyen_khoa}`
                                            }
                                        </p>
                                    )}
                                </div>
                                <div className="text-[#757575]">
                                    Trang {currentPage} / {totalPages}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {currentBacSis.map((bacSi, index) => {
                                    const colors = [
                                        'from-[#90CAF9] via-[#64B5F6] to-[#42A5F5]',
                                        'from-[#A5D6A7] via-[#81C784] to-[#66BB6A]',
                                        'from-[#FFB74D] via-[#FFA726] to-[#FF9800]',
                                        'from-[#CE93D8] via-[#BA68C8] to-[#AB47BC]',
                                        'from-[#4DD0E1] via-[#26C6DA] to-[#00BCD4]',
                                        'from-[#EF9A9A] via-[#E57373] to-[#EF5350]',
                                    ];

                                    return (
                                        <div
                                            key={bacSi.id}
                                            className="bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] overflow-hidden group hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] hover:-translate-y-3 transition-all duration-500 cursor-pointer"
                                            onClick={() => navigate(`/bac-si/${bacSi.id}`)}
                                        >
                                            {/* Header with gradient or image */}
                                            <div className="relative h-48 overflow-visible">
                                                {bacSi.anh_dai_dien ? (
                                                    <>
                                                        {/* Background image with blur */}
                                                        <div
                                                            className="absolute inset-0 bg-cover bg-center filter blur-xl scale-120 group-hover:scale-130 transition-transform duration-700 overflow-hidden rounded-t-3xl"
                                                            style={{
                                                                backgroundImage: `url(http://localhost:5000${bacSi.anh_dai_dien})`
                                                            }}
                                                        />
                                                        {/* Light gradient overlay */}
                                                        <div className={`absolute inset-0 bg-gradient-to-br ${colors[index % colors.length]} opacity-40 group-hover:opacity-30 transition-opacity duration-500 overflow-hidden rounded-t-3xl`} />

                                                        {/* Avatar circle */}
                                                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-12">
                                                            <div className="relative">
                                                                {/* Glow effect */}
                                                                <div className={`absolute inset-0 bg-gradient-to-br ${colors[index % colors.length]} rounded-full blur-lg opacity-50 animate-pulse`} />

                                                                {/* Avatar */}
                                                                <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-[0_10px_30px_rgba(0,0,0,0.2)] bg-white">
                                                                    <img
                                                                        src={`http://localhost:5000${bacSi.anh_dai_dien}`}
                                                                        alt={bacSi.nguoiDung?.ho_ten || bacSi.ho_ten || 'Bác sĩ'}
                                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                                    />
                                                                </div>

                                                                {/* Online status */}
                                                                <div className="absolute bottom-1 right-1 w-6 h-6 bg-[#4CAF50] rounded-full border-3 border-white shadow-lg">
                                                                    <div className="w-full h-full rounded-full bg-[#4CAF50] animate-ping opacity-75" />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <>
                                                        {/* Gradient background */}
                                                        <div className={`absolute inset-0 bg-gradient-to-br ${colors[index % colors.length]} group-hover:scale-110 transition-transform duration-700 overflow-hidden rounded-t-3xl`}>
                                                            <Users className="absolute text-white opacity-10 right-4 bottom-4 group-hover:opacity-20 transition-opacity" size={100} />
                                                        </div>

                                                        {/* Avatar circle */}
                                                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-12">
                                                            <div className="relative">
                                                                {/* Glow effect */}
                                                                <div className={`absolute inset-0 bg-gradient-to-br ${colors[index % colors.length]} rounded-full blur-lg opacity-50 animate-pulse`} />

                                                                {/* Avatar */}
                                                                <div className="relative w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-[0_10px_30px_rgba(0,0,0,0.2)] bg-gradient-to-br from-white to-gray-50">
                                                                    <div className="w-full h-full flex items-center justify-center">
                                                                        <Users className="text-[#90CAF9] group-hover:scale-110 transition-transform duration-300" size={48} />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </>
                                                )}
                                            </div>

                                            {/* Content */}
                                            <div className="pt-16 px-6 pb-6 space-y-4">
                                                <div className="text-center">
                                                    <h3 className="text-lg font-bold text-[#424242] mb-1 group-hover:text-[#90CAF9] transition-colors line-clamp-1">
                                                        {bacSi.hoc_vi && <span className="mr-1">{bacSi.hoc_vi}</span>}
                                                        {bacSi.ho_ten || bacSi.nguoiDung?.ho_ten || 'Chưa cập nhật'}
                                                    </h3>
                                                    <p className="text-[#90CAF9] font-semibold text-sm">
                                                        {bacSi.chuyenKhoa?.ten_chuyen_khoa || 'Đa khoa'}
                                                    </p>
                                                </div>

                                                {/* Stats */}
                                                <div className="flex items-center justify-center gap-4 py-3 px-4 bg-gradient-to-r from-[#F5F5F5] to-[#FAFAFA] rounded-2xl">
                                                    <div className="text-center">
                                                        <div className="text-lg font-bold text-[#424242]">{bacSi.kinh_nghiem || 5}</div>
                                                        <div className="text-xs text-[#757575]">Năm KN</div>
                                                    </div>
                                                    <div className="w-px h-8 bg-gray-300" />
                                                    <div className="text-center">
                                                        <div className="text-lg font-bold text-[#FFB74D]">5.0</div>
                                                        <div className="text-xs text-[#757575]">Đánh giá</div>
                                                    </div>
                                                    <div className="w-px h-8 bg-gray-300" />
                                                    <div className="text-center">
                                                        <div className="text-lg font-bold text-[#4CAF50]">{bacSi.so_luot_danh_gia || 24}</div>
                                                        <div className="text-xs text-[#757575]">Lượt</div>
                                                    </div>
                                                </div>

                                                {/* Rating Stars */}
                                                <div className="flex items-center justify-center gap-1">
                                                    {Array.from({ length: 5 }).map((_, i) => (
                                                        <Star
                                                            key={i}
                                                            className="text-[#FFB74D] fill-[#FFB74D]"
                                                            size={16}
                                                        />
                                                    ))}
                                                </div>

                                                {/* Contact Info - Email only */}
                                                {bacSi.nguoiDung?.email && (
                                                    <div className="flex items-center justify-center gap-2 text-sm text-[#757575]">
                                                        <Mail size={14} className="text-[#90CAF9]" />
                                                        <span className="truncate">{bacSi.nguoiDung.email}</span>
                                                    </div>
                                                )}

                                                {/* Actions */}
                                                <div className="flex gap-3 pt-2">
                                                    <Link
                                                        to={`/bac-si/${bacSi.id}`}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-[#E3F2FD] to-[#BBDEFB] text-[#1976D2] rounded-xl font-semibold hover:from-[#90CAF9] hover:to-[#64B5F6] hover:text-white transition-all duration-300 shadow-sm hover:shadow-md"
                                                    >
                                                        <Eye size={18} />
                                                        Xem chi tiết
                                                    </Link>
                                                </div>

                                                <Link
                                                    to={`/dat-lich?bacSiId=${bacSi.id}`}
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-[#FFB74D] to-[#FFA726] text-white rounded-xl font-semibold hover:from-[#FFA726] hover:to-[#FF9800] transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105"
                                                >
                                                    <Calendar size={18} />
                                                    Đặt lịch khám
                                                </Link>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="mt-12 flex items-center justify-center gap-2">
                                    {/* Previous Button */}
                                    <button
                                        onClick={() => goToPage(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${currentPage === 1
                                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                            : 'bg-white text-[#424242] hover:bg-[#90CAF9] hover:text-white shadow-md hover:shadow-lg'
                                            }`}
                                    >
                                        ← Trước
                                    </button>

                                    {/* Page Numbers */}
                                    <div className="flex gap-2">
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
                                            // Show first page, last page, current page, and pages around current
                                            const showPage =
                                                page === 1 ||
                                                page === totalPages ||
                                                (page >= currentPage - 1 && page <= currentPage + 1);

                                            const showEllipsis =
                                                (page === 2 && currentPage > 3) ||
                                                (page === totalPages - 1 && currentPage < totalPages - 2);

                                            if (showEllipsis) {
                                                return (
                                                    <span key={page} className="px-4 py-2 text-[#757575]">
                                                        ...
                                                    </span>
                                                );
                                            }

                                            if (!showPage) return null;

                                            return (
                                                <button
                                                    key={page}
                                                    onClick={() => goToPage(page)}
                                                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${currentPage === page
                                                        ? 'bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white shadow-lg scale-110'
                                                        : 'bg-white text-[#424242] hover:bg-[#E3F2FD] hover:scale-105 shadow-md'
                                                        }`}
                                                >
                                                    {page}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Next Button */}
                                    <button
                                        onClick={() => goToPage(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                        className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 ${currentPage === totalPages
                                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                            : 'bg-white text-[#424242] hover:bg-[#90CAF9] hover:text-white shadow-md hover:shadow-lg'
                                            }`}
                                    >
                                        Sau →
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>
        </div>
    );
};

export default BacSi;
