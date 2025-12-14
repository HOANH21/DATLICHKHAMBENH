import { useState, useEffect } from 'react';
import { Calendar, Search, Filter, Eye, CheckCircle, XCircle, Clock, User, Phone, FileText } from 'lucide-react';
import leTanApi from '@/api/leTanApi';
import { toast } from 'react-toastify';
import { useAuth } from '@/context/AuthContext';

interface LichKham {
    id: number;
    ma_dat_lich: string;
    ngay_kham: string;
    gio_kham: string;
    trang_thai: string;
    ly_do_kham: string;
    loai_lich_kham?: string; // Loại lịch khám
    kham_dinh_ky_id?: number;
    ghi_chu?: string;
    benh_nhan: {
        id: number;
        ho_ten: string;
        so_dien_thoai: string;
        email: string;
        dia_chi: string;
    };
    bac_si: {
        id: number;
        ho_ten: string;
        chuyen_khoa: {
            ten_chuyen_khoa: string;
        };
    };
}

const LichKham = () => {
    const { user } = useAuth();
    const [lichKhamList, setLichKhamList] = useState<LichKham[]>([]);
    const [loading, setLoading] = useState(false);
    const [filters, setFilters] = useState({
        trang_thai: '',
        ngay_kham: '',
        ma_dat_lich: '',
        ten_benh_nhan: '',
        so_dien_thoai: ''
    });
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0
    });
    const [selectedLichKham, setSelectedLichKham] = useState<LichKham | null>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);
    const [actionNote, setActionNote] = useState('');

    useEffect(() => {
        fetchLichKham();
    }, [pagination.page, filters.trang_thai, filters.ngay_kham, filters.ma_dat_lich, filters.ten_benh_nhan, filters.so_dien_thoai]);

    const fetchLichKham = async () => {
        try {
            setLoading(true);
            const response = await leTanApi.getLichKham({
                page: pagination.page,
                limit: pagination.limit,
                ...filters
            });

            if (response.data && response.data.danhSach) {
                console.log('📋 Dữ liệu lịch khám:', response.data.danhSach);
                console.log('📋 Lịch khám đầu tiên:', response.data.danhSach[0]);
                setLichKhamList(response.data.danhSach);
                setPagination(prev => ({
                    ...prev,
                    total: response.data.tongSo,
                    totalPages: response.data.tongTrang
                }));
            } else {
                setLichKhamList([]);
            }
        } catch (error: any) {
            console.error('Lỗi khi tải danh sách lịch khám:', error);
            toast.error(error.response?.data?.message || 'Không thể tải danh sách lịch khám');
            setLichKhamList([]);
        } finally {
            setLoading(false);
        }
    };

    const handleXacNhan = async () => {
        if (!selectedLichKham) return;

        try {
            await leTanApi.xacNhanLichKham(selectedLichKham.id, {
                ghi_chu: actionNote
            });
            toast.success('Xác nhận lịch khám thành công!');
            setShowConfirmModal(false);
            setActionNote('');
            setSelectedLichKham(null);
            fetchLichKham();
        } catch (error: any) {
            console.error('Lỗi khi xác nhận:', error);
            toast.error(error.response?.data?.message || 'Không thể xác nhận lịch khám');
        }
    };

    const handleHuy = async () => {
        if (!selectedLichKham || !actionNote.trim()) {
            toast.error('Vui lòng nhập lý do hủy');
            return;
        }

        try {
            await leTanApi.huyLichKham(selectedLichKham.id, {
                ly_do_huy: actionNote
            });
            toast.success('Hủy lịch khám thành công!');
            setShowCancelModal(false);
            setActionNote('');
            setSelectedLichKham(null);
            fetchLichKham();
        } catch (error: any) {
            console.error('Lỗi khi hủy:', error);
            toast.error(error.response?.data?.message || 'Không thể hủy lịch khám');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Chờ xác nhận':
                return 'bg-yellow-100 text-yellow-800';
            case 'Đã xác nhận':
                return 'bg-blue-100 text-blue-800';
            case 'Đã hoàn thành':
                return 'bg-green-100 text-green-800';
            case 'Đã hủy':
                return 'bg-red-100 text-red-800';
            case 'Không đến':
                return 'bg-gray-100 text-gray-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Quản lý lịch khám</h1>
                <p className="text-gray-600">Xem và quản lý tất cả lịch khám của bệnh nhân</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Trạng thái
                        </label>
                        <select
                            value={filters.trang_thai}
                            onChange={(e) => setFilters({ ...filters, trang_thai: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">Tất cả</option>
                            <option value="Chờ xác nhận">Chờ xác nhận</option>
                            <option value="Đã xác nhận">Đã xác nhận</option>
                            <option value="Đã hoàn thành">Đã hoàn thành</option>
                            <option value="Đã hủy">Đã hủy</option>
                            <option value="Không đến">Không đến</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Ngày khám
                        </label>
                        <input
                            type="date"
                            value={filters.ngay_kham}
                            onChange={(e) => setFilters({ ...filters, ngay_kham: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Mã lịch khám
                        </label>
                        <input
                            type="text"
                            placeholder="Nhập mã..."
                            value={filters.ma_dat_lich}
                            onChange={(e) => setFilters({ ...filters, ma_dat_lich: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Tên bệnh nhân
                        </label>
                        <input
                            type="text"
                            placeholder="Nhập tên..."
                            value={filters.ten_benh_nhan}
                            onChange={(e) => setFilters({ ...filters, ten_benh_nhan: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Số điện thoại
                        </label>
                        <input
                            type="text"
                            placeholder="Nhập SĐT..."
                            value={filters.so_dien_thoai}
                            onChange={(e) => setFilters({ ...filters, so_dien_thoai: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    </div>
                ) : lichKhamList.length === 0 ? (
                    <div className="text-center py-12">
                        <Calendar className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">Không có lịch khám</h3>
                        <p className="mt-1 text-sm text-gray-500">Không tìm thấy lịch khám nào phù hợp.</p>
                    </div>
                ) : (
                    <>
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Mã lịch khám
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Bệnh nhân
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Ngày & Giờ
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Bác sĩ
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Trạng thái
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {lichKhamList.map((lichKham) => (
                                    <tr key={lichKham.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900 flex items-center gap-2">
                                                {lichKham.ma_dat_lich}
                                                {lichKham.loai_lich_kham && lichKham.loai_lich_kham !== 'Khám thường' && (
                                                    <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${lichKham.loai_lich_kham === 'Khám định kỳ' ? 'bg-purple-100 text-purple-700' :
                                                        lichKham.loai_lich_kham === 'Tái khám' ? 'bg-green-100 text-green-700' :
                                                            lichKham.loai_lich_kham === 'Khám xin việc' ? 'bg-orange-100 text-orange-700' :
                                                                'bg-blue-100 text-blue-700'
                                                        }`}>
                                                        {lichKham.loai_lich_kham === 'Khám định kỳ' && '📅'}
                                                        {lichKham.loai_lich_kham === 'Tái khám' && '🔄'}
                                                        {lichKham.loai_lich_kham === 'Khám xin việc' && '💼'}
                                                    </span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {lichKham.benh_nhan?.ho_ten || 'N/A'}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        {lichKham.benh_nhan?.so_dien_thoai || 'N/A'}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">
                                                {formatDate(lichKham.ngay_kham)}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {lichKham.gio_kham}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">
                                                {lichKham.bac_si?.ho_ten || 'N/A'}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {lichKham.bac_si?.chuyen_khoa?.ten_chuyen_khoa || 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(lichKham.trang_thai)}`}>
                                                {lichKham.trang_thai}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={() => {
                                                        setSelectedLichKham(lichKham);
                                                        setShowDetailModal(true);
                                                    }}
                                                    className="text-blue-600 hover:text-blue-900"
                                                    title="Xem chi tiết"
                                                >
                                                    <Eye className="h-5 w-5" />
                                                </button>
                                                {lichKham.trang_thai === 'Chờ xác nhận' && (
                                                    <>
                                                        <button
                                                            onClick={() => {
                                                                setSelectedLichKham(lichKham);
                                                                setShowConfirmModal(true);
                                                            }}
                                                            className="text-green-600 hover:text-green-900"
                                                            title="Xác nhận"
                                                        >
                                                            <CheckCircle className="h-5 w-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => {
                                                                setSelectedLichKham(lichKham);
                                                                setShowCancelModal(true);
                                                            }}
                                                            className="text-red-600 hover:text-red-900"
                                                            title="Hủy"
                                                        >
                                                            <XCircle className="h-5 w-5" />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* Pagination */}
                        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                            <div className="flex-1 flex justify-between sm:hidden">
                                <button
                                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                                    disabled={pagination.page === 1}
                                    className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                                >
                                    Trước
                                </button>
                                <button
                                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                                    disabled={pagination.page === pagination.totalPages}
                                    className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
                                >
                                    Sau
                                </button>
                            </div>
                            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                                <div>
                                    <p className="text-sm text-gray-700">
                                        Hiển thị <span className="font-medium">{(pagination.page - 1) * pagination.limit + 1}</span> đến{' '}
                                        <span className="font-medium">
                                            {Math.min(pagination.page * pagination.limit, pagination.total)}
                                        </span>{' '}
                                        trong tổng số <span className="font-medium">{pagination.total}</span> kết quả
                                    </p>
                                </div>
                                <div>
                                    <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                                        <button
                                            onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                                            disabled={pagination.page === 1}
                                            className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                                        >
                                            Trước
                                        </button>
                                        {[...Array(pagination.totalPages)].map((_, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setPagination(prev => ({ ...prev, page: index + 1 }))}
                                                className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${pagination.page === index + 1
                                                    ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                                                    : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                                                    }`}
                                            >
                                                {index + 1}
                                            </button>
                                        ))}
                                        <button
                                            onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                                            disabled={pagination.page === pagination.totalPages}
                                            className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                                        >
                                            Sau
                                        </button>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Detail Modal */}
            {showDetailModal && selectedLichKham && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-5 border w-full max-w-2xl shadow-lg rounded-md bg-white">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-medium text-gray-900">Chi tiết lịch khám</h3>
                            <button
                                onClick={() => {
                                    setShowDetailModal(false);
                                    setSelectedLichKham(null);
                                }}
                                className="text-gray-400 hover:text-gray-500"
                            >
                                <XCircle className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Mã lịch khám</label>
                                    <p className="mt-1 text-sm text-gray-900">{selectedLichKham.ma_dat_lich}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Trạng thái</label>
                                    <span className={`mt-1 inline-block px-2 py-1 text-xs leading-5 font-semibold rounded-full ${getStatusColor(selectedLichKham.trang_thai)}`}>
                                        {selectedLichKham.trang_thai}
                                    </span>
                                </div>
                            </div>

                            {/* Loại lịch khám - Badge nổi bật */}
                            {selectedLichKham.loai_lich_kham && selectedLichKham.loai_lich_kham !== 'Khám thường' && (
                                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500 p-4 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">
                                            {selectedLichKham.loai_lich_kham === 'Khám định kỳ' && '📅'}
                                            {selectedLichKham.loai_lich_kham === 'Tái khám' && '🔄'}
                                            {selectedLichKham.loai_lich_kham === 'Khám xin việc' && '💼'}
                                        </span>
                                        <div>
                                            <p className="text-xs font-medium text-gray-600">Loại lịch khám</p>
                                            <p className={`text-sm font-bold ${selectedLichKham.loai_lich_kham === 'Khám định kỳ' ? 'text-purple-700' :
                                                selectedLichKham.loai_lich_kham === 'Tái khám' ? 'text-green-700' :
                                                    'text-orange-700'
                                                }`}>
                                                {selectedLichKham.loai_lich_kham}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="border-t pt-4">
                                <h4 className="text-sm font-medium text-gray-900 mb-2">Thông tin bệnh nhân</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Họ tên</label>
                                        <p className="mt-1 text-sm text-gray-900">{selectedLichKham.benh_nhan?.ho_ten || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Số điện thoại</label>
                                        <p className="mt-1 text-sm text-gray-900">{selectedLichKham.benh_nhan?.so_dien_thoai || 'N/A'}</p>
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Email</label>
                                        <p className="mt-1 text-sm text-gray-900">{selectedLichKham.benh_nhan?.email || 'N/A'}</p>
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Địa chỉ</label>
                                        <p className="mt-1 text-sm text-gray-900">{selectedLichKham.benh_nhan?.dia_chi || 'N/A'}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t pt-4">
                                <h4 className="text-sm font-medium text-gray-900 mb-2">Thông tin khám</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Ngày khám</label>
                                        <p className="mt-1 text-sm text-gray-900">{formatDate(selectedLichKham.ngay_kham)}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Giờ khám</label>
                                        <p className="mt-1 text-sm text-gray-900">{selectedLichKham.gio_kham}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Bác sĩ</label>
                                        <p className="mt-1 text-sm text-gray-900">{selectedLichKham.bac_si?.ho_ten || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Chuyên khoa</label>
                                        <p className="mt-1 text-sm text-gray-900">{selectedLichKham.bac_si?.chuyen_khoa?.ten_chuyen_khoa || 'N/A'}</p>
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Lý do khám</label>
                                        <p className="mt-1 text-sm text-gray-900">{selectedLichKham.ly_do_kham}</p>
                                    </div>
                                    {selectedLichKham.ghi_chu && (
                                        <div className="col-span-2">
                                            <label className="block text-sm font-medium text-gray-700">Ghi chú</label>
                                            <p className="mt-1 text-sm text-gray-900">{selectedLichKham.ghi_chu}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => {
                                    setShowDetailModal(false);
                                    setSelectedLichKham(null);
                                }}
                                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Confirm Modal */}
            {showConfirmModal && selectedLichKham && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-medium text-gray-900">Xác nhận lịch khám</h3>
                            <button
                                onClick={() => {
                                    setShowConfirmModal(false);
                                    setSelectedLichKham(null);
                                    setActionNote('');
                                }}
                                className="text-gray-400 hover:text-gray-500"
                            >
                                <XCircle className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="mb-4">
                            <p className="text-sm text-gray-600 mb-2">
                                Xác nhận lịch khám cho bệnh nhân: <strong>{selectedLichKham.benh_nhan?.ho_ten || 'N/A'}</strong>
                            </p>
                            <p className="text-sm text-gray-600">
                                Ngày: <strong>{formatDate(selectedLichKham.ngay_kham)}</strong> - Giờ: <strong>{selectedLichKham.gio_kham}</strong>
                            </p>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Ghi chú (không bắt buộc)
                            </label>
                            <textarea
                                value={actionNote}
                                onChange={(e) => setActionNote(e.target.value)}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Nhập ghi chú..."
                            />
                        </div>

                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowConfirmModal(false);
                                    setSelectedLichKham(null);
                                    setActionNote('');
                                }}
                                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleXacNhan}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                            >
                                Xác nhận
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Cancel Modal */}
            {showCancelModal && selectedLichKham && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-medium text-gray-900">Hủy lịch khám</h3>
                            <button
                                onClick={() => {
                                    setShowCancelModal(false);
                                    setSelectedLichKham(null);
                                    setActionNote('');
                                }}
                                className="text-gray-400 hover:text-gray-500"
                            >
                                <XCircle className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="mb-4">
                            <p className="text-sm text-gray-600 mb-2">
                                Hủy lịch khám cho bệnh nhân: <strong>{selectedLichKham.benh_nhan?.ho_ten || 'N/A'}</strong>
                            </p>
                            <p className="text-sm text-gray-600">
                                Ngày: <strong>{formatDate(selectedLichKham.ngay_kham)}</strong> - Giờ: <strong>{selectedLichKham.gio_kham}</strong>
                            </p>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Lý do hủy <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                value={actionNote}
                                onChange={(e) => setActionNote(e.target.value)}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                                placeholder="Nhập lý do hủy..."
                                required
                            />
                        </div>

                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowCancelModal(false);
                                    setSelectedLichKham(null);
                                    setActionNote('');
                                }}
                                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                            >
                                Đóng
                            </button>
                            <button
                                onClick={handleHuy}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                            >
                                Hủy lịch
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LichKham;
