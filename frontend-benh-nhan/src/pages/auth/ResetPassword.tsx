import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Lock, Eye, EyeOff } from 'lucide-react';
import authApi from '@/api/authApi';

const ResetPassword = () => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');

    const [matKhauMoi, setMatKhauMoi] = useState('');
    const [xacNhanMatKhau, setXacNhanMatKhau] = useState('');
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        if (!token) {
            toast.error('Token không hợp lệ');
            navigate('/quen-mat-khau');
        }
    }, [token, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (!matKhauMoi || !xacNhanMatKhau) {
            toast.error('Vui lòng nhập đầy đủ thông tin');
            return;
        }

        if (matKhauMoi.length < 6) {
            toast.error('Mật khẩu phải có ít nhất 6 ký tự');
            return;
        }

        if (matKhauMoi !== xacNhanMatKhau) {
            toast.error('Mật khẩu xác nhận không khớp');
            return;
        }

        try {
            setLoading(true);
            const response: any = await authApi.datLaiMatKhau(token!, matKhauMoi);

            if (response.success) {
                toast.success('Đặt lại mật khẩu thành công! Đang chuyển đến trang đăng nhập...');
                setTimeout(() => {
                    navigate('/dang-nhap');
                }, 2000);
            } else {
                toast.error(response.message || 'Không thể đặt lại mật khẩu');
            }
        } catch (error: any) {
            console.error('Lỗi đặt lại mật khẩu:', error);
            const errorMessage = error.response?.data?.message || 'Token không hợp lệ hoặc đã hết hạn';
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                    <Lock className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-800 mb-3">Đặt lại mật khẩu</h2>
                <p className="text-gray-600">
                    Nhập mật khẩu mới cho tài khoản của bạn
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="matKhauMoi" className="block text-sm font-medium text-gray-700 mb-2">
                        Mật khẩu mới <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="matKhauMoi"
                            value={matKhauMoi}
                            onChange={(e) => setMatKhauMoi(e.target.value)}
                            placeholder="Nhập mật khẩu mới"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            required
                            disabled={loading}
                            minLength={6}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">Tối thiểu 6 ký tự</p>
                </div>

                <div>
                    <label htmlFor="xacNhanMatKhau" className="block text-sm font-medium text-gray-700 mb-2">
                        Xác nhận mật khẩu <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            id="xacNhanMatKhau"
                            value={xacNhanMatKhau}
                            onChange={(e) => setXacNhanMatKhau(e.target.value)}
                            placeholder="Nhập lại mật khẩu mới"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            required
                            disabled={loading}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                            {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>
                </div>

                {/* Password strength indicator */}
                {matKhauMoi && (
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <div className={`h-2 flex-1 rounded ${matKhauMoi.length >= 6 ? 'bg-green-500' : 'bg-gray-300'}`} />
                            <div className={`h-2 flex-1 rounded ${matKhauMoi.length >= 8 ? 'bg-green-500' : 'bg-gray-300'}`} />
                            <div className={`h-2 flex-1 rounded ${matKhauMoi.length >= 10 && /[A-Z]/.test(matKhauMoi) ? 'bg-green-500' : 'bg-gray-300'}`} />
                        </div>
                        <p className="text-xs text-gray-600">
                            {matKhauMoi.length < 6 && 'Mật khẩu yếu'}
                            {matKhauMoi.length >= 6 && matKhauMoi.length < 8 && 'Mật khẩu trung bình'}
                            {matKhauMoi.length >= 8 && 'Mật khẩu mạnh'}
                        </p>
                    </div>
                )}

                {/* Match indicator */}
                {xacNhanMatKhau && (
                    <div className={`p-3 rounded-lg ${matKhauMoi === xacNhanMatKhau ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {matKhauMoi === xacNhanMatKhau ? '✓ Mật khẩu khớp' : '✗ Mật khẩu không khớp'}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading || !matKhauMoi || !xacNhanMatKhau || matKhauMoi !== xacNhanMatKhau}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    {loading ? 'Đang xử lý...' : 'Đặt lại mật khẩu'}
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

            <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-gray-600">
                    <strong>Bảo mật:</strong> Mật khẩu mới nên có ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt.
                </p>
            </div>
        </div>
    );
};

export default ResetPassword;
