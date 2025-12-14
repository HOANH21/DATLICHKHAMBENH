import { useState, useEffect } from 'react';
import { Search, CreditCard, DollarSign, Calendar, User, CheckCircle } from 'lucide-react';
import leTanApi from '@/api/leTanApi';
import { toast } from 'react-toastify';

interface HoaDonItem {
    id: number;
    ma_thanh_toan: string;
    ngay_tao: string;
    tong_tien: number;
    thanh_tien: number;
    trang_thai: string;
    benhNhan: {
        nguoiDung: {
            ho_ten: string;
            so_dien_thoai: string;
        };
    };
    datLich?: {
        ma_dat_lich: string;
        ngay_kham: string;
        bacSi: {
            nguoiDung: {
                ho_ten: string;
            };
        };
    };
}

const ThanhToan = () => {
    const [loading, setLoading] = useState(false);
    const [hoaDonList, setHoaDonList] = useState<HoaDonItem[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedHoaDon, setSelectedHoaDon] = useState<HoaDonItem | null>(null);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('Tiền mặt');
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0
    });

    useEffect(() => {
        fetchHoaDonChuaThanhToan();
    }, [pagination.page, searchTerm]);

    const fetchHoaDonChuaThanhToan = async () => {
        try {
            setLoading(true);
            const response = await leTanApi.getHoaDon({
                trang_thai: 'Chưa thanh toán',
                page: pagination.page,
                limit: pagination.limit,
                ma_hoa_don: searchTerm || undefined,
                ten_benh_nhan: searchTerm || undefined
            });

            setHoaDonList(response.data.danhSach || []);
            setPagination(prev => ({
                ...prev,
                total: response.data.tongSo || 0,
                totalPages: response.data.tongSoTrang || 0
            }));
        } catch (error: any) {
            console.error('Lỗi khi tải hóa đơn:', error);
            toast.error('Không thể tải danh sách hóa đơn');
        } finally {
            setLoading(false);
        }
    };

    const handleThanhToan = async () => {
        if (!selectedHoaDon) return;

        try {
            await leTanApi.xacNhanThanhToan(selectedHoaDon.id, {
                phuong_thuc_thanh_toan: paymentMethod
            });

            toast.success('Thanh toán thành công!');
            setShowPaymentModal(false);
            setSelectedHoaDon(null);
            setPaymentMethod('Tiền mặt');
            fetchHoaDonChuaThanhToan();
        } catch (error: any) {
            console.error('Lỗi khi thanh toán:', error);
            toast.error(error.response?.data?.message || 'Không thể xác nhận thanh toán');
        }
    };

    // Không cần filter nữa vì backend đã filter
    const filteredList = hoaDonList;

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(amount);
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
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Thanh toán nhanh</h1>
                <p className="text-gray-600">Xác nhận thanh toán cho hóa đơn chưa thanh toán</p>
            </div>

            {/* Search */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Tìm theo mã hóa đơn, tên bệnh nhân, số điện thoại..."
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setPagination(prev => ({ ...prev, page: 1 }));
                        }}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Chưa thanh toán</p>
                            <p className="text-2xl font-bold text-orange-600">{filteredList.length}</p>
                        </div>
                        <div className="p-3 bg-orange-100 rounded-lg">
                            <CreditCard className="h-8 w-8 text-orange-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Tổng tiền</p>
                            <p className="text-2xl font-bold text-blue-600">
                                {formatCurrency(filteredList.reduce((sum, hd) => sum + (hd.thanh_tien || hd.tong_tien || 0), 0))}
                            </p>
                        </div>
                        <div className="p-3 bg-blue-100 rounded-lg">
                            <DollarSign className="h-8 w-8 text-blue-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Đã xử lý hôm nay</p>
                            <p className="text-2xl font-bold text-green-600">0</p>
                        </div>
                        <div className="p-3 bg-green-100 rounded-lg">
                            <CheckCircle className="h-8 w-8 text-green-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* List */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    </div>
                ) : filteredList.length === 0 ? (
                    <div className="text-center py-12">
                        <CreditCard className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">Không có hóa đơn</h3>
                        <p className="mt-1 text-sm text-gray-500">
                            {searchTerm ? 'Không tìm thấy hóa đơn phù hợp.' : 'Không có hóa đơn chưa thanh toán.'}
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-200">
                        {filteredList.map((hoaDon) => (
                            <div key={hoaDon.id} className="p-6 hover:bg-gray-50 transition-colors">
                                <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center space-x-4 mb-2">
                                            <span className="text-lg font-semibold text-gray-900">
                                                {hoaDon.ma_thanh_toan}
                                            </span>
                                            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-orange-100 text-orange-800">
                                                Chưa thanh toán
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                                            <div className="flex items-center">
                                                <User className="h-4 w-4 mr-2" />
                                                <span>{hoaDon.benhNhan?.nguoiDung?.ho_ten || 'N/A'}</span>
                                            </div>
                                            <div className="flex items-center">
                                                <Calendar className="h-4 w-4 mr-2" />
                                                <span>{formatDate(hoaDon.ngay_tao)}</span>
                                            </div>
                                            <div className="flex items-center">
                                                <DollarSign className="h-4 w-4 mr-2" />
                                                <span className="font-semibold text-blue-600">
                                                    {formatCurrency(hoaDon.thanh_tien || hoaDon.tong_tien)}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={() => {
                                            setSelectedHoaDon(hoaDon);
                                            setShowPaymentModal(true);
                                        }}
                                        className="ml-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center"
                                    >
                                        <CheckCircle className="h-5 w-5 mr-2" />
                                        Thanh toán
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {!loading && filteredList.length > 0 && pagination.totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                        <div className="text-sm text-gray-700">
                            Hiển thị {(pagination.page - 1) * pagination.limit + 1} -{' '}
                            {Math.min(pagination.page * pagination.limit, pagination.total)} trong tổng số{' '}
                            {pagination.total}
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                                disabled={pagination.page === 1}
                                className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                            >
                                ← Trước
                            </button>
                            <div className="flex items-center gap-2 px-4 py-2 bg-teal-50 border-2 border-teal-500 rounded-lg">
                                <span className="font-semibold text-teal-700">Trang</span>
                                <span className="font-bold text-teal-900 text-lg">{pagination.page}</span>
                                <span className="text-teal-600">/</span>
                                <span className="font-bold text-teal-900 text-lg">{pagination.totalPages}</span>
                            </div>
                            <button
                                onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                                disabled={pagination.page === pagination.totalPages}
                                className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                            >
                                Sau →
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Payment Modal */}
            {showPaymentModal && selectedHoaDon && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
                        <div className="mb-4">
                            <h3 className="text-lg font-medium text-gray-900">Xác nhận thanh toán</h3>
                        </div>

                        <div className="mb-4">
                            <p className="text-sm text-gray-600 mb-2">
                                Mã hóa đơn: <strong>{selectedHoaDon.ma_thanh_toan}</strong>
                            </p>
                            <p className="text-sm text-gray-600 mb-2">
                                Bệnh nhân: <strong>{selectedHoaDon.benhNhan?.nguoiDung?.ho_ten}</strong>
                            </p>
                            <p className="text-sm text-gray-600">
                                Tổng tiền: <strong className="text-blue-600">{formatCurrency(selectedHoaDon.thanh_tien || selectedHoaDon.tong_tien)}</strong>
                            </p>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Phương thức thanh toán <span className="text-red-500">*</span>
                            </label>
                            <select
                                value={paymentMethod}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="Tiền mặt">Tiền mặt</option>
                                <option value="Chuyển khoản">Chuyển khoản</option>
                                <option value="Thẻ">Thẻ</option>
                                <option value="BHYT">Bảo hiểm y tế</option>
                            </select>
                        </div>

                        <div className="flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowPaymentModal(false);
                                    setSelectedHoaDon(null);
                                    setPaymentMethod('Tiền mặt');
                                }}
                                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleThanhToan}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                            >
                                Xác nhận thanh toán
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ThanhToan;
