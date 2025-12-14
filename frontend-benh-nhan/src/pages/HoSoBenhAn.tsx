import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import hoSoBenhAnApi from '@/api/hoSoBenhAnApi';
import bacSiApi from '@/api/bacSiApi';
import chuyenKhoaApi from '@/api/chuyenKhoaApi';
import { FileText, Search, Calendar, X, User, Stethoscope, Heart, Activity, Pill, FileCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { vi } from 'date-fns/locale';

const HoSoBenhAn = () => {
    const { user } = useAuth();
    const [hoSos, setHoSos] = useState<any[]>([]);
    const [selectedHoSo, setSelectedHoSo] = useState<any>(null);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(true);
    const [bacSis, setBacSis] = useState<any[]>([]);
    const [allBacSis, setAllBacSis] = useState<any[]>([]); // Lưu tất cả bác sĩ
    const [chuyenKhoas, setChuyenKhoas] = useState<any[]>([]);
    const [filters, setFilters] = useState({ keyword: '', tu_ngay: '', den_ngay: '', bac_si_id: '', chuyen_khoa_id: '' });
    const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });

    useEffect(() => {
        fetchHoSos();
        fetchBacSis();
        fetchChuyenKhoas();
    }, [pagination.page]);

    const fetchHoSos = async () => {
        try {
            setLoading(true);
            const params: any = {
                page: pagination.page,
                limit: pagination.limit
            };

            if (filters.keyword) params.keyword = filters.keyword;
            if (filters.tu_ngay) params.tu_ngay = filters.tu_ngay;
            if (filters.den_ngay) params.den_ngay = filters.den_ngay;
            if (filters.bac_si_id) params.bac_si_id = filters.bac_si_id;
            if (filters.chuyen_khoa_id) params.chuyen_khoa_id = filters.chuyen_khoa_id;

            const response = await hoSoBenhAnApi.layDanhSach(params);

            console.log('📥 Response hồ sơ bệnh án:', response);

            if ((response as any)?.success) {
                setHoSos((response as any).data.ho_so_benh_an || []);
                setPagination(prev => ({
                    ...prev,
                    ...(response as any).data.pagination
                }));
            } else {
                console.warn('⚠️ Response không có success flag:', response);
                setHoSos([]);
            }
        } catch (error: any) {
            console.error('Lỗi khi tải hồ sơ bệnh án:', error);
            toast.error('Không thể tải danh sách hồ sơ bệnh án');
        } finally {
            setLoading(false);
        }
    };

    const fetchBacSis = async () => {
        try {
            const response = await bacSiApi.layDanhSach({});
            if ((response as any)?.success) {
                setAllBacSis((response as any).data || []); // Lưu tất cả bác sĩ
                setBacSis((response as any).data || []); // Hiển thị tất cả ban đầu
            }
        } catch (error) {
            console.error('Lỗi khi tải danh sách bác sĩ:', error);
        }
    };

    const fetchChuyenKhoas = async () => {
        try {
            const response = await chuyenKhoaApi.layDanhSach();
            if ((response as any)?.success) {
                setChuyenKhoas((response as any).data || []);
            }
        } catch (error) {
            console.error('Lỗi khi tải danh sách chuyên khoa:', error);
        }
    };

    // Lọc bác sĩ theo chuyên khoa được chọn
    useEffect(() => {
        if (filters.chuyen_khoa_id) {
            const filtered = allBacSis.filter(bs =>
                bs.chuyenKhoa?.id === parseInt(filters.chuyen_khoa_id) ||
                bs.chuyen_khoa_id === parseInt(filters.chuyen_khoa_id)
            );
            setBacSis(filtered);

            // Nếu bác sĩ đang chọn không thuộc chuyên khoa mới, reset bác sĩ
            if (filters.bac_si_id) {
                const isInNewList = filtered.some(bs => bs.id === parseInt(filters.bac_si_id));
                if (!isInNewList) {
                    setFilters(prev => ({ ...prev, bac_si_id: '' }));
                }
            }
        } else {
            // Hiển thị tất cả bác sĩ khi không chọn chuyên khoa
            setBacSis(allBacSis);
        }
    }, [filters.chuyen_khoa_id, allBacSis]);

    const handleViewDetail = async (id: number) => {
        try {
            const response = await hoSoBenhAnApi.chiTiet(id);
            if ((response as any)?.success) {
                setSelectedHoSo((response as any).data);
                setShowModal(true);
            }
        } catch (error) {
            toast.error('Không thể tải chi tiết hồ sơ');
        }
    };

    const handleSearch = () => {
        setPagination(prev => ({ ...prev, page: 1 }));
        fetchHoSos();
    };

    const handleReset = () => {
        setFilters({ keyword: '', tu_ngay: '', den_ngay: '', bac_si_id: '', chuyen_khoa_id: '' });
        setPagination(prev => ({ ...prev, page: 1 }));
        setTimeout(() => fetchHoSos(), 0);
    };

    const calculateBMI = (weight: number, height: number) => {
        if (!weight || !height) return null;
        const bmi = weight / ((height / 100) ** 2);
        return bmi.toFixed(1);
    };

    const getBMIStatus = (bmi: number) => {
        if (bmi < 18.5) return 'Thiếu cân';
        if (bmi < 25) return 'Bình thường';
        if (bmi < 30) return 'Thừa cân';
        return 'Béo phì';
    };

    return (
        <div className="min-h-screen bg-[#F5F5F5] p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-[#424242] flex items-center gap-4">
                        <div className="bg-[#90CAF9] bg-opacity-20 p-3 rounded-2xl">
                            <FileText className="text-[#90CAF9]" size={40} />
                        </div>
                        Hồ Sơ Bệnh Án
                    </h1>
                    <p className="text-[#757575] mt-3 text-lg ml-16">
                        Xem lại toàn bộ thông tin y tế của bạn trong các lần khám
                    </p>
                </div>

                {/* Filter Section */}
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 mb-8">
                    <h2 className="text-2xl font-bold text-[#424242] mb-6 flex items-center gap-3">
                        <div className="bg-[#A5D6A7] bg-opacity-20 p-2 rounded-2xl">
                            <Search size={28} className="text-[#A5D6A7]" />
                        </div>
                        Tìm Kiếm & Lọc Hồ Sơ
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
                        <div>
                            <label className="block text-sm font-semibold text-[#424242] mb-3">
                                Từ khóa / Chẩn đoán
                            </label>
                            <input
                                type="text"
                                value={filters.keyword}
                                onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                                placeholder="Nhập từ khóa tìm kiếm..."
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent transition-all duration-300"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#424242] mb-3">
                                Từ ngày
                            </label>
                            <input
                                type="date"
                                value={filters.tu_ngay}
                                onChange={(e) => setFilters({ ...filters, tu_ngay: e.target.value })}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent transition-all duration-300"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#424242] mb-3">
                                Đến ngày
                            </label>
                            <input
                                type="date"
                                value={filters.den_ngay}
                                onChange={(e) => setFilters({ ...filters, den_ngay: e.target.value })}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent transition-all duration-300"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#424242] mb-3">
                                Bác sĩ phụ trách
                            </label>
                            <select
                                value={filters.bac_si_id}
                                onChange={(e) => setFilters({ ...filters, bac_si_id: e.target.value })}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent transition-all duration-300"
                            >
                                <option value="">
                                    {filters.chuyen_khoa_id
                                        ? `Tất cả bác sĩ (${bacSis.length})`
                                        : 'Tất cả bác sĩ'}
                                </option>
                                {bacSis.map(bacSi => (
                                    <option key={bacSi.id} value={bacSi.id}>
                                        {bacSi.nguoiDung?.ho_ten || bacSi.ho_ten}
                                        {bacSi.chuyenKhoa?.ten_chuyen_khoa && ` - ${bacSi.chuyenKhoa.ten_chuyen_khoa}`}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#424242] mb-3">
                                Chuyên khoa
                            </label>
                            <select
                                value={filters.chuyen_khoa_id}
                                onChange={(e) => setFilters({ ...filters, chuyen_khoa_id: e.target.value })}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent transition-all duration-300"
                            >
                                <option value="">Tất cả chuyên khoa</option>
                                {chuyenKhoas.map(ck => (
                                    <option key={ck.id} value={ck.id}>
                                        {ck.ten_chuyen_khoa}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-4 justify-end">
                        <button
                            onClick={handleReset}
                            className="px-8 py-3 bg-[#F5F5F5] text-[#757575] rounded-2xl hover:bg-[#757575] hover:text-white transition-all duration-300 font-semibold"
                        >
                            Đặt Lại
                        </button>
                        <button
                            onClick={handleSearch}
                            className="px-8 py-3 bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white rounded-2xl hover:shadow-[0_8px_20px_rgba(144,202,249,0.4)] transition-all duration-300 font-semibold flex items-center gap-2 hover:-translate-y-0.5"
                        >
                            <Search size={20} />
                            Tìm Kiếm
                        </button>
                    </div>
                </div>

                {/* Records List */}
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold text-[#424242]">
                            Danh Sách Hồ Sơ
                        </h2>
                        <span className="text-[#757575] text-lg">
                            Tổng số: <strong className="text-[#90CAF9]">{pagination.total}</strong> hồ sơ
                        </span>
                    </div>

                    {loading ? (
                        <div className="text-center py-16">
                            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#90CAF9] mx-auto"></div>
                            <p className="mt-6 text-[#757575] text-lg">Đang tải...</p>
                        </div>
                    ) : hoSos.length === 0 ? (
                        <div className="text-center py-16">
                            <FileText size={80} className="mx-auto text-[#90CAF9] mb-6" />
                            <h3 className="text-2xl font-bold text-[#424242] mb-3">
                                Chưa có hồ sơ bệnh án nào
                            </h3>
                            <p className="text-[#757575] text-lg">
                                Các hồ sơ khám bệnh của bạn sẽ xuất hiện ở đây
                            </p>
                        </div>
                    ) : (
                        <>
                            <div className="space-y-5">
                                {hoSos.map((hoSo) => (
                                    <div
                                        key={hoSo.id}
                                        className="border-2 border-[#F5F5F5] rounded-3xl p-8 hover:border-[#90CAF9] hover:shadow-[0_12px_40px_rgba(144,202,249,0.2)] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                                        onClick={() => handleViewDetail(hoSo.id)}
                                    >
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <h3 className="text-2xl font-bold text-[#90CAF9]">
                                                        {hoSo.datLich?.ma_dat_lich || `HS-${hoSo.id}`}
                                                    </h3>
                                                    {hoSo.datLich?.loai_lich_kham && hoSo.datLich.loai_lich_kham !== 'Khám thường' && (
                                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${hoSo.datLich.loai_lich_kham === 'Khám định kỳ' ? 'bg-purple-100 text-purple-700' :
                                                                hoSo.datLich.loai_lich_kham === 'Tái khám' ? 'bg-green-100 text-green-700' :
                                                                    hoSo.datLich.loai_lich_kham === 'Khám xin việc' ? 'bg-orange-100 text-orange-700' :
                                                                        'bg-blue-100 text-blue-700'
                                                            }`}>
                                                            {hoSo.datLich.loai_lich_kham === 'Khám định kỳ' && '📅'}
                                                            {hoSo.datLich.loai_lich_kham === 'Tái khám' && '🔄'}
                                                            {hoSo.datLich.loai_lich_kham === 'Khám xin việc' && '💼'}
                                                            {' '}{hoSo.datLich.loai_lich_kham}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-[#757575] flex items-center gap-2 text-lg">
                                                    <Calendar size={18} />
                                                    {format(new Date(hoSo.ngay_kham), 'dd/MM/yyyy - HH:mm', { locale: vi })}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
                                            <div>
                                                <p className="text-sm text-[#757575] mb-2 font-medium">Bác sĩ</p>
                                                <p className="font-bold text-[#424242] flex items-center gap-2 text-lg">
                                                    <User size={18} className="text-[#90CAF9]" />
                                                    {hoSo.bacSi?.nguoiDung?.ho_ten || 'N/A'}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-sm text-[#757575] mb-2 font-medium">Chuyên khoa</p>
                                                <p className="font-bold text-[#424242] flex items-center gap-2 text-lg">
                                                    <Stethoscope size={18} className="text-[#A5D6A7]" />
                                                    {hoSo.bacSi?.chuyenKhoa?.ten_chuyen_khoa || 'N/A'}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-sm text-[#757575] mb-2 font-medium">Chẩn đoán</p>
                                                <p className="font-bold text-[#424242] line-clamp-2">
                                                    {hoSo.chan_doan}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex justify-between items-center pt-6 border-t-2 border-[#F5F5F5]">
                                            <div className="flex gap-3">
                                                {hoSo.don_thuocs && hoSo.don_thuocs.length > 0 && (
                                                    <span className="px-4 py-2 bg-[#90CAF9] bg-opacity-20 text-[#90CAF9] rounded-2xl text-sm font-semibold flex items-center gap-2">
                                                        <Pill size={16} />
                                                        Có toa thuốc
                                                    </span>
                                                )}
                                                {hoSo.ket_qua_xet_nghiem && (
                                                    <span className="px-4 py-2 bg-[#CE93D8] bg-opacity-20 text-[#CE93D8] rounded-2xl text-sm font-semibold flex items-center gap-2">
                                                        <FileCheck size={16} />
                                                        Có xét nghiệm
                                                    </span>
                                                )}
                                            </div>

                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleViewDetail(hoSo.id);
                                                }}
                                                className="px-6 py-3 bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white rounded-2xl hover:shadow-[0_8px_20px_rgba(144,202,249,0.4)] transition-all duration-300 font-semibold hover:-translate-y-0.5"
                                            >
                                                Xem Chi Tiết →
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {pagination.totalPages > 1 && (
                                <div className="flex justify-center items-center gap-4 mt-10">
                                    <button
                                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                                        disabled={pagination.page === 1}
                                        className="p-3 rounded-2xl border-2 border-[#F5F5F5] hover:border-[#90CAF9] hover:bg-[#90CAF9] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
                                    >
                                        <ChevronLeft size={22} />
                                    </button>

                                    <span className="px-6 py-3 text-[#424242] font-medium text-lg">
                                        Trang <strong className="text-[#90CAF9]">{pagination.page}</strong> / {pagination.totalPages}
                                    </span>

                                    <button
                                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                                        disabled={pagination.page === pagination.totalPages}
                                        className="p-3 rounded-2xl border-2 border-[#F5F5F5] hover:border-[#90CAF9] hover:bg-[#90CAF9] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
                                    >
                                        <ChevronRight size={22} />
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Modal Chi Tiết */}
            {showModal && selectedHoSo && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto backdrop-blur-sm">
                    <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                        {/* Modal Header */}
                        <div className="bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] text-white p-8 rounded-t-3xl sticky top-0 z-10 shadow-lg">
                            <div className="flex justify-between items-center">
                                <div className="flex items-center gap-3">
                                    <h2 className="text-3xl font-bold">
                                        Chi Tiết Hồ Sơ: {selectedHoSo.datLich?.ma_dat_lich || `HS-${selectedHoSo.id}`}
                                    </h2>
                                    {selectedHoSo.datLich?.loai_lich_kham && selectedHoSo.datLich.loai_lich_kham !== 'Khám thường' && (
                                        <span className={`px-4 py-2 rounded-full text-sm font-bold ${selectedHoSo.datLich.loai_lich_kham === 'Khám định kỳ' ? 'bg-white/20 backdrop-blur-sm' :
                                                selectedHoSo.datLich.loai_lich_kham === 'Tái khám' ? 'bg-white/20 backdrop-blur-sm' :
                                                    selectedHoSo.datLich.loai_lich_kham === 'Khám xin việc' ? 'bg-white/20 backdrop-blur-sm' :
                                                        'bg-white/20 backdrop-blur-sm'
                                            }`}>
                                            {selectedHoSo.datLich.loai_lich_kham === 'Khám định kỳ' && '📅'}
                                            {selectedHoSo.datLich.loai_lich_kham === 'Tái khám' && '🔄'}
                                            {selectedHoSo.datLich.loai_lich_kham === 'Khám xin việc' && '💼'}
                                            {' '}{selectedHoSo.datLich.loai_lich_kham}
                                        </span>
                                    )}
                                </div>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="p-2 hover:bg-white/20 rounded-2xl transition-all duration-300"
                                >
                                    <X size={28} />
                                </button>
                            </div>
                        </div>

                        {/* Modal Body */}
                        <div className="p-8 space-y-8">
                            {/* Thông tin bệnh nhân */}
                            <section>
                                <h3 className="text-2xl font-bold text-[#424242] mb-6 pb-3 border-b-2 border-[#90CAF9] flex items-center gap-3">
                                    <div className="bg-[#90CAF9] bg-opacity-20 p-2 rounded-2xl">
                                        <User className="text-[#90CAF9]" size={24} />
                                    </div>
                                    Thông Tin Bệnh Nhân
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Họ và tên</p>
                                        <p className="font-semibold text-gray-800">
                                            {selectedHoSo.benhNhan?.nguoiDung?.ho_ten}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Giới tính</p>
                                        <p className="font-semibold text-gray-800">
                                            {selectedHoSo.benhNhan?.nguoiDung?.gioi_tinh || 'N/A'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Ngày sinh</p>
                                        <p className="font-semibold text-gray-800">
                                            {selectedHoSo.benhNhan?.nguoiDung?.ngay_sinh
                                                ? format(new Date(selectedHoSo.benhNhan.nguoiDung.ngay_sinh), 'dd/MM/yyyy')
                                                : 'N/A'}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Điện thoại</p>
                                        <p className="font-semibold text-gray-800">
                                            {selectedHoSo.benhNhan?.nguoiDung?.so_dien_thoai || 'N/A'}
                                        </p>
                                    </div>
                                </div>
                            </section>

                            {/* Thông tin bác sĩ */}
                            <section>
                                <h3 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600 flex items-center gap-2">
                                    <Stethoscope className="text-blue-600" />
                                    Thông Tin Bác Sĩ & Khám
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Bác sĩ phụ trách</p>
                                        <p className="font-semibold text-gray-800">
                                            {selectedHoSo.bacSi?.nguoiDung?.ho_ten}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Chuyên khoa</p>
                                        <p className="font-semibold text-gray-800">
                                            {selectedHoSo.bacSi?.chuyenKhoa?.ten_chuyen_khoa}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Ngày khám</p>
                                        <p className="font-semibold text-gray-800">
                                            {format(new Date(selectedHoSo.ngay_kham), 'dd/MM/yyyy')}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Giờ khám</p>
                                        <p className="font-semibold text-gray-800">
                                            {format(new Date(selectedHoSo.ngay_kham), 'HH:mm')}
                                        </p>
                                    </div>
                                    {selectedHoSo.datLich?.loai_lich_kham && (
                                        <div className="col-span-2 md:col-span-4">
                                            <p className="text-sm text-gray-500 mb-2">Loại khám</p>
                                            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${selectedHoSo.datLich.loai_lich_kham === 'Khám định kỳ' ? 'bg-purple-100 text-purple-700' :
                                                    selectedHoSo.datLich.loai_lich_kham === 'Tái khám' ? 'bg-green-100 text-green-700' :
                                                        selectedHoSo.datLich.loai_lich_kham === 'Khám xin việc' ? 'bg-orange-100 text-orange-700' :
                                                            'bg-blue-100 text-blue-700'
                                                }`}>
                                                {selectedHoSo.datLich.loai_lich_kham === 'Khám định kỳ' && '📅'}
                                                {selectedHoSo.datLich.loai_lich_kham === 'Tái khám' && '🔄'}
                                                {selectedHoSo.datLich.loai_lich_kham === 'Khám xin việc' && '💼'}
                                                {selectedHoSo.datLich.loai_lich_kham === 'Khám thường' && '🏥'}
                                                {' '}{selectedHoSo.datLich.loai_lich_kham}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </section>

                            {/* Kết quả khám lâm sàng */}
                            <section>
                                <h3 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600 flex items-center gap-2">
                                    <Activity className="text-blue-600" />
                                    Kết Quả Khám Lâm Sàng
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                                    {selectedHoSo.huyet_ap && (
                                        <div>
                                            <p className="text-sm text-gray-500">Huyết áp</p>
                                            <p className="font-semibold text-gray-800">{selectedHoSo.huyet_ap} mmHg</p>
                                        </div>
                                    )}
                                    {selectedHoSo.nhip_tim && (
                                        <div>
                                            <p className="text-sm text-gray-500">Nhịp tim</p>
                                            <p className="font-semibold text-gray-800">{selectedHoSo.nhip_tim} nhịp/phút</p>
                                        </div>
                                    )}
                                    {selectedHoSo.nhiet_do && (
                                        <div>
                                            <p className="text-sm text-gray-500">Nhiệt độ</p>
                                            <p className="font-semibold text-gray-800">{selectedHoSo.nhiet_do}°C</p>
                                        </div>
                                    )}
                                    {selectedHoSo.can_nang && (
                                        <div>
                                            <p className="text-sm text-gray-500">Cân nặng</p>
                                            <p className="font-semibold text-gray-800">{selectedHoSo.can_nang} kg</p>
                                        </div>
                                    )}
                                    {selectedHoSo.chieu_cao && (
                                        <div>
                                            <p className="text-sm text-gray-500">Chiều cao</p>
                                            <p className="font-semibold text-gray-800">{selectedHoSo.chieu_cao} cm</p>
                                        </div>
                                    )}
                                    {selectedHoSo.can_nang && selectedHoSo.chieu_cao && (
                                        <div>
                                            <p className="text-sm text-gray-500">BMI</p>
                                            <p className="font-semibold text-gray-800">
                                                {calculateBMI(selectedHoSo.can_nang, selectedHoSo.chieu_cao)}
                                                {' '}
                                                ({getBMIStatus(parseFloat(calculateBMI(selectedHoSo.can_nang, selectedHoSo.chieu_cao) || '0'))})
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </section>

                            {/* Chẩn đoán */}
                            <section>
                                <h3 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600 flex items-center gap-2">
                                    <Heart className="text-blue-600" />
                                    Chẩn Đoán Cuối Cùng
                                </h3>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-gray-800 mb-2">
                                        <strong>Chẩn đoán chính:</strong> {selectedHoSo.chan_doan}
                                    </p>
                                    {selectedHoSo.trieu_chung && (
                                        <p className="text-gray-800">
                                            <strong>Triệu chứng:</strong> {selectedHoSo.trieu_chung}
                                        </p>
                                    )}
                                </div>
                            </section>

                            {/* Đơn thuốc */}
                            {selectedHoSo.don_thuocs && selectedHoSo.don_thuocs.length > 0 && (
                                <section>
                                    <h3 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600 flex items-center gap-2">
                                        <Pill className="text-blue-600" />
                                        Kê Đơn Thuốc Chi Tiết
                                    </h3>
                                    <div className="space-y-3">
                                        {selectedHoSo.don_thuocs.map((donThuoc: any, idx: number) => (
                                            <div key={donThuoc.id} className="space-y-2">
                                                {donThuoc.donThuocItems?.map((item: any, itemIdx: number) => (
                                                    <div key={item.id} className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
                                                        <h4 className="font-bold text-gray-800 mb-2">
                                                            {idx + 1}.{itemIdx + 1} {item.thuoc?.ten_thuoc}
                                                        </h4>
                                                        <p className="text-sm text-gray-700"><strong>Số lượng:</strong> {item.so_luong} {item.thuoc?.don_vi_tinh}</p>
                                                        <p className="text-sm text-gray-700"><strong>Liều dùng:</strong> {item.lieu_dung}</p>
                                                        {item.ghi_chu && (
                                                            <p className="text-sm text-gray-700"><strong>Hướng dẫn:</strong> {item.ghi_chu}</p>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {/* Kết quả xét nghiệm */}
                            {selectedHoSo.ket_qua_xet_nghiem && (
                                <section>
                                    <h3 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600 flex items-center gap-2">
                                        <FileCheck className="text-blue-600" />
                                        Kết Quả Xét Nghiệm
                                    </h3>
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <pre className="whitespace-pre-wrap text-gray-800">
                                            {selectedHoSo.ket_qua_xet_nghiem}
                                        </pre>
                                    </div>
                                </section>
                            )}

                            {/* Kế hoạch điều trị */}
                            {selectedHoSo.ke_hoach_dieu_tri && (
                                <section>
                                    <h3 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                                        Kế Hoạch Điều Trị
                                    </h3>
                                    <div className="bg-gray-50 p-4 rounded-lg">
                                        <p className="text-gray-800 whitespace-pre-wrap">
                                            {selectedHoSo.ke_hoach_dieu_tri}
                                        </p>
                                    </div>
                                </section>
                            )}

                            {/* Lời khuyên */}
                            {selectedHoSo.loi_khuyen && (
                                <section>
                                    <h3 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600">
                                        Ghi Chú Thêm Từ Bác Sĩ
                                    </h3>
                                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-lg">
                                        <p className="text-gray-800 whitespace-pre-wrap">
                                            <strong>⚠️ Lưu ý quan trọng:</strong><br />
                                            {selectedHoSo.loi_khuyen}
                                        </p>
                                    </div>
                                </section>
                            )}

                            {/* Lịch tái khám */}
                            {selectedHoSo.hen_tai_kham && (
                                <section>
                                    <h3 className="text-xl font-bold text-gray-800 mb-4 pb-2 border-b-2 border-blue-600 flex items-center gap-2">
                                        <Calendar className="text-blue-600" />
                                        Lịch Tái Khám
                                    </h3>
                                    <div className="bg-blue-50 p-4 rounded-lg">
                                        <p className="text-gray-800">
                                            <strong>Ngày tái khám:</strong>{' '}
                                            {format(new Date(selectedHoSo.hen_tai_kham), 'dd/MM/yyyy', { locale: vi })}
                                        </p>
                                    </div>
                                </section>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HoSoBenhAn;
