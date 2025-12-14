import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import dichVuApi, { DichVu as DichVuType } from '@/api/dichVuApi';
import chuyenKhoaApi from '@/api/chuyenKhoaApi';
import {
    Search,
    Loader2,
    Clock,
    Filter,
    ChevronDown,
    Package,
    Calendar,
    MapPin
} from 'lucide-react';

const DichVu = () => {
    const [dichVus, setDichVus] = useState<DichVuType[]>([]);
    const [filteredDichVus, setFilteredDichVus] = useState<DichVuType[]>([]);
    const [chuyenKhoas, setChuyenKhoas] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchKeyword, setSearchKeyword] = useState('');
    const [selectedChuyenKhoa, setSelectedChuyenKhoa] = useState<number | null>(null);
    const [showFilter, setShowFilter] = useState(false);

    const fetchData = async () => {
        try {
            setLoading(true);

            // Lấy danh sách dịch vụ
            const dichVuResponse = await dichVuApi.layDanhSach();
            let dichVuData: DichVuType[] = [];
            if (Array.isArray(dichVuResponse.data)) {
                dichVuData = dichVuResponse.data;
            } else if (dichVuResponse.data?.success && dichVuResponse.data?.data) {
                dichVuData = dichVuResponse.data.data;
            }

            // Lấy danh sách chuyên khoa
            const chuyenKhoaResponse = await chuyenKhoaApi.layDanhSach();
            let chuyenKhoaData = [];
            if (Array.isArray(chuyenKhoaResponse.data)) {
                chuyenKhoaData = chuyenKhoaResponse.data;
            } else if (chuyenKhoaResponse.data?.success && chuyenKhoaResponse.data?.data) {
                chuyenKhoaData = chuyenKhoaResponse.data.data;
            }

            setDichVus(dichVuData);
            setFilteredDichVus(dichVuData);
            setChuyenKhoas(chuyenKhoaData);
        } catch (error) {
            console.error('Lỗi khi tải dữ liệu:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();

        // Auto refresh mỗi 30 giây
        const interval = setInterval(() => {
            fetchData();
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    // Refresh khi focus vào window
    useEffect(() => {
        const handleFocus = () => {
            console.log('Window focused - refreshing service list...');
            fetchData();
        };

        window.addEventListener('focus', handleFocus);
        return () => window.removeEventListener('focus', handleFocus);
    }, []);

    useEffect(() => {
        filterDichVu();
    }, [searchKeyword, selectedChuyenKhoa, dichVus]);

    const filterDichVu = () => {
        let filtered = [...dichVus];

        // Lọc theo từ khóa
        if (searchKeyword.trim()) {
            filtered = filtered.filter(dv =>
                dv.ten_dich_vu?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                dv.mo_ta?.toLowerCase().includes(searchKeyword.toLowerCase()) ||
                dv.chuyenKhoa?.ten_chuyen_khoa?.toLowerCase().includes(searchKeyword.toLowerCase())
            );
        }

        // Lọc theo chuyên khoa
        if (selectedChuyenKhoa) {
            filtered = filtered.filter(dv => dv.chuyen_khoa_id === selectedChuyenKhoa);
        }

        setFilteredDichVus(filtered);
    };

    const clearFilters = () => {
        setSearchKeyword('');
        setSelectedChuyenKhoa(null);
    };

    const formatGia = (gia: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(gia);
    };

    return (
        <>
            {/* Hero Section - giống medpro */}
            <section className="bg-gradient-to-br from-[#90CAF9] via-white to-[#A5D6A7] py-16 px-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFB74D] opacity-10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#90CAF9] opacity-10 rounded-full blur-3xl"></div>

                <div className="container mx-auto max-w-6xl relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold text-[#424242] mb-4">
                        Dịch Vụ Y Tế
                    </h1>
                    <p className="text-lg text-[#757575]">
                        Đa dạng dịch vụ khám và điều trị chất lượng cao
                    </p>
                </div>
            </section>

            {/* Search & Filter Section */}
            <section className="py-8 px-4 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row gap-4">
                        {/* Search Box - style medpro */}
                        <div className="flex-1 relative">
                            <div className="flex items-center gap-3 bg-white rounded-full px-6 py-4 border-2 border-gray-200 focus-within:border-[#90CAF9] focus-within:ring-4 focus-within:ring-[#90CAF9] focus-within:ring-opacity-20 transition-all">
                                <Search className="text-[#757575]" size={20} />
                                <input
                                    type="text"
                                    value={searchKeyword}
                                    onChange={(e) => setSearchKeyword(e.target.value)}
                                    placeholder="Tìm kiếm dịch vụ..."
                                    className="flex-1 outline-none bg-transparent text-[#424242]"
                                />
                                {searchKeyword && (
                                    <button
                                        onClick={() => setSearchKeyword('')}
                                        className="text-[#757575] hover:text-[#424242] text-lg leading-none"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Filter Button */}
                        <button
                            onClick={() => setShowFilter(!showFilter)}
                            className="flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-gray-200 rounded-full hover:bg-gray-50 transition-colors min-w-[120px]"
                        >
                            <Filter size={18} />
                            <span className="font-medium">Lọc</span>
                            <ChevronDown
                                size={16}
                                className={`transition-transform ${showFilter ? 'rotate-180' : ''}`}
                            />
                        </button>
                    </div>                    {/* Filter Panel */}
                    {showFilter && (
                        <div className="mt-6 p-6 bg-[#F5F5F5] rounded-3xl border border-gray-200">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-semibold text-[#424242]">Lọc theo chuyên khoa</h3>
                                {(searchKeyword || selectedChuyenKhoa) && (
                                    <button
                                        onClick={clearFilters}
                                        className="text-sm text-[#90CAF9] hover:text-[#64B5F6] font-medium"
                                    >
                                        Xóa bộ lọc
                                    </button>
                                )}
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <button
                                    onClick={() => setSelectedChuyenKhoa(null)}
                                    className={`px-6 py-3 rounded-full transition-all font-medium ${selectedChuyenKhoa === null
                                        ? 'bg-[#90CAF9] text-white shadow-[0_8px_20px_rgba(144,202,249,0.3)]'
                                        : 'bg-white text-[#424242] hover:bg-gray-100 border-2 border-gray-200'
                                        }`}
                                >
                                    Tất cả
                                </button>
                                {chuyenKhoas.map((ck) => (
                                    <button
                                        key={ck.id}
                                        onClick={() => setSelectedChuyenKhoa(ck.id)}
                                        className={`px-6 py-3 rounded-full transition-all font-medium ${selectedChuyenKhoa === ck.id
                                            ? 'bg-[#A5D6A7] text-white shadow-[0_8px_30px_rgba(0,0,0,0.08)]'
                                            : 'bg-white text-[#424242] hover:bg-gray-100 border-2 border-gray-200'
                                            }`}
                                    >
                                        {ck.icon} {ck.ten_chuyen_khoa}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-16 px-4 bg-[#F5F5F5]">
                <div className="container mx-auto max-w-6xl">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20">
                            <Loader2 className="animate-spin text-[#90CAF9] mb-4" size={48} />
                            <p className="text-[#757575]">Đang tải danh sách dịch vụ...</p>
                        </div>
                    ) : filteredDichVus.length === 0 ? (
                        <div className="text-center py-20">
                            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                                <Package className="text-[#757575]" size={40} />
                            </div>
                            <h3 className="text-xl font-semibold text-[#424242] mb-2">
                                Không tìm thấy dịch vụ
                            </h3>
                            <p className="text-[#757575] mb-4">
                                {searchKeyword || selectedChuyenKhoa
                                    ? 'Không có kết quả phù hợp với bộ lọc'
                                    : 'Chưa có dữ liệu dịch vụ'
                                }
                            </p>
                            {(searchKeyword || selectedChuyenKhoa) && (
                                <button
                                    onClick={clearFilters}
                                    className="text-[#90CAF9] hover:text-[#64B5F6] font-medium"
                                >
                                    Xóa bộ lọc
                                </button>
                            )}
                        </div>
                    ) : (
                        <>
                            <div className="mb-8">
                                <p className="text-[#757575] text-lg">
                                    Tìm thấy <span className="font-semibold text-[#90CAF9]">{filteredDichVus.length}</span> dịch vụ
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredDichVus.map((dichVu) => (
                                    <div
                                        key={dichVu.id}
                                        className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 overflow-hidden flex flex-col"
                                    >
                                        {/* Header với icon - giống medpro */}
                                        <div className="bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] p-8 flex items-center justify-center">
                                            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(0,0,0,0.15)]">
                                                <Package className="text-[#90CAF9]" size={32} />
                                            </div>
                                        </div>

                                        {/* Content - flex-1 để fill space */}
                                        <div className="p-6 flex flex-col flex-1">
                                            {/* Tên dịch vụ - chiều cao cố định */}
                                            <h3 className="text-lg font-semibold text-[#424242] mb-3 line-clamp-2 h-14">
                                                {dichVu.ten_dich_vu}
                                            </h3>

                                            {/* Chuyên khoa - chiều cao cố định */}
                                            <div className="flex items-center gap-1.5 text-[#FFB74D] mb-2 text-sm h-5">
                                                {dichVu.chuyenKhoa && (
                                                    <>
                                                        <MapPin size={14} className="flex-shrink-0" />
                                                        <span className="line-clamp-1">{dichVu.chuyenKhoa.ten_chuyen_khoa}</span>
                                                    </>
                                                )}
                                            </div>

                                            {/* Thời gian - chiều cao cố định */}
                                            <div className="flex items-center gap-1.5 text-[#757575] mb-3 text-sm h-5">
                                                {dichVu.thoi_gian_thuc_hien && (
                                                    <>
                                                        <Clock size={14} className="flex-shrink-0" />
                                                        <span>{dichVu.thoi_gian_thuc_hien} phút</span>
                                                    </>
                                                )}
                                            </div>

                                            {/* Spacer để đẩy giá và button xuống dưới */}
                                            <div className="flex-1"></div>

                                            {/* Giá - định dạng như medpro */}
                                            <div className="flex items-baseline gap-1.5 mb-4">
                                                <span className="text-sm text-[#757575]">Giá:</span>
                                                <span className="font-semibold text-lg text-[#A5D6A7]">
                                                    {dichVu.gia_dich_vu.toLocaleString('vi-VN')} đ
                                                </span>
                                            </div>

                                            {/* CTA Button - style medpro */}
                                            <Link
                                                to="/dat-lich"
                                                className="w-full bg-[#90CAF9] text-white py-3 rounded-full hover:bg-[#64B5F6] transition-all duration-300 flex items-center justify-center gap-2 font-medium shadow-[0_8px_20px_rgba(144,202,249,0.3)] hover:shadow-[0_12px_30px_rgba(144,202,249,0.4)]"
                                            >
                                                <Calendar size={16} />
                                                Đặt lịch ngay
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 px-4 bg-gradient-to-br from-[#FFB74D] to-[#FFA726] text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                </div>

                <div className="container mx-auto max-w-4xl text-center relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Cần tư vấn về dịch vụ?
                    </h2>
                    <p className="text-lg mb-8 opacity-90">
                        Liên hệ với chúng tôi để được tư vấn miễn phí về dịch vụ phù hợp với nhu cầu của bạn
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link
                            to="/dat-lich"
                            className="bg-white text-[#FFB74D] px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-all duration-300 hover:-translate-y-1 shadow-[0_8px_30px_rgba(0,0,0,0.15)]"
                        >
                            Đặt lịch khám
                        </Link>
                        <a
                            href="tel:19002115"
                            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-[#FFB74D] transition-all duration-300"
                        >
                            Gọi 1900 2115
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
};

export default DichVu;
