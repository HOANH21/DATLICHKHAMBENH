import { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Lock, Edit2, Shield, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '@/context/AuthContext';
import axiosClient from '@/api/axiosClient';

interface UserInfo {
    ho_ten: string;
    email: string;
    so_dien_thoai: string;
    dia_chi: string;
}

interface PasswordData {
    mat_khau_cu: string;
    mat_khau_moi: string;
    xac_nhan_mat_khau: string;
}

const TaiKhoan = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('thong-tin');
    const [isEditing, setIsEditing] = useState(false);

    const [userInfo, setUserInfo] = useState<UserInfo>({
        ho_ten: '',
        email: '',
        so_dien_thoai: '',
        dia_chi: ''
    });

    const [passwordData, setPasswordData] = useState<PasswordData>({
        mat_khau_cu: '',
        mat_khau_moi: '',
        xac_nhan_mat_khau: ''
    });

    useEffect(() => {
        if (user) {
            setUserInfo({
                ho_ten: user.ho_ten || '',
                email: user.email || '',
                so_dien_thoai: user.so_dien_thoai || '',
                dia_chi: user.dia_chi || ''
            });
        }
    }, [user]);

    const handleUpdateInfo = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);
            await axiosClient.put('/nguoi-dung/cap-nhat', userInfo);
            toast.success('Cập nhật thông tin thành công!');
            setIsEditing(false);
        } catch (error: any) {
            console.error('Lỗi khi cập nhật:', error);
            toast.error(error.response?.data?.message || 'Không thể cập nhật thông tin');
        } finally {
            setLoading(false);
        }
    };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate
        if (passwordData.mat_khau_moi !== passwordData.xac_nhan_mat_khau) {
            toast.error('Mật khẩu xác nhận không khớp');
            return;
        }

        if (passwordData.mat_khau_moi.length < 6) {
            toast.error('Mật khẩu mới phải có ít nhất 6 ký tự');
            return;
        }

        try {
            setLoading(true);
            await axiosClient.put('/nguoi-dung/doi-mat-khau', {
                mat_khau_cu: passwordData.mat_khau_cu,
                mat_khau_moi: passwordData.mat_khau_moi
            });

            toast.success('Đổi mật khẩu thành công!');
            setPasswordData({
                mat_khau_cu: '',
                mat_khau_moi: '',
                xac_nhan_mat_khau: ''
            });
        } catch (error: any) {
            console.error('Lỗi khi đổi mật khẩu:', error);
            toast.error(error.response?.data?.message || 'Không thể đổi mật khẩu');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-6">
            <div className="max-w-6xl mx-auto space-y-6">
                {/* Header Card */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-6">
                            <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/30">
                                <User size={48} className="text-white" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold mb-2">{userInfo.ho_ten || 'Chưa cập nhật'}</h1>
                                <div className="flex items-center space-x-4 text-blue-100">
                                    <div className="flex items-center space-x-2">
                                        <Mail size={16} />
                                        <span className="text-sm">{userInfo.email}</span>
                                    </div>
                                    <div className="flex items-center space-x-2 bg-white/20 px-3 py-1 rounded-full">
                                        <Shield size={16} />
                                        <span className="text-sm font-medium">{user?.vai_tro || 'Trưởng khoa'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs Navigation */}
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="border-b border-gray-200">
                        <nav className="flex">
                            <button
                                onClick={() => setActiveTab('thong-tin')}
                                className={`flex-1 px-8 py-4 text-base font-semibold transition-all duration-200 ${activeTab === 'thong-tin'
                                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                                    : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex items-center justify-center space-x-2">
                                    <User size={20} />
                                    <span>Thông tin cá nhân</span>
                                </div>
                            </button>
                            <button
                                onClick={() => setActiveTab('mat-khau')}
                                className={`flex-1 px-8 py-4 text-base font-semibold transition-all duration-200 ${activeTab === 'mat-khau'
                                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                                    : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex items-center justify-center space-x-2">
                                    <Lock size={20} />
                                    <span>Đổi mật khẩu</span>
                                </div>
                            </button>
                        </nav>
                    </div>

                    {activeTab === 'thong-tin' ? (
                        <div className="p-8">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">Thông tin cá nhân</h2>
                                    <p className="text-gray-500 mt-1">Quản lý thông tin tài khoản của bạn</p>
                                </div>
                                {!isEditing ? (
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                    >
                                        <Edit2 size={18} />
                                        <span className="font-medium">Chỉnh sửa</span>
                                    </button>
                                ) : (
                                    <div className="flex gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setIsEditing(false)}
                                            className="flex items-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-medium"
                                        >
                                            <XCircle size={18} />
                                            <span>Hủy</span>
                                        </button>
                                        <button
                                            onClick={handleUpdateInfo}
                                            disabled={loading}
                                            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                                        >
                                            <CheckCircle size={18} />
                                            <span>{loading ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Họ và tên */}
                                <div className="group">
                                    <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                                            <User size={16} className="text-blue-600" />
                                        </div>
                                        <span>Họ và tên</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={userInfo.ho_ten}
                                        onChange={(e) => setUserInfo({ ...userInfo, ho_ten: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600 transition-all duration-200"
                                        placeholder="Nhập họ và tên"
                                    />
                                </div>

                                {/* Email */}
                                <div className="group">
                                    <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                                            <Mail size={16} className="text-purple-600" />
                                        </div>
                                        <span>Email</span>
                                    </label>
                                    <input
                                        type="email"
                                        value={userInfo.email}
                                        disabled
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed"
                                    />
                                    <p className="mt-2 text-xs text-gray-500">Email không thể thay đổi</p>
                                </div>

                                {/* Số điện thoại */}
                                <div className="group">
                                    <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                                            <Phone size={16} className="text-green-600" />
                                        </div>
                                        <span>Số điện thoại</span>
                                    </label>
                                    <input
                                        type="tel"
                                        value={userInfo.so_dien_thoai}
                                        onChange={(e) => setUserInfo({ ...userInfo, so_dien_thoai: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600 transition-all duration-200"
                                        placeholder="Nhập số điện thoại"
                                    />
                                </div>

                                {/* Vai trò */}
                                <div className="group">
                                    <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                                        <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center group-hover:bg-orange-200 transition-colors">
                                            <Shield size={16} className="text-orange-600" />
                                        </div>
                                        <span>Vai trò</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={user?.vai_tro || 'Trưởng khoa'}
                                        disabled
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed"
                                    />
                                </div>

                                {/* Địa chỉ */}
                                <div className="md:col-span-2 group">
                                    <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center group-hover:bg-red-200 transition-colors">
                                            <MapPin size={16} className="text-red-600" />
                                        </div>
                                        <span>Địa chỉ</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={userInfo.dia_chi}
                                        onChange={(e) => setUserInfo({ ...userInfo, dia_chi: e.target.value })}
                                        disabled={!isEditing}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600 transition-all duration-200"
                                        placeholder="Nhập địa chỉ"
                                    />
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="p-8">
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-900">Đổi mật khẩu</h2>
                                <p className="text-gray-500 mt-1">Cập nhật mật khẩu để bảo mật tài khoản</p>
                            </div>

                            <form onSubmit={handleChangePassword} className="max-w-2xl">
                                <div className="space-y-6">
                                    {/* Mật khẩu hiện tại */}
                                    <div className="group">
                                        <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                                            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                                                <Lock size={16} className="text-blue-600" />
                                            </div>
                                            <span>Mật khẩu hiện tại</span>
                                        </label>
                                        <input
                                            type="password"
                                            value={passwordData.mat_khau_cu}
                                            onChange={(e) => setPasswordData({ ...passwordData, mat_khau_cu: e.target.value })}
                                            required
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                            placeholder="Nhập mật khẩu hiện tại"
                                        />
                                    </div>

                                    <div className="border-t-2 border-dashed border-gray-200 pt-6">
                                        {/* Mật khẩu mới */}
                                        <div className="group mb-6">
                                            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                                                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center group-hover:bg-green-200 transition-colors">
                                                    <Lock size={16} className="text-green-600" />
                                                </div>
                                                <span>Mật khẩu mới</span>
                                            </label>
                                            <input
                                                type="password"
                                                value={passwordData.mat_khau_moi}
                                                onChange={(e) => setPasswordData({ ...passwordData, mat_khau_moi: e.target.value })}
                                                required
                                                minLength={6}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                placeholder="Nhập mật khẩu mới"
                                            />
                                            <div className="mt-2 flex items-center space-x-2">
                                                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                    <div
                                                        className={`h-full transition-all duration-300 ${passwordData.mat_khau_moi.length === 0 ? 'w-0 bg-gray-300' :
                                                                passwordData.mat_khau_moi.length < 6 ? 'w-1/3 bg-red-400' :
                                                                    passwordData.mat_khau_moi.length < 10 ? 'w-2/3 bg-yellow-400' :
                                                                        'w-full bg-green-500'
                                                            }`}
                                                    />
                                                </div>
                                                <span className="text-xs text-gray-500">
                                                    {passwordData.mat_khau_moi.length === 0 ? '' :
                                                        passwordData.mat_khau_moi.length < 6 ? 'Yếu' :
                                                            passwordData.mat_khau_moi.length < 10 ? 'Trung bình' :
                                                                'Mạnh'}
                                                </span>
                                            </div>
                                            <p className="mt-2 text-xs text-gray-500">Tối thiểu 6 ký tự, nên sử dụng từ 10 ký tự trở lên</p>
                                        </div>

                                        {/* Xác nhận mật khẩu */}
                                        <div className="group">
                                            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
                                                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                                                    <Lock size={16} className="text-purple-600" />
                                                </div>
                                                <span>Xác nhận mật khẩu mới</span>
                                            </label>
                                            <input
                                                type="password"
                                                value={passwordData.xac_nhan_mat_khau}
                                                onChange={(e) => setPasswordData({ ...passwordData, xac_nhan_mat_khau: e.target.value })}
                                                required
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                placeholder="Nhập lại mật khẩu mới"
                                            />
                                            {passwordData.xac_nhan_mat_khau && (
                                                <p className={`mt-2 text-sm flex items-center space-x-1 ${passwordData.mat_khau_moi === passwordData.xac_nhan_mat_khau
                                                        ? 'text-green-600'
                                                        : 'text-red-600'
                                                    }`}>
                                                    {passwordData.mat_khau_moi === passwordData.xac_nhan_mat_khau ? (
                                                        <>
                                                            <CheckCircle size={16} />
                                                            <span>Mật khẩu khớp</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <XCircle size={16} />
                                                            <span>Mật khẩu không khớp</span>
                                                        </>
                                                    )}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="flex items-center justify-center space-x-2 w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed font-semibold text-base"
                                        >
                                            <Lock size={20} />
                                            <span>{loading ? 'Đang xử lý...' : 'Cập nhật mật khẩu'}</span>
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaiKhoan;
