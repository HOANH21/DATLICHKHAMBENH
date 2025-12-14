import { useState, useEffect } from 'react';
import {
    CreditCard, Package, CheckCircle, Clock, DollarSign,
    FileText, ArrowRight, ShieldCheck, Zap, Award, Loader2, X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '@/api/axiosClient';

interface GoiKham {
    id: number;
    ten_goi: string;
    mo_ta: string;
    gia_goi: number;
    loai_hinh: string;
    noi_dung_kham: string[];
    mo_ta_gia: string;
    yeu_cau_thanh_toan_truoc: boolean;
}

const GoiKhamXinViec = () => {
    const [goiKhamList, setGoiKhamList] = useState<GoiKham[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedGoi, setSelectedGoi] = useState<GoiKham | null>(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchGoiKham();
    }, []);

    const fetchGoiKham = async () => {
        setLoading(true);
        try {
            const response = await api.get('/goi-kham-xin-viec');
            if (response.data.success) {
                setGoiKhamList(response.data.data);
            }
        } catch (error: any) {
            console.error('❌ Lỗi tải gói khám:', error.response?.data?.message || error.message);
            alert('Không thể tải danh sách gói khám. Vui lòng thử lại!');
        } finally {
            setLoading(false);
        }
    };

    const handleChonGoi = (goi: GoiKham) => {
        setSelectedGoi(goi);
        setShowConfirmModal(true);
    };

    const handleXacNhanDatKham = async () => {
        if (!selectedGoi) return;

        setIsProcessing(true);
        try {
            // Lấy thông tin bệnh nhân từ localStorage hoặc API
            const userStr = localStorage.getItem('user');
            if (!userStr) {
                alert('Vui lòng đăng nhập để tiếp tục!');
                navigate('/dang-nhap');
                return;
            }

            const user = JSON.parse(userStr);

            // ✅ KHÔNG GỬI benh_nhan_id - Backend tự lấy từ JWT token
            // Gọi API tạo thanh toán online
            const response = await api.post('/thanhtoan/tao-online', {
                goi_kham_id: selectedGoi.id,
                loai_dich_vu: 'Khám xin việc',
                thong_tin_bo_sung: {
                    ten_goi: selectedGoi.ten_goi,
                    loai_hinh: selectedGoi.loai_hinh
                }
            });

            if (response.data.success) {
                const { payment_url, ma_thanh_toan } = response.data.data;

                // Lưu mã thanh toán để check sau
                localStorage.setItem('pending_payment', ma_thanh_toan);

                console.log('✅ Đang chuyển đến VNPay...');

                // Đợi 1 giây rồi redirect
                setTimeout(() => {
                    window.location.href = payment_url;
                }, 1000);
            }
        } catch (error: any) {
            console.error('❌ Lỗi tạo thanh toán:', error);
            alert(error.response?.data?.message || 'Không thể tạo thanh toán. Vui lòng thử lại!');
            setIsProcessing(false);
        }
    };

    const getLoaiHinhColor = (loaiHinh: string) => {
        const colors: Record<string, string> = {
            'Tổng quát': 'bg-blue-100 text-blue-700 border-blue-200',
            'Lái xe': 'bg-green-100 text-green-700 border-green-200',
            'Xuất khẩu lao động': 'bg-purple-100 text-purple-700 border-purple-200',
            'Khác': 'bg-gray-100 text-gray-700 border-gray-200'
        };
        return colors[loaiHinh] || colors['Khác'];
    };

    const getLoaiHinhIcon = (loaiHinh: string) => {
        const icons: Record<string, string> = {
            'Tổng quát': '📋',
            'Lái xe': '🚗',
            'Xuất khẩu lao động': '✈️',
            'Khác': '📦'
        };
        return icons[loaiHinh] || icons['Khác'];
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                        <Package className="w-8 h-8 text-blue-600" />
                    </div>
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">
                        Gói Khám Xin Việc
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Chọn gói khám sức khỏe phù hợp với nhu cầu xin việc của bạn.
                        Thanh toán online nhanh chóng, an toàn với VNPay.
                    </p>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <div className="flex items-center mb-4">
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                                <Zap className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">Thanh toán nhanh</h3>
                        </div>
                        <p className="text-gray-600">Thanh toán online qua VNPay, xác nhận ngay lập tức</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <div className="flex items-center mb-4">
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                                <ShieldCheck className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">An toàn bảo mật</h3>
                        </div>
                        <p className="text-gray-600">Giao dịch được mã hóa và bảo vệ bởi VNPay</p>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                        <div className="flex items-center mb-4">
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                                <Award className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">Uy tín chất lượng</h3>
                        </div>
                        <p className="text-gray-600">Giấy chứng nhận được doanh nghiệp công nhận</p>
                    </div>
                </div>

                {/* Danh sách gói khám */}
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                        {goiKhamList.map((goi) => (
                            <div
                                key={goi.id}
                                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group"
                            >
                                {/* Header */}
                                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 border-b border-blue-200">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center">
                                            <span className="text-4xl mr-3">
                                                {getLoaiHinhIcon(goi.loai_hinh)}
                                            </span>
                                            <div>
                                                <h3 className="text-2xl font-bold text-gray-900">
                                                    {goi.ten_goi}
                                                </h3>
                                                <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium border ${getLoaiHinhColor(goi.loai_hinh)}`}>
                                                    {goi.loai_hinh}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {goi.mo_ta}
                                    </p>
                                </div>

                                {/* Giá */}
                                <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
                                    <div className="flex items-baseline justify-between">
                                        <div>
                                            <p className="text-sm opacity-90 mb-1">Giá gói</p>
                                            <div className="flex items-baseline">
                                                <span className="text-4xl font-bold">
                                                    {(goi.gia_goi / 1000).toFixed(0)}k
                                                </span>
                                                <span className="text-xl ml-2 opacity-75">VNĐ</span>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="inline-flex items-center px-3 py-1 bg-white/20 rounded-lg">
                                                <CreditCard className="w-4 h-4 mr-2" />
                                                <span className="text-sm">Online</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Nội dung khám */}
                                <div className="p-6">
                                    <h4 className="text-sm font-semibold text-gray-900 mb-4 flex items-center">
                                        <FileText className="w-4 h-4 mr-2 text-blue-600" />
                                        Nội dung khám
                                    </h4>
                                    <ul className="space-y-2">
                                        {Array.isArray(goi.noi_dung_kham) ? (
                                            goi.noi_dung_kham.slice(0, 5).map((item, index) => (
                                                <li key={index} className="flex items-start text-sm text-gray-700">
                                                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                                    <span>{item}</span>
                                                </li>
                                            ))
                                        ) : (
                                            <li className="text-sm text-gray-500 italic">Thông tin đang cập nhật</li>
                                        )}
                                        {Array.isArray(goi.noi_dung_kham) && goi.noi_dung_kham.length > 5 && (
                                            <li className="text-sm text-blue-600 font-medium">
                                                + {goi.noi_dung_kham.length - 5} hạng mục khác...
                                            </li>
                                        )}
                                    </ul>
                                </div>

                                {/* Footer */}
                                <div className="px-6 pb-6">
                                    <button
                                        onClick={() => handleChonGoi(goi)}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl transition-all duration-200 flex items-center justify-center group-hover:shadow-lg"
                                    >
                                        <span>Đặt khám ngay</span>
                                        <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </button>

                                    {goi.mo_ta_gia && (
                                        <p className="text-xs text-gray-500 text-center mt-3">
                                            {goi.mo_ta_gia}
                                        </p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Empty state */}
                {!loading && goiKhamList.length === 0 && (
                    <div className="text-center py-20">
                        <Package className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-gray-700 mb-2">
                            Chưa có gói khám nào
                        </h3>
                        <p className="text-gray-500">
                            Vui lòng liên hệ quản trị viên để thêm gói khám
                        </p>
                    </div>
                )}
            </div>

            {/* Modal xác nhận - Custom Modal */}
            {showConfirmModal && selectedGoi && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-gray-200">
                            <div className="flex items-center">
                                <CreditCard className="w-6 h-6 text-blue-600 mr-3" />
                                <h2 className="text-xl font-bold text-gray-900">Xác nhận đặt khám</h2>
                            </div>
                            {!isProcessing && (
                                <button
                                    onClick={() => setShowConfirmModal(false)}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            )}
                        </div>

                        {/* Body */}
                        <div className="p-6">
                            <div className="bg-blue-50 rounded-lg p-6 mb-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    {selectedGoi.ten_goi}
                                </h3>
                                <p className="text-gray-700 text-sm mb-4">
                                    {selectedGoi.mo_ta}
                                </p>
                                <div className="flex items-center justify-between pt-4 border-t border-blue-100">
                                    <span className="text-gray-700 font-medium">Tổng thanh toán:</span>
                                    <span className="text-3xl font-bold text-blue-600">
                                        {selectedGoi.gia_goi.toLocaleString('vi-VN')}đ
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-4 mb-6">
                                <div className="flex items-start">
                                    <Clock className="w-5 h-5 text-blue-600 mr-3 mt-1" />
                                    <div>
                                        <p className="font-medium text-gray-900">Thanh toán online</p>
                                        <p className="text-sm text-gray-600">
                                            Bạn sẽ được chuyển đến trang thanh toán VNPay an toàn
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-600 mr-3 mt-1" />
                                    <div>
                                        <p className="font-medium text-gray-900">Xác nhận ngay</p>
                                        <p className="text-sm text-gray-600">
                                            Sau khi thanh toán thành công, bạn có thể chọn lịch khám
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start">
                                    <FileText className="w-5 h-5 text-purple-600 mr-3 mt-1" />
                                    <div>
                                        <p className="font-medium text-gray-900">Kết quả qua email</p>
                                        <p className="text-sm text-gray-600">
                                            Giấy khám sức khỏe sẽ được gửi qua email sau khi hoàn thành
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowConfirmModal(false)}
                                    disabled={isProcessing}
                                    className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    onClick={handleXacNhanDatKham}
                                    disabled={isProcessing}
                                    className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center"
                                >
                                    {isProcessing ? (
                                        <>
                                            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                            Đang xử lý...
                                        </>
                                    ) : (
                                        <>
                                            <CreditCard className="w-5 h-5 mr-2" />
                                            Thanh toán ngay
                                        </>
                                    )}
                                </button>
                            </div>

                            <p className="text-xs text-gray-500 text-center mt-4">
                                Bằng cách nhấn "Thanh toán ngay", bạn đồng ý với điều khoản sử dụng dịch vụ
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GoiKhamXinViec;
