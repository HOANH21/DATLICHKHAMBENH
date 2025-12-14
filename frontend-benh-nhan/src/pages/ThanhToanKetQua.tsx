import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, XCircle, Clock, AlertCircle, Home, Calendar, FileText, Loader2 } from 'lucide-react';
import api from '@/api/axiosClient';

interface PaymentResult {
    success: boolean;
    ma_thanh_toan: string;
    so_tien: number;
    trang_thai: string;
    transaction_id?: string;
    loai_dich_vu?: string;
    ngay_tao?: string;
    payment_gateway?: string;
    id?: number;
    dat_lich_id?: number;
}

const ThanhToanKetQua = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null);

    useEffect(() => {
        verifyPayment();
    }, []);

    const verifyPayment = async () => {
        try {
            // Lấy tất cả query params từ VNPay callback
            const params: Record<string, string> = {};
            searchParams.forEach((value, key) => {
                params[key] = value;
            });

            console.log('📥 Callback params:', params);

            // Lấy mã thanh toán từ params
            const maThanhtoan = params.ma || params.vnp_TxnRef;

            if (!maThanhtoan) {
                throw new Error('Không tìm thấy mã thanh toán');
            }

            // ✅ GỌI API KIỂM TRA TRẠNG THÁI TỪNG DATABASE
            console.log('🔍 Đang kiểm tra trạng thái thanh toán:', maThanhtoan);

            const response = await api.get(`/thanhtoan/kiem-tra/${maThanhtoan}`);

            console.log('📦 Kết quả từ API:', response);

            if (response.success && response.data) {
                // API trả về { success, data: { thanhtoan, is_paid } }
                const thanhToan = response.data.thanhtoan || response.data;

                // Kiểm tra trạng thái thanh toán từ database
                const isSuccess = thanhToan.trang_thai === 'Đã thanh toán';

                setPaymentResult({
                    success: isSuccess,
                    ma_thanh_toan: thanhToan.ma_thanh_toan,
                    so_tien: parseFloat(thanhToan.tong_tien || thanhToan.so_tien || 0),
                    trang_thai: thanhToan.trang_thai,
                    transaction_id: thanhToan.transaction_id,
                    loai_dich_vu: thanhToan.loai_dich_vu,
                    ngay_tao: thanhToan.ngay_tao,
                    payment_gateway: thanhToan.payment_gateway || 'VNPay',
                    id: thanhToan.id,
                    dat_lich_id: thanhToan.dat_lich_id
                });

                if (isSuccess) {
                    // Xóa pending payment từ localStorage
                    localStorage.removeItem('pending_payment');
                    console.log('✅ Thanh toán đã được xác nhận trong database!');
                } else {
                    console.log('⚠️ Trạng thái:', thanhToan.trang_thai);
                }
            } else {
                // Fallback: Parse từ URL params nếu không gọi được API
                const responseCode = params.vnp_ResponseCode || params.code || '00';
                const amount = parseInt(params.vnp_Amount || '0') / 100;

                setPaymentResult({
                    success: responseCode === '00',
                    ma_thanh_toan: maThanhtoan,
                    so_tien: amount,
                    trang_thai: responseCode === '00' ? 'Đã thanh toán' : 'Thất bại',
                    transaction_id: params.vnp_TransactionNo || params.vnp_BankTranNo,
                    loai_dich_vu: 'Khám xin việc',
                    ngay_tao: new Date().toISOString(),
                    payment_gateway: 'VNPay'
                });
            }
        } catch (error: any) {
            console.error('Payment verification error:', error);
            setPaymentResult({
                success: false,
                ma_thanh_toan: 'N/A',
                so_tien: 0,
                trang_thai: 'Lỗi xác thực'
            });
            console.error('❌ Lỗi xác thực thanh toán:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusIcon = () => {
        if (!paymentResult) return null;

        if (paymentResult.success) {
            return (
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                    <CheckCircle className="w-16 h-16 text-green-600" />
                </div>
            );
        } else {
            return (
                <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <XCircle className="w-16 h-16 text-red-600" />
                </div>
            );
        }
    };

    const getStatusMessage = () => {
        if (!paymentResult) return null;

        if (paymentResult.success) {
            return (
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-3">
                        Thanh toán thành công! 🎉
                    </h1>
                    <p className="text-lg text-gray-600">
                        Cảm ơn bạn đã sử dụng dịch vụ. Đơn đặt khám của bạn đã được xác nhận.
                    </p>
                </div>
            );
        } else {
            return (
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-3">
                        Thanh toán không thành công 😔
                    </h1>
                    <p className="text-lg text-gray-600">
                        Giao dịch của bạn chưa được hoàn tất. Vui lòng thử lại.
                    </p>
                </div>
            );
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
                    <p className="mt-4 text-gray-600">Đang xác thực thanh toán...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Status Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                    {getStatusIcon()}
                    {getStatusMessage()}

                    {/* Payment Details */}
                    {paymentResult && (
                        <div className="bg-gray-50 rounded-xl p-6 mb-8 space-y-4">
                            <h3 className="font-semibold text-gray-900 text-lg mb-4 flex items-center">
                                <FileText className="w-5 h-5 mr-2 text-blue-600" />
                                Chi tiết giao dịch
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Mã thanh toán</p>
                                    <p className="font-mono font-semibold text-gray-900">
                                        {paymentResult.ma_thanh_toan}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Số tiền</p>
                                    <p className="text-2xl font-bold text-blue-600">
                                        {(paymentResult.so_tien || 0).toLocaleString('vi-VN')}đ
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-600 mb-1">Trạng thái</p>
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${paymentResult.success
                                        ? 'bg-green-100 text-green-700'
                                        : 'bg-red-100 text-red-700'
                                        }`}>
                                        {paymentResult.trang_thai}
                                    </span>
                                </div>

                                {paymentResult.transaction_id && (
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Mã giao dịch</p>
                                        <p className="font-mono text-sm text-gray-900">
                                            {paymentResult.transaction_id}
                                        </p>
                                    </div>
                                )}

                                {paymentResult.loai_dich_vu && (
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Loại dịch vụ</p>
                                        <p className="font-medium text-gray-900">
                                            {paymentResult.loai_dich_vu}
                                        </p>
                                    </div>
                                )}

                                {paymentResult.payment_gateway && (
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Phương thức</p>
                                        <p className="font-medium text-gray-900">
                                            {paymentResult.payment_gateway}
                                        </p>
                                    </div>
                                )}

                                {paymentResult.ngay_tao && (
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">Thời gian</p>
                                        <p className="text-sm text-gray-900">
                                            {new Date(paymentResult.ngay_tao).toLocaleString('vi-VN')}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Next Steps */}
                    {paymentResult?.success && (
                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 mb-8">
                            <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                                <AlertCircle className="w-5 h-5 mr-2 text-blue-600" />
                                Bước tiếp theo
                            </h3>
                            <ul className="space-y-3 text-gray-700">
                                <li className="flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                                    <span>Kiểm tra email để nhận xác nhận đặt khám</span>
                                </li>
                                <li className="flex items-start">
                                    <Calendar className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                                    <span>Đến phòng khám đúng lịch hẹn đã chọn</span>
                                </li>
                                <li className="flex items-start">
                                    <FileText className="w-5 h-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                                    <span>Mang theo CMND/CCCD và mã đặt khám</span>
                                </li>
                            </ul>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={() => navigate('/')}
                            className="flex-1 px-6 py-4 border border-gray-300 rounded-xl text-gray-700 font-semibold hover:bg-gray-50 transition-all flex items-center justify-center"
                        >
                            <Home className="w-5 h-5 mr-2" />
                            Về trang chủ
                        </button>

                        {paymentResult?.success ? (
                            <button
                                onClick={() => navigate('/lich-su-dat-lich')}
                                className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center justify-center"
                            >
                                <Calendar className="w-5 h-5 mr-2" />
                                Xem lịch đã đặt
                            </button>
                        ) : (
                            <button
                                onClick={() => navigate('/goi-kham-xin-viec')}
                                className="flex-1 px-6 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center justify-center"
                            >
                                Chọn gói khám khác
                            </button>
                        )}
                    </div>

                    {/* Support info */}
                    <div className="mt-8 pt-8 border-t border-gray-200 text-center">
                        <p className="text-sm text-gray-600">
                            Cần hỗ trợ? Liên hệ hotline:{' '}
                            <a href="tel:19001234" className="text-blue-600 font-semibold hover:underline">
                                1900 1234
                            </a>{' '}
                            hoặc email:{' '}
                            <a href="mailto:support@phongkham.vn" className="text-blue-600 font-semibold hover:underline">
                                support@phongkham.vn
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ThanhToanKetQua;
