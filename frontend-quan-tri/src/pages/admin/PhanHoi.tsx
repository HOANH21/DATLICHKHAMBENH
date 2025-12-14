import { useEffect, useState } from 'react';
import phanHoiApi, { PhanHoi, PhanHoiThongKe } from '../../api/phanHoiApi';
import { toast } from 'react-toastify';
import {
    MessageSquare,
    Search,
    Filter,
    CheckCircle,
    X,
    Eye,
    Star,
    AlertCircle,
    Clock,
    XCircle
} from 'lucide-react';

const PhanHoiPage = () => {
    const [phanHois, setPhanHois] = useState<PhanHoi[]>([]);
    const [thongKe, setThongKe] = useState<PhanHoiThongKe | null>(null);
    const [loading, setLoading] = useState(false);
    const [showReplyModal, setShowReplyModal] = useState(false);
    const [selectedPhanHoi, setSelectedPhanHoi] = useState<PhanHoi | null>(null);

    // Filters
    const [filters, setFilters] = useState({
        keyword: '',
        trang_thai: '',
        loai_phan_hoi: '',
        do_uu_tien: '',
        page: 1,
        limit: 10
    });

    // Reply form
    const [replyForm, setReplyForm] = useState({
        noi_dung_tra_loi: '',
        trang_thai: 'Đang xử lý' as 'Đang xử lý' | 'Đã giải quyết' | 'Đã đóng'
    });

    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        fetchThongKe();
        fetchPhanHoi();
    }, [filters]);

    const fetchThongKe = async () => {
        try {
            const response = await phanHoiApi.thongKe();
            setThongKe(response.data.data);
        } catch (error: any) {
            console.error('Lỗi lấy thống kê:', error);
        }
    };

    const fetchPhanHoi = async () => {
        try {
            setLoading(true);
            const response = await phanHoiApi.layDanhSach(filters);
            setPhanHois(response.data.phan_hoi);
            setTotalPages(response.data.pagination.totalPages);
        } catch (error: any) {
            toast.error('Lỗi khi tải danh sách phản hồi');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenReplyModal = (phanHoi: PhanHoi) => {
        setSelectedPhanHoi(phanHoi);
        setReplyForm({
            noi_dung_tra_loi: phanHoi.noi_dung_tra_loi || '',
            trang_thai: phanHoi.trang_thai === 'Mới' ? 'Đang xử lý' : phanHoi.trang_thai as any
        });
        setShowReplyModal(true);
    };

    const handleCloseReplyModal = () => {
        setShowReplyModal(false);
        setSelectedPhanHoi(null);
        setReplyForm({
            noi_dung_tra_loi: '',
            trang_thai: 'Đang xử lý'
        });
    };

    const handleSendReply = async () => {
        if (!selectedPhanHoi) return;

        if (!replyForm.noi_dung_tra_loi.trim()) {
            toast.error('Vui lòng nhập nội dung trả lời');
            return;
        }

        try {
            await phanHoiApi.traLoi(selectedPhanHoi.id, replyForm);
            toast.success('Trả lời phản hồi thành công');
            handleCloseReplyModal();
            fetchPhanHoi();
            fetchThongKe();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Lỗi khi trả lời phản hồi');
        }
    };

    const handleMarkResolved = async (id: number) => {
        if (!window.confirm('Đánh dấu phản hồi này là đã giải quyết?')) {
            return;
        }

        try {
            await phanHoiApi.capNhatTrangThai(id, 'Đã giải quyết');
            toast.success('Đã cập nhật trạng thái');
            fetchPhanHoi();
            fetchThongKe();
        } catch (error: any) {
            toast.error('Lỗi khi cập nhật trạng thái');
        }
    };

    const getStatusBadgeClass = (trang_thai: string) => {
        switch (trang_thai) {
            case 'Mới': return 'bg-yellow-100 text-yellow-700';
            case 'Đang xử lý': return 'bg-blue-100 text-blue-700';
            case 'Đã giải quyết': return 'bg-green-100 text-green-700';
            case 'Đã đóng': return 'bg-gray-100 text-gray-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getPriorityBadgeClass = (do_uu_tien: string) => {
        switch (do_uu_tien) {
            case 'Khẩn cấp': return 'bg-red-100 text-red-700';
            case 'Cao': return 'bg-orange-100 text-orange-700';
            case 'Trung bình': return 'bg-yellow-100 text-yellow-700';
            case 'Thấp': return 'bg-green-100 text-green-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getTimeDifference = (date: string) => {
        const now = new Date();
        const created = new Date(date);
        const diffMs = now.getTime() - created.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 60) return `${diffMins} phút trước`;
        if (diffHours < 24) return `${diffHours} giờ trước`;
        return `${diffDays} ngày trước`;
    };

    const renderStars = (rating: number | undefined | null) => {
        if (!rating) return null;
        return (
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                    <Star
                        key={star}
                        size={16}
                        className={star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                ))}
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                        <MessageSquare className="text-blue-600" />
                        Phản hồi / Hỗ trợ
                    </h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-6">
                {/* Stats */}
                {thongKe && (
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm">Phản hồi mới</p>
                                    <p className="text-3xl font-bold text-yellow-600">{thongKe.phan_hoi_moi}</p>
                                </div>
                                <AlertCircle className="text-yellow-600" size={40} />
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm">Đang xử lý</p>
                                    <p className="text-3xl font-bold text-blue-600">{thongKe.dang_xu_ly}</p>
                                </div>
                                <Clock className="text-blue-600" size={40} />
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm">Đã giải quyết</p>
                                    <p className="text-3xl font-bold text-green-600">{thongKe.da_giai_quyet}</p>
                                </div>
                                <CheckCircle className="text-green-600" size={40} />
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-500 text-sm">Đánh giá TB</p>
                                    <p className="text-3xl font-bold text-yellow-500">{thongKe.danh_gia_trung_binh}</p>
                                </div>
                                <Star className="text-yellow-500 fill-yellow-500" size={40} />
                            </div>
                        </div>
                    </div>
                )}

                {/* Toolbar */}
                <div className="bg-white rounded-lg shadow p-4 mb-6">
                    <div className="flex flex-wrap gap-4">
                        <div className="flex-1 min-w-[250px]">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm phản hồi..."
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    value={filters.keyword}
                                    onChange={(e) => setFilters({ ...filters, keyword: e.target.value, page: 1 })}
                                />
                            </div>
                        </div>
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            value={filters.trang_thai}
                            onChange={(e) => setFilters({ ...filters, trang_thai: e.target.value, page: 1 })}
                        >
                            <option value="">Tất cả trạng thái</option>
                            <option value="Mới">Mới</option>
                            <option value="Đang xử lý">Đang xử lý</option>
                            <option value="Đã giải quyết">Đã giải quyết</option>
                            <option value="Đã đóng">Đã đóng</option>
                        </select>
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            value={filters.loai_phan_hoi}
                            onChange={(e) => setFilters({ ...filters, loai_phan_hoi: e.target.value, page: 1 })}
                        >
                            <option value="">Tất cả loại</option>
                            <option value="Khiếu nại">Khiếu nại</option>
                            <option value="Góp ý">Góp ý</option>
                            <option value="Câu hỏi">Câu hỏi</option>
                            <option value="Kỹ thuật">Kỹ thuật</option>
                        </select>
                        <select
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            value={filters.do_uu_tien}
                            onChange={(e) => setFilters({ ...filters, do_uu_tien: e.target.value, page: 1 })}
                        >
                            <option value="">Tất cả ưu tiên</option>
                            <option value="Khẩn cấp">Khẩn cấp</option>
                            <option value="Cao">Cao</option>
                            <option value="Trung bình">Trung bình</option>
                            <option value="Thấp">Thấp</option>
                        </select>
                    </div>
                </div>

                {/* Feedback List */}
                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Đang tải...</p>
                    </div>
                ) : phanHois.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-12 text-center">
                        <MessageSquare className="mx-auto text-gray-400" size={64} />
                        <p className="mt-4 text-gray-600">Không có phản hồi nào</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {phanHois.map((phanHoi) => (
                            <div key={phanHoi.id} className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
                                <div className="p-6">
                                    {/* Header */}
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                                                {phanHoi.nguoiGui?.ho_ten?.charAt(0).toUpperCase() || 'U'}
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900">{phanHoi.nguoiGui?.ho_ten || 'Người dùng'}</h3>
                                                <p className="text-sm text-gray-500">{phanHoi.nguoiGui?.email}</p>
                                                <p className="text-xs text-gray-400 mt-1">
                                                    {phanHoi.nguoiGui?.vaiTro?.ten_vai_tro || 'Người dùng'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-2">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(phanHoi.trang_thai)}`}>
                                                {phanHoi.trang_thai}
                                            </span>
                                            <span className="text-xs text-gray-500">{getTimeDifference(phanHoi.ngay_tao)}</span>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="mb-4">
                                        <h4 className="font-semibold text-gray-900 mb-2">{phanHoi.tieu_de}</h4>
                                        <p className="text-gray-700 leading-relaxed">{phanHoi.noi_dung}</p>
                                    </div>

                                    {/* Meta */}
                                    <div className="flex flex-wrap gap-4 p-3 bg-gray-50 rounded-lg mb-4">
                                        <div className="text-sm">
                                            <span className="text-gray-500">Loại:</span>{' '}
                                            <span className="font-medium text-gray-900">{phanHoi.loai_phan_hoi}</span>
                                        </div>
                                        <div className="text-sm">
                                            <span className="text-gray-500">Độ ưu tiên:</span>{' '}
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityBadgeClass(phanHoi.do_uu_tien)}`}>
                                                {phanHoi.do_uu_tien}
                                            </span>
                                        </div>
                                        <div className="text-sm">
                                            <span className="text-gray-500">Mã ticket:</span>{' '}
                                            <span className="font-medium text-gray-900">{phanHoi.ma_phan_hoi}</span>
                                        </div>
                                        {phanHoi.danh_gia && (
                                            <div className="text-sm flex items-center gap-2">
                                                <span className="text-gray-500">Đánh giá:</span>
                                                {renderStars(phanHoi.danh_gia)}
                                            </div>
                                        )}
                                    </div>

                                    {/* Reply */}
                                    {phanHoi.noi_dung_tra_loi && (
                                        <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded mb-4">
                                            <p className="text-sm text-gray-500 mb-2">
                                                Trả lời bởi: <span className="font-medium text-gray-900">{phanHoi.nguoiTraLoi?.ho_ten}</span>
                                                {' • '}
                                                {phanHoi.ngay_tra_loi && new Date(phanHoi.ngay_tra_loi).toLocaleString('vi-VN')}
                                            </p>
                                            <p className="text-gray-700">{phanHoi.noi_dung_tra_loi}</p>
                                        </div>
                                    )}

                                    {/* Actions */}
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            onClick={() => handleOpenReplyModal(phanHoi)}
                                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                        >
                                            <MessageSquare size={16} />
                                            {phanHoi.noi_dung_tra_loi ? 'Cập nhật trả lời' : 'Trả lời'}
                                        </button>
                                        {phanHoi.trang_thai !== 'Đã giải quyết' && phanHoi.trang_thai !== 'Đã đóng' && (
                                            <button
                                                onClick={() => handleMarkResolved(phanHoi.id)}
                                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                            >
                                                <CheckCircle size={16} />
                                                Đã giải quyết
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-2 mt-6">
                        <button
                            onClick={() => setFilters({ ...filters, page: Math.max(1, filters.page - 1) })}
                            disabled={filters.page === 1}
                            className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                            «
                        </button>
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                            const pageNum = i + 1;
                            return (
                                <button
                                    key={pageNum}
                                    onClick={() => setFilters({ ...filters, page: pageNum })}
                                    className={`px-4 py-2 rounded-lg ${filters.page === pageNum
                                            ? 'bg-blue-600 text-white'
                                            : 'border border-gray-300 hover:bg-gray-50'
                                        }`}
                                >
                                    {pageNum}
                                </button>
                            );
                        })}
                        <button
                            onClick={() => setFilters({ ...filters, page: Math.min(totalPages, filters.page + 1) })}
                            disabled={filters.page === totalPages}
                            className="px-3 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                        >
                            »
                        </button>
                    </div>
                )}
            </div>

            {/* Reply Modal */}
            {showReplyModal && selectedPhanHoi && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center p-6 border-b">
                            <h2 className="text-xl font-bold text-gray-900">Trả lời phản hồi</h2>
                            <button
                                onClick={handleCloseReplyModal}
                                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6">
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Tiêu đề phản hồi
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                                    value={selectedPhanHoi.tieu_de}
                                    readOnly
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nội dung gốc
                                </label>
                                <div className="p-4 bg-gray-50 border border-gray-300 rounded-lg">
                                    <p className="text-gray-700">{selectedPhanHoi.noi_dung}</p>
                                </div>
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nội dung trả lời <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    rows={6}
                                    placeholder="Nhập nội dung trả lời..."
                                    value={replyForm.noi_dung_tra_loi}
                                    onChange={(e) => setReplyForm({ ...replyForm, noi_dung_tra_loi: e.target.value })}
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Trạng thái
                                </label>
                                <select
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    value={replyForm.trang_thai}
                                    onChange={(e) => setReplyForm({ ...replyForm, trang_thai: e.target.value as any })}
                                >
                                    <option value="Đang xử lý">Đang xử lý</option>
                                    <option value="Đã giải quyết">Đã giải quyết</option>
                                    <option value="Đã đóng">Đã đóng</option>
                                </select>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="flex justify-end gap-3 p-6 border-t">
                            <button
                                onClick={handleCloseReplyModal}
                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleSendReply}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                                📤 Gửi trả lời
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PhanHoiPage;
