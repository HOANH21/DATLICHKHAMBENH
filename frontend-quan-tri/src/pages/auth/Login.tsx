import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import {
    Shield,
    Stethoscope,
    Users,
    UserCog,
    Calendar,
    ClipboardList,
    TrendingUp,
    ArrowLeft
} from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        mat_khau: ''
    });
    const [loading, setLoading] = useState(false);
    const [selectedRole, setSelectedRole] = useState<string | null>(null);

    useEffect(() => {
        // Lấy role từ localStorage hoặc location state
        const roleFromStorage = localStorage.getItem('selectedRole');
        const roleFromState = location.state?.selectedRole;
        setSelectedRole(roleFromState || roleFromStorage);
    }, [location]);

    const roleInfo: Record<string, { title: string; icon: any; color: string; bgColor: string }> = {
        admin: { title: 'Quản trị viên', icon: Shield, color: 'text-red-600', bgColor: 'bg-red-100' },
        doctor: { title: 'Bác sĩ', icon: Stethoscope, color: 'text-blue-600', bgColor: 'bg-blue-100' },
        reception: { title: 'Lễ tân', icon: Users, color: 'text-green-600', bgColor: 'bg-green-100' },
        manager: { title: 'Trưởng khoa', icon: UserCog, color: 'text-purple-600', bgColor: 'bg-purple-100' },
        hr: { title: 'Phòng nhân sự', icon: Calendar, color: 'text-orange-600', bgColor: 'bg-orange-100' },
        director: { title: 'Ban giám đốc', icon: TrendingUp, color: 'text-indigo-600', bgColor: 'bg-indigo-100' }
    };

    const currentRole = selectedRole ? roleInfo[selectedRole] : null;
    const RoleIcon = currentRole?.icon;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // ✅ Gửi vai_tro_chon lên backend
            await login(formData.email, formData.mat_khau, selectedRole || undefined);

            // Navigate sau khi đăng nhập thành công - Redirect theo vai trò
            setTimeout(() => {
                const storedUser = localStorage.getItem('admin_user');
                if (storedUser) {
                    const user = JSON.parse(storedUser);

                    // Redirect theo vai trò
                    switch (user.vai_tro) {
                        case 'Lễ tân':
                            navigate('/le-tan/dashboard', { replace: true });
                            break;
                        case 'Bác sĩ':
                            navigate('/bac-si/lich-lam-viec', { replace: true });
                            break;
                        case 'Quản trị viên (Admin)':
                            navigate('/quan-tri/dashboard', { replace: true });
                            break;
                        case 'Trưởng khoa':
                            navigate('/truong-khoa/bac-si', { replace: true });
                            break;
                        case 'Phòng nhân sự':
                            navigate('/nhan-su/nhan-vien', { replace: true });
                            break;
                        case 'Ban giám đốc':
                            navigate('/giam-doc/dashboard', { replace: true });
                            break;
                        default:
                            navigate('/dashboard', { replace: true });
                    }
                } else {
                    navigate('/dashboard', { replace: true });
                }
            }, 100);
        } catch (error: any) {
            console.error('Login failed:', error);
            // Lỗi đã được xử lý trong AuthContext (toast)
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
            {/* Back button */}
            <Link
                to="/"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Chọn vai trò khác</span>
            </Link>

            {/* Role Badge */}
            {currentRole && RoleIcon && (
                <div className="flex items-center justify-center gap-3 mb-6">
                    <div className={`w-14 h-14 ${currentRole.bgColor} rounded-full flex items-center justify-center`}>
                        <RoleIcon className={`w-7 h-7 ${currentRole.color}`} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">{currentRole.title}</h3>
                        <p className="text-sm text-gray-500">Đăng nhập để tiếp tục</p>
                    </div>
                </div>
            )}

            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                Đăng nhập Hệ thống Quản trị
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                    </label>
                    <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Nhập email của bạn"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mật khẩu
                    </label>
                    <input
                        type="password"
                        required
                        value={formData.mat_khau}
                        onChange={(e) => setFormData({ ...formData, mat_khau: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Nhập mật khẩu"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                    {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                </button>
            </form>

            <p className="text-sm text-gray-600 text-center mt-4">
                Chỉ dành cho nhân viên bệnh viện
            </p>
        </div>
    );
};

export default Login;
