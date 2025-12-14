import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

/**
 * Trang callback sau khi thanh toán VNPay cho Khám định kỳ
 * Route: /kham-dinh-ky
 */
const KhamDinhKyCallback = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();

    const payment = searchParams.get('payment');
    const khamDinhKyId = searchParams.get('id');
    const code = searchParams.get('code');

    useEffect(() => {
        // Redirect về trang đặt lịch (tab Khám định kỳ) sau 3 giây
        const timer = setTimeout(() => {
            navigate('/dat-lich?tab=dinh-ki', { replace: true });
        }, 3000);

        return () => clearTimeout(timer);
    }, [navigate]);

    const handleGoBack = () => {
        navigate('/dat-lich?tab=dinh-ki', { replace: true });
    };

    if (payment === 'success') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-12 h-12 text-green-600" />
                    </div>

                    <h1 className="text-3xl font-bold text-gray-800 mb-3">
                        Thanh toán thành công!
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Chương trình khám định kỳ của bạn đã được kích hoạt.
                    </p>

                    {khamDinhKyId && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                            <p className="text-sm text-green-800">
                                Mã chương trình: <span className="font-semibold">#{khamDinhKyId}</span>
                            </p>
                        </div>
                    )}

                    <div className="space-y-3">
                        <button
                            onClick={handleGoBack}
                            className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition-all font-medium"
                        >
                            Xem chương trình khám định kỳ
                        </button>

                        <p className="text-sm text-gray-500">
                            Tự động chuyển sau 3 giây...
                        </p>
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-blue-800">
                            <strong>Lưu ý:</strong> Hệ thống sẽ tự động tạo lịch khám cho bạn theo chu kỳ đã đăng ký.
                            Bạn sẽ nhận email nhắc lịch trước ngày khám.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (payment === 'failed') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <XCircle className="w-12 h-12 text-red-600" />
                    </div>

                    <h1 className="text-3xl font-bold text-gray-800 mb-3">
                        Thanh toán thất bại
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Giao dịch của bạn đã bị hủy hoặc không thành công.
                    </p>

                    {code && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                            <p className="text-sm text-red-800">
                                Mã lỗi: <span className="font-semibold">{code}</span>
                            </p>
                        </div>
                    )}

                    <div className="space-y-3">
                        <button
                            onClick={handleGoBack}
                            className="w-full bg-red-600 text-white py-3 rounded-xl hover:bg-red-700 transition-all font-medium"
                        >
                            Thử lại thanh toán
                        </button>

                        <p className="text-sm text-gray-500">
                            Tự động chuyển sau 3 giây...
                        </p>
                    </div>

                    <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <p className="text-sm text-yellow-800">
                            Nếu tiền đã bị trừ nhưng chương trình chưa kích hoạt, vui lòng liên hệ Hotline:
                            <a href="tel:1900-1234" className="font-semibold"> 1900-1234</a>
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (payment === 'invalid' || payment === 'notfound' || payment === 'error') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50 flex items-center justify-center p-4">
                <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
                    <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <AlertCircle className="w-12 h-12 text-yellow-600" />
                    </div>

                    <h1 className="text-3xl font-bold text-gray-800 mb-3">
                        Giao dịch không hợp lệ
                    </h1>

                    <p className="text-gray-600 mb-6">
                        Không tìm thấy thông tin giao dịch hoặc dữ liệu không hợp lệ.
                    </p>

                    <div className="space-y-3">
                        <button
                            onClick={handleGoBack}
                            className="w-full bg-yellow-600 text-white py-3 rounded-xl hover:bg-yellow-700 transition-all font-medium"
                        >
                            Quay lại trang đặt lịch
                        </button>

                        <p className="text-sm text-gray-500">
                            Tự động chuyển sau 3 giây...
                        </p>
                    </div>

                    <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-800">
                            <strong>Lưu ý:</strong> Nếu bạn đã thanh toán, vui lòng liên hệ Hotline:
                            <a href="tel:1900-1234" className="font-semibold"> 1900-1234</a> để được hỗ trợ.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // Default: Không có payment param
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertCircle className="w-12 h-12 text-gray-600" />
                </div>

                <h1 className="text-3xl font-bold text-gray-800 mb-3">
                    Không có thông tin
                </h1>

                <p className="text-gray-600 mb-6">
                    Không tìm thấy thông tin thanh toán.
                </p>

                <button
                    onClick={handleGoBack}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition-all font-medium"
                >
                    Quay lại trang đặt lịch
                </button>
            </div>
        </div>
    );
};

export default KhamDinhKyCallback;
