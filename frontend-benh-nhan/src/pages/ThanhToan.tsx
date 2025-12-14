import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { CreditCard, Calendar, DollarSign, CheckCircle, XCircle, Clock, FileText, Download, Eye } from 'lucide-react';
import thanhToanApi from '@/api/thanhToanApi';

const ThanhToan = () => {
    const [payments, setPayments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // all, paid, unpaid
    const [selectedPayment, setSelectedPayment] = useState<any>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    useEffect(() => {
        fetchPayments();
    }, []);

    const fetchPayments = async () => {
        try {
            setLoading(true);
            const response: any = await thanhToanApi.layDanhSach();

            console.log('📦 Response thanh toán RAW:', response);
            console.log('📦 Response type:', typeof response);
            console.log('📦 Response keys:', Object.keys(response || {}));

            // ✅ Axios interceptor đã unwrap, response trực tiếp là object
            if (response && response.thanhtoans && Array.isArray(response.thanhtoans)) {
                console.log('✅ Format 1: response.thanhtoans', response.thanhtoans);
                setPayments(response.thanhtoans);
            } else if (response && response.data && Array.isArray(response.data.thanhtoans)) {
                console.log('✅ Format 2: response.data.thanhtoans', response.data.thanhtoans);
                setPayments(response.data.thanhtoans);
            } else if (response && response.data && Array.isArray(response.data)) {
                console.log('✅ Format 3: response.data (array)', response.data);
                setPayments(response.data);
            } else if (Array.isArray(response)) {
                console.log('✅ Format 4: response (array)', response);
                setPayments(response);
            } else {
                console.warn('⚠️ Response format không nhận diện được:', response);
                setPayments([]);
            }
        } catch (error: any) {
            console.error('❌ Lỗi tải thanh toán:', error);
            console.error('❌ Error response:', error.response);
            toast.error('Không thể tải danh sách thanh toán');
            setPayments([]);
        } finally {
            setLoading(false);
        }
    };

    const handleOnlinePayment = async (id: number) => {
        try {
            toast.info('Đang tạo liên kết thanh toán...');
            const response: any = await thanhToanApi.taoThanhToanOnlineHoaDon(id);

            if (response.paymentUrl) {
                toast.success('Đang chuyển đến cổng thanh toán VNPay...');
                // Chuyển đến trang thanh toán VNPay
                window.location.href = response.paymentUrl;
            } else {
                toast.error('Không nhận được link thanh toán');
            }
        } catch (error: any) {
            console.error('Lỗi tạo thanh toán online:', error);
            toast.error(error.response?.data?.message || error.message || 'Không thể tạo thanh toán online');
        }
    };

    const handleDownloadInvoice = async (id: number, maThanhToan: string) => {
        try {
            toast.info('Đang tạo hóa đơn...');
            const response = await thanhToanApi.taiHoaDon(id);

            // Tạo blob URL và download
            const blob = new Blob([response as any], { type: 'application/pdf' });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `HoaDon_${maThanhToan}.pdf`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);

            toast.success('Tải hóa đơn thành công!');
        } catch (error: any) {
            console.error('Lỗi tải hóa đơn:', error);
            toast.error('Không thể tải hóa đơn');
        }
    }; const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('vi-VN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusBadge = (status: string) => {
        const statusConfig: any = {
            'Chưa thanh toán': { bg: 'bg-[#EF9A9A]', bgOpacity: 'bg-opacity-20', text: 'text-[#EF9A9A]', icon: XCircle },
            'Đã thanh toán': { bg: 'bg-[#A5D6A7]', bgOpacity: 'bg-opacity-20', text: 'text-[#A5D6A7]', icon: CheckCircle },
            'Đang xử lý': { bg: 'bg-[#FFB74D]', bgOpacity: 'bg-opacity-20', text: 'text-[#FFB74D]', icon: Clock },
        };

        const config = statusConfig[status] || statusConfig['Chưa thanh toán'];
        const Icon = config.icon;

        return (
            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold ${config.bg} ${config.bgOpacity} ${config.text}`}>
                <Icon size={16} />
                {status}
            </span>
        );
    };

    const filteredPayments = payments.filter(payment => {
        if (filter === 'all') return true;
        if (filter === 'paid') return payment.trang_thai === 'Đã thanh toán';
        if (filter === 'unpaid') return payment.trang_thai === 'Chưa thanh toán';
        return true;
    });

    // Phân trang
    const totalPages = Math.ceil(filteredPayments.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedPayments = filteredPayments.slice(startIndex, endIndex);

    // Reset về trang 1 khi thay đổi filter
    useEffect(() => {
        setCurrentPage(1);
    }, [filter]);

    const totalUnpaid = payments
        .filter(p => p.trang_thai === 'Chưa thanh toán')
        .reduce((sum, p) => sum + parseFloat(p.tong_tien || 0), 0);

    const totalPaid = payments
        .filter(p => p.trang_thai === 'Đã thanh toán')
        .reduce((sum, p) => sum + parseFloat(p.tong_tien || 0), 0);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#90CAF9]"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl md:text-4xl font-bold text-[#424242] mb-3">Thanh Toán</h1>
                <p className="text-[#757575] text-lg">Quản lý và thanh toán các hóa đơn của bạn</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-[#757575] text-sm font-semibold">Tổng hóa đơn</p>
                            <p className="text-4xl font-bold text-[#90CAF9] mt-3">{payments.length}</p>
                        </div>
                        <div className="bg-[#90CAF9] bg-opacity-20 p-4 rounded-2xl">
                            <FileText className="text-[#90CAF9]" size={28} />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-[#757575] text-sm font-semibold">Chưa thanh toán</p>
                            <p className="text-2xl font-bold text-[#EF9A9A] mt-3">{formatCurrency(totalUnpaid)}</p>
                        </div>
                        <div className="bg-[#EF9A9A] bg-opacity-20 p-4 rounded-2xl">
                            <XCircle className="text-[#EF9A9A]" size={28} />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-[#757575] text-sm font-semibold">Đã thanh toán</p>
                            <p className="text-2xl font-bold text-[#A5D6A7] mt-3">{formatCurrency(totalPaid)}</p>
                        </div>
                        <div className="bg-[#A5D6A7] bg-opacity-20 p-4 rounded-2xl">
                            <CheckCircle className="text-[#A5D6A7]" size={28} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6">
                <div className="flex flex-wrap gap-3">
                    {[
                        { key: 'all', label: 'Tất cả' },
                        { key: 'unpaid', label: 'Chưa thanh toán' },
                        { key: 'paid', label: 'Đã thanh toán' },
                    ].map(tab => (
                        <button
                            key={tab.key}
                            onClick={() => setFilter(tab.key)}
                            className={`px-6 py-3 rounded-2xl font-semibold transition-all duration-300 ${filter === tab.key
                                ? 'bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white shadow-[0_4px_15px_rgba(144,202,249,0.4)]'
                                : 'bg-[#F5F5F5] text-[#757575] hover:bg-[#90CAF9] hover:bg-opacity-20 hover:text-[#90CAF9]'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Payments List */}
            {filteredPayments.length === 0 ? (
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-16 text-center">
                    <CreditCard className="mx-auto mb-6 text-[#90CAF9]" size={80} />
                    <h3 className="text-2xl font-bold text-[#424242] mb-3">
                        Không có hóa đơn nào
                    </h3>
                    <p className="text-[#757575] text-lg">
                        {filter === 'all'
                            ? 'Bạn chưa có hóa đơn nào'
                            : `Không có hóa đơn ${filter === 'paid' ? 'đã thanh toán' : 'chưa thanh toán'}`
                        }
                    </p>
                </div>
            ) : (
                <>
                    <div className="grid gap-5">
                        {paginatedPayments.map((payment) => (
                            <div
                                key={payment.id}
                                className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                                    <div className="flex-1 space-y-4">
                                        {/* Mã hóa đơn */}
                                        <div className="flex items-center gap-4">
                                            <div className="bg-[#CE93D8] bg-opacity-20 p-3 rounded-2xl">
                                                <FileText className="text-[#CE93D8]" size={22} />
                                            </div>
                                            <div>
                                                <p className="text-sm text-[#757575] font-medium">Mã hóa đơn</p>
                                                <p className="font-bold text-[#424242] text-lg">#{payment.id}</p>
                                            </div>
                                        </div>

                                        {/* Lịch hẹn */}
                                        {payment.LichHen && (
                                            <div className="flex items-center gap-4">
                                                <div className="bg-[#90CAF9] bg-opacity-20 p-3 rounded-2xl">
                                                    <Calendar className="text-[#90CAF9]" size={22} />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-[#757575] font-medium">Lịch khám</p>
                                                    <p className="font-bold text-[#424242] text-lg">
                                                        {formatDate(payment.LichHen.ngay_kham)} - {payment.LichHen.gio_kham}
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Số tiền */}
                                        <div className="flex items-center gap-4">
                                            <div className="bg-[#A5D6A7] bg-opacity-20 p-3 rounded-2xl">
                                                <DollarSign className="text-[#A5D6A7]" size={22} />
                                            </div>
                                            <div>
                                                <p className="text-sm text-[#757575] font-medium">Tổng tiền</p>
                                                <p className="text-2xl font-bold text-[#A5D6A7]">
                                                    {formatCurrency(parseFloat(payment.tong_tien))}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Phương thức thanh toán */}
                                        {payment.phuong_thuc_thanh_toan && (
                                            <div className="flex items-center gap-4">
                                                <div className="bg-[#FFB74D] bg-opacity-20 p-3 rounded-2xl">
                                                    <CreditCard className="text-[#FFB74D]" size={22} />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-[#757575] font-medium">Phương thức</p>
                                                    <p className="font-bold text-[#424242] text-lg">
                                                        {payment.phuong_thuc_thanh_toan}
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Status & Actions */}
                                    <div className="flex flex-col items-end gap-4">
                                        {getStatusBadge(payment.trang_thai)}

                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => setSelectedPayment(payment)}
                                                className="px-5 py-3 bg-[#90CAF9] bg-opacity-20 text-[#90CAF9] rounded-2xl hover:bg-opacity-30 transition-all duration-300 flex items-center gap-2 font-semibold"
                                            >
                                                <Eye size={18} />
                                                Chi tiết
                                            </button>

                                            {payment.trang_thai === 'Chưa thanh toán' && (
                                                <button
                                                    onClick={() => handleOnlinePayment(payment.id)}
                                                    className="px-5 py-3 bg-gradient-to-r from-[#4CAF50] to-[#66BB6A] text-white rounded-2xl hover:shadow-[0_8px_20px_rgba(76,175,80,0.4)] transition-all duration-300 flex items-center gap-2 font-semibold hover:-translate-y-0.5"
                                                >
                                                    <CreditCard size={18} />
                                                    Thanh toán Online
                                                </button>
                                            )}

                                            {payment.trang_thai === 'Đã thanh toán' && (
                                                <button
                                                    onClick={() => handleDownloadInvoice(payment.id, payment.ma_thanh_toan)}
                                                    className="px-5 py-3 bg-[#A5D6A7] bg-opacity-20 text-[#A5D6A7] rounded-2xl hover:bg-opacity-30 transition-all duration-300 flex items-center gap-2 font-semibold"
                                                >
                                                    <Download size={18} />
                                                    Tải hóa đơn
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 mt-6">
                            <div className="flex items-center justify-between">
                                <p className="text-[#757575] font-medium">
                                    Hiển thị {startIndex + 1} - {Math.min(endIndex, filteredPayments.length)} trong tổng số {filteredPayments.length} hóa đơn
                                </p>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                        disabled={currentPage === 1}
                                        className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${currentPage === 1
                                                ? 'bg-[#F5F5F5] text-[#BDBDBD] cursor-not-allowed'
                                                : 'bg-[#90CAF9] bg-opacity-20 text-[#90CAF9] hover:bg-opacity-30'
                                            }`}
                                    >
                                        ← Trước
                                    </button>

                                    <div className="flex gap-2">
                                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                            <button
                                                key={page}
                                                onClick={() => setCurrentPage(page)}
                                                className={`w-10 h-10 rounded-xl font-bold transition-all duration-300 ${currentPage === page
                                                        ? 'bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white shadow-[0_4px_15px_rgba(144,202,249,0.4)]'
                                                        : 'bg-[#F5F5F5] text-[#757575] hover:bg-[#90CAF9] hover:bg-opacity-20 hover:text-[#90CAF9]'
                                                    }`}
                                            >
                                                {page}
                                            </button>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                        disabled={currentPage === totalPages}
                                        className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${currentPage === totalPages
                                                ? 'bg-[#F5F5F5] text-[#BDBDBD] cursor-not-allowed'
                                                : 'bg-[#90CAF9] bg-opacity-20 text-[#90CAF9] hover:bg-opacity-30'
                                            }`}
                                    >
                                        Sau →
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Detail Modal */}
            {selectedPayment && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-800">Chi tiết hóa đơn</h2>
                            <button
                                onClick={() => setSelectedPayment(null)}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Mã hóa đơn</p>
                                        <p className="font-semibold text-gray-800">#{selectedPayment.id}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Trạng thái</p>
                                        {getStatusBadge(selectedPayment.trang_thai)}
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Tổng tiền</p>
                                        <p className="text-xl font-bold text-green-600">
                                            {formatCurrency(parseFloat(selectedPayment.tong_tien))}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">Phương thức</p>
                                        <p className="font-semibold text-gray-800">
                                            {selectedPayment.phuong_thuc_thanh_toan || 'Chưa có'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {selectedPayment.LichHen && (
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-2">Thông tin lịch khám</h3>
                                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                                        <p className="text-gray-700">
                                            <span className="font-medium">Bác sĩ:</span> {selectedPayment.LichHen.BacSi?.ho_ten}
                                        </p>
                                        <p className="text-gray-700">
                                            <span className="font-medium">Ngày khám:</span> {formatDate(selectedPayment.LichHen.ngay_kham)}
                                        </p>
                                        <p className="text-gray-700">
                                            <span className="font-medium">Giờ khám:</span> {selectedPayment.LichHen.gio_kham}
                                        </p>
                                    </div>
                                </div>
                            )}

                            {selectedPayment.ghi_chu && (
                                <div>
                                    <h3 className="font-semibold text-gray-800 mb-2">Ghi chú</h3>
                                    <div className="text-gray-700 bg-gray-50 p-4 rounded-lg space-y-2">
                                        {(() => {
                                            try {
                                                const ghiChu = JSON.parse(selectedPayment.ghi_chu);
                                                return (
                                                    <>
                                                        {ghiChu.ten_goi && (
                                                            <p><span className="font-medium">Gói khám:</span> {ghiChu.ten_goi}</p>
                                                        )}
                                                        {ghiChu.loai_hinh && (
                                                            <p><span className="font-medium">Loại hình:</span> {ghiChu.loai_hinh}</p>
                                                        )}
                                                        {ghiChu.loai_kham && (
                                                            <p><span className="font-medium">Loại khám:</span> {ghiChu.loai_kham}</p>
                                                        )}
                                                        {ghiChu.cong_ty && (
                                                            <p><span className="font-medium">Công ty:</span> {ghiChu.cong_ty}</p>
                                                        )}
                                                        {ghiChu.vi_tri && (
                                                            <p><span className="font-medium">Vị trí:</span> {ghiChu.vi_tri}</p>
                                                        )}
                                                        {ghiChu.ngay_kham && (
                                                            <p><span className="font-medium">Ngày khám:</span> {formatDate(ghiChu.ngay_kham)}</p>
                                                        )}
                                                        {ghiChu.gio_kham && (
                                                            <p><span className="font-medium">Giờ khám:</span> {ghiChu.gio_kham}</p>
                                                        )}
                                                    </>
                                                );
                                            } catch (e) {
                                                // Nếu không phải JSON, hiển thị text thường
                                                return <p>{selectedPayment.ghi_chu}</p>;
                                            }
                                        })()}
                                    </div>
                                </div>
                            )}

                            <div className="pt-4 border-t flex gap-3">
                                {selectedPayment.trang_thai === 'Chưa thanh toán' && (
                                    <button
                                        onClick={() => {
                                            handlePayment(selectedPayment.id);
                                            setSelectedPayment(null);
                                        }}
                                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                    >
                                        Thanh toán ngay
                                    </button>
                                )}
                                <button
                                    onClick={() => setSelectedPayment(null)}
                                    className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                                >
                                    Đóng
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ThanhToan;
