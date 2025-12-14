import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { KeyRound, CheckCircle } from 'lucide-react';
import authApi from '@/api/authApi';

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!email) {
            toast.error('Vui lòng nhập email');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            toast.error('Email không hợp lệ');
            return;
        }

        try {
            setLoading(true);
            const response = await authApi.quenMatKhau(email);

            if (response.data?.success || response.success) {
                setSent(true);
                toast.success('Đã gửi email hướng dẫn đặt lại mật khẩu. Vui lòng kiểm tra hộp thư!');
            } else {
                toast.error(response.message || 'Không thể gửi email');
            }
        } catch (error: any) {
            console.error('Lỗi quên mật khẩu:', error);
            const errorMessage = error.response?.data?.message || 'Có lỗi xảy ra. Vui lòng thử lại!';
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    if (sent) {
        return (
            <div className="max-w-md mx-auto">
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                    <div className="flex justify-center mb-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
                            <CheckCircle className="w-10 h-10 text-green-600" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Email đã được gửi!</h2>
                    <p className="text-gray-600 mb-6">
                        Chúng tôi đã gửi hướng dẫn đặt lại mật khẩu đến email <strong>{email}</strong>.
                        Vui lòng kiểm tra hộp thư của bạn.
                    </p>
                    <p className="text-sm text-gray-500 mb-6">
                        Nếu không thấy email, vui lòng kiểm tra thư mục Spam hoặc Junk.
                    </p>
                    <div className="space-y-3">
                        <button
                            onClick={() => navigate('/dang-nhap')}
                            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                        >
                            Quay lại đăng nhập
                        </button>
                        <button
                            onClick={() => setSent(false)}
                            className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition"
                        >
                            Gửi lại email
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full">
                        <KeyRound className="w-8 h-8 text-blue-600" />
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-gray-800 mb-3">Quên mật khẩu?</h2>
                <p className="text-gray-600">
                    Nhập email của bạn và chúng tôi sẽ gửi hướng dẫn đặt lại mật khẩu
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="example@email.com"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                        disabled={loading}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {loading ? 'Đang gửi...' : 'Gửi hướng dẫn'}
                </button>

                <div className="text-center">
                    <button
                        type="button"
                        onClick={() => navigate('/dang-nhap')}
                        className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                        ← Quay lại đăng nhập
                    </button>
                </div>
            </form>

            <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-gray-600">
                    <strong>Lưu ý:</strong> Link đặt lại mật khẩu sẽ có hiệu lực trong 24 giờ.
                    Nếu không nhận được email sau 5 phút, vui lòng kiểm tra thư mục Spam.
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;
