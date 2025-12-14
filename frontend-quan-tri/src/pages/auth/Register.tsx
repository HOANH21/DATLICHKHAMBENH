import { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import axios from 'axios';
import {
    Shield,
    Stethoscope,
    Users,
    UserCog,
    Calendar,
    ClipboardList,
    TrendingUp,
    ArrowLeft,
    Eye,
    EyeOff
} from 'lucide-react';
import { toast } from 'react-toastify';

const Register = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [vaiTros, setVaiTros] = useState<any[]>([]);
    const [selectedRole, setSelectedRole] = useState<number | null>(null);
    const [formData, setFormData] = useState({
        ho_ten: '',
        email: '',
        mat_khau: '',
        xac_nhan_mat_khau: '',
        so_dien_thoai: '',
        ngay_sinh: '',
        gioi_tinh: '',
        dia_chi: ''
    });

    const roleInfo: Record<number, { icon: any; color: string; bgColor: string }> = {
        2: { icon: Stethoscope, color: 'text-blue-600', bgColor: 'bg-blue-100' },
        3: { icon: Users, color: 'text-green-600', bgColor: 'bg-green-100' },
        4: { icon: Shield, color: 'text-red-600', bgColor: 'bg-red-100' },
        5: { icon: UserCog, color: 'text-purple-600', bgColor: 'bg-purple-100' },
        6: { icon: Calendar, color: 'text-orange-600', bgColor: 'bg-orange-100' },
        7: { icon: ClipboardList, color: 'text-cyan-600', bgColor: 'bg-cyan-100' },
        8: { icon: TrendingUp, color: 'text-indigo-600', bgColor: 'bg-indigo-100' }
    };

    useEffect(() => {
        // Lấy role từ location state
        const roleFromState = location.state?.selectedRole;
        const roleMapping: Record<string, number> = {
            'doctor': 2,
            'reception': 3,
            'admin': 4,
            'manager': 5,
            'hr': 6,
            'director': 8
        };

        if (roleFromState && roleMapping[roleFromState]) {
            setSelectedRole(roleMapping[roleFromState]);
        }

        // Lấy danh sách vai trò từ API
        fetchVaiTros();
    }, [location]);

    const fetchVaiTros = async () => {
        try {
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/vai-tro/danh-sach`);
            if (response.data.success) {
                setVaiTros(response.data.data);
            }
        } catch (error) {
            console.error('Lỗi lấy vai trò:', error);
            toast.error('Không thể tải danh sách vai trò');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate
        if (formData.mat_khau !== formData.xac_nhan_mat_khau) {
            toast.error('Mật khẩu xác nhận không khớp!');
            return;
        }

        if (!selectedRole) {
            toast.error('Vui lòng chọn vai trò!');
            return;
        }

        if (formData.mat_khau.length < 6) {
            toast.error('Mật khẩu phải có ít nhất 6 ký tự!');
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/auth/dang-ky-nhan-vien`,
                {
                    ...formData,
                    vai_tro_id: selectedRole
                }
            );

            if (response.data.success) {
                toast.success(response.data.message);
                // Chuyển đến trang đăng nhập sau 2 giây
                setTimeout(() => {
                    navigate('/dang-nhap', {
                        state: {
                            email: formData.email,
                            message: 'Tài khoản đã được tạo. Vui lòng chờ admin phê duyệt.'
                        }
                    });
                }, 2000);
            }
        } catch (error: any) {
            const errorMessage = error.response?.data?.message || 'Đăng ký thất bại!';
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const currentRole = selectedRole ? vaiTros.find(v => v.id === selectedRole) : null;
    const RoleIcon = selectedRole ? roleInfo[selectedRole]?.icon : null;

    return (
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Back button */}
            <Link
                to="/"
                className="flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-4 transition-colors"
            >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm">Quay lại trang chủ</span>
            </Link>

            {/* Role Badge */}
            {currentRole && RoleIcon && (
                <div className="flex items-center justify-center gap-3 mb-4">
                    <div className={`w-14 h-14 ${roleInfo[selectedRole!].bgColor} rounded-full flex items-center justify-center`}>
                        <RoleIcon className={`w-7 h-7 ${roleInfo[selectedRole!].color}`} />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">{currentRole.ten_vai_tro}</h3>
                        <p className="text-sm text-gray-500">Đăng ký tài khoản</p>
                    </div>
                </div>
            )}

            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                Đăng ký tài khoản nhân viên
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                {/* Chọn vai trò */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Vai trò <span className="text-red-500">*</span>
                    </label>
                    <select
                        required
                        value={selectedRole || ''}
                        onChange={(e) => setSelectedRole(parseInt(e.target.value))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="">-- Chọn vai trò --</option>
                        {vaiTros.map(vaiTro => (
                            <option key={vaiTro.id} value={vaiTro.id}>
                                {vaiTro.ten_vai_tro}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Họ tên */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Họ và tên <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        required
                        value={formData.ho_ten}
                        onChange={(e) => setFormData({ ...formData, ho_ten: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Nguyễn Văn A"
                    />
                </div>

                {/* Email và SĐT */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Email <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="email@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Số điện thoại <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="tel"
                            required
                            value={formData.so_dien_thoai}
                            onChange={(e) => setFormData({ ...formData, so_dien_thoai: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="0909123456"
                        />
                    </div>
                </div>

                {/* Mật khẩu */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Mật khẩu <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                value={formData.mat_khau}
                                onChange={(e) => setFormData({ ...formData, mat_khau: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
                                placeholder="Tối thiểu 6 ký tự"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            >
                                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Xác nhận mật khẩu <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                required
                                value={formData.xac_nhan_mat_khau}
                                onChange={(e) => setFormData({ ...formData, xac_nhan_mat_khau: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
                                placeholder="Nhập lại mật khẩu"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                            >
                                {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Ngày sinh và Giới tính */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Ngày sinh
                        </label>
                        <input
                            type="date"
                            value={formData.ngay_sinh}
                            onChange={(e) => setFormData({ ...formData, ngay_sinh: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Giới tính
                        </label>
                        <select
                            value={formData.gioi_tinh}
                            onChange={(e) => setFormData({ ...formData, gioi_tinh: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">-- Chọn --</option>
                            <option value="Nam">Nam</option>
                            <option value="Nữ">Nữ</option>
                            <option value="Khác">Khác</option>
                        </select>
                    </div>
                </div>

                {/* Địa chỉ */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Địa chỉ
                    </label>
                    <textarea
                        value={formData.dia_chi}
                        onChange={(e) => setFormData({ ...formData, dia_chi: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        rows={2}
                        placeholder="Địa chỉ cư trú"
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-semibold"
                >
                    {loading ? 'Đang đăng ký...' : 'Đăng ký'}
                </button>
            </form>

            <p className="text-sm text-gray-600 text-center mt-4">
                Đã có tài khoản?{' '}
                <Link to="/dang-nhap" className="text-blue-600 hover:text-blue-700 font-semibold">
                    Đăng nhập ngay
                </Link>
            </p>

            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-xs text-yellow-800">
                    <strong>Lưu ý:</strong> Tài khoản sẽ ở trạng thái "Chờ duyệt" và cần được quản trị viên phê duyệt trước khi có thể đăng nhập.
                </p>
            </div>
        </div>
    );
};

export default Register;
