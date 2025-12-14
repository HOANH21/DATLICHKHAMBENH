import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

const MockVNPayPayment: React.FC = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const [countdown, setCountdown] = useState(3);

    const amount = searchParams.get('vnp_Amount');
    const orderInfo = searchParams.get('vnp_OrderInfo');
    const txnRef = searchParams.get('vnp_TxnRef');
    const returnUrl = searchParams.get('vnp_ReturnUrl');

    useEffect(() => {
        const timer = setInterval(() => {
            setCountdown(prev => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handlePaymentSuccess();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const handlePaymentSuccess = () => {
        const backendCallbackUrl = returnUrl || 'http://localhost:5000/api/thanhtoan/vnpay-callback';

        const callbackParams = {
            vnp_Amount: amount,
            vnp_BankCode: 'NCB',
            vnp_BankTranNo: 'VNP' + Date.now(),
            vnp_CardType: 'ATM',
            vnp_OrderInfo: orderInfo,
            vnp_PayDate: new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14),
            vnp_ResponseCode: '00',
            vnp_TmnCode: 'DEMO',
            vnp_TransactionNo: Date.now().toString(),
            vnp_TransactionStatus: '00',
            vnp_TxnRef: txnRef,
            vnp_SecureHash: 'mock_hash_' + Date.now()
        };

        const params = new URLSearchParams(callbackParams as any);
        window.location.href = `${backendCallbackUrl}?${params.toString()}`;
    };

    const handlePaymentCancel = () => {
        const backendCallbackUrl = returnUrl || 'http://localhost:5000/api/thanhtoan/vnpay-callback';

        const callbackParams = {
            vnp_Amount: amount,
            vnp_OrderInfo: orderInfo,
            vnp_ResponseCode: '24',
            vnp_TmnCode: 'DEMO',
            vnp_TxnRef: txnRef,
            vnp_SecureHash: 'mock_hash_cancel'
        };

        const params = new URLSearchParams(callbackParams as any);
        window.location.href = `${backendCallbackUrl}?${params.toString()}`;
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
                <div className="text-center mb-8">
                    <div className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg text-2xl font-bold mb-4">
                        🏦 VNPAY SANDBOX
                    </div>
                    <p className="text-gray-500 text-sm">(Mock Payment Gateway - For Testing)</p>
                </div>

                <div className="space-y-4 mb-8">
                    <div className="bg-blue-50 rounded-lg p-4">
                        <div className="text-sm text-gray-600 mb-1">Mã giao dịch</div>
                        <div className="font-mono font-bold text-blue-800">{txnRef}</div>
                    </div>

                    <div className="bg-green-50 rounded-lg p-4">
                        <div className="text-sm text-gray-600 mb-1">Số tiền thanh toán</div>
                        <div className="text-3xl font-bold text-green-600">
                            {amount ? (parseInt(amount) / 100).toLocaleString('vi-VN') : '0'} đ
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4">
                        <div className="text-sm text-gray-600 mb-1">Nội dung</div>
                        <div className="text-gray-800">{decodeURIComponent(orderInfo || '')}</div>
                    </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-center">
                    <div className="text-yellow-800 font-semibold mb-2">
                        ⏱️ Tự động thanh toán thành công sau {countdown}s...
                    </div>
                    <div className="text-yellow-600 text-sm">
                        (Đây là chế độ test, không cần nhập thẻ thật)
                    </div>
                </div>

                <div className="space-y-3">
                    <button
                        onClick={handlePaymentSuccess}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                    >
                        ✓ Thanh toán thành công
                    </button>

                    <button
                        onClick={handlePaymentCancel}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
                    >
                        ✕ Hủy thanh toán
                    </button>

                    <button
                        onClick={() => navigate('/dat-lich')}
                        className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                    >
                        ← Quay lại
                    </button>
                </div>

                <div className="mt-6 p-4 bg-blue-50 rounded-lg text-xs text-gray-600">
                    <strong>💡 Test Mode:</strong>
                    <ul className="mt-2 space-y-1 list-disc list-inside">
                        <li>Bấm "Thanh toán thành công" để test flow thành công</li>
                        <li>Bấm "Hủy thanh toán" để test flow hủy</li>
                        <li>Không cần nhập thông tin thẻ</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default MockVNPayPayment;
