import { useState, useEffect } from 'react';
import { User, Mail, Phone, Lock, MapPin, Edit2, Shield, CheckCircle, Camera } from 'lucide-react';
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

        if (!user?.id) {
            toast.error('Không tìm thấy thông tin người dùng');
            return;
        }

        try {
            setLoading(true);
            await axiosClient.put(`/nguoi-dung/${user.id}/doi-mat-khau`, {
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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 -m-6 p-6">
            {/* Header với Avatar */}
            <div className="max-w-5xl mx-auto mb-8">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="h-32 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600"></div>
                    <div className="px-8 pb-6">
                        <div className="flex items-end justify-between -mt-16">
                            <div className="flex items-end gap-4">
                                <div className="relative group">
                                    <div className="w-32 h-32 rounded-full bg-white p-2 shadow-xl">
                                        <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-4xl font-bold">
                                            {user?.ho_ten?.charAt(0).toUpperCase() || 'L'}
                                        </div>
                                    </div>
                                    <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-lg hover:bg-gray-50 transition-colors">
                                        <Camera size={18} className="text-gray-600" />
                                    </button>
                                </div>
                                <div className="mb-2">
                                    <h1 className="text-2xl font-bold text-gray-900">{user?.ho_ten || 'Người dùng'}</h1>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                                            {user?.vai_tro || 'Lễ tân'}
                                        </span>
                                        <span className="flex items-center gap-1 text-sm text-green-600">
                                            <CheckCircle size={16} />
                                            Đang hoạt động
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="max-w-5xl mx-auto">
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="border-b border-gray-100">
                        <nav className="flex">
                            <button
                                onClick={() => setActiveTab('thong-tin')}
                                className={`flex-1 px-6 py-4 text-sm font-semibold border-b-3 transition-all ${activeTab === 'thong-tin'
                                    ? 'border-blue-500 text-blue-600 bg-blue-50'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex items-center justify-center gap-2">
                                    <User size={18} />
                                    <span>Thông tin cá nhân</span>
                                </div>
                            </button>
                            <button
                                onClick={() => setActiveTab('mat-khau')}
                                className={`flex-1 px-6 py-4 text-sm font-semibold border-b-3 transition-all ${activeTab === 'mat-khau'
                                    ? 'border-purple-500 text-purple-600 bg-purple-50'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                <div className="flex items-center justify-center gap-2">
                                    <Shield size={18} />
                                    <span>Bảo mật</span>
                                </div>
                            </button>
                        </nav>
                    </div>

                    {activeTab === 'thong-tin' ? (
                        <>
                            <div className="px-8 py-6 bg-gradient-to-r from-blue-50 to-purple-50 flex items-center justify-between">
                                <div>
                                    <h2 className="text-lg font-bold text-gray-900">Thông tin cá nhân</h2>
                                    <p className="text-sm text-gray-600 mt-1">Quản lý thông tin và cập nhật hồ sơ của bạn</p>
                                </div>
                                {!isEditing ? (
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2 font-medium"
                                    >
                                        <Edit2 size={18} />
                                        Chỉnh sửa
                                    </button>
                                ) : (
                                    <div className="flex gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setIsEditing(false)}
                                            className="px-5 py-2.5 text-gray-700 bg-white border-2 border-gray-200 rounded-xl hover:bg-gray-50 transition-all font-medium"
                                        >
                                            Hủy
                                        </button>
                                        <button
                                            onClick={handleUpdateInfo}
                                            disabled={loading}
                                            className="px-5 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all disabled:opacity-50 shadow-md hover:shadow-lg font-medium flex items-center gap-2"
                                        >
                                            <CheckCircle size={18} />
                                            {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="p-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                            <User size={16} className="text-blue-600" />
                                            Họ và tên <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={userInfo.ho_ten}
                                            onChange={(e) => setUserInfo({ ...userInfo, ho_ten: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 transition-all"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                            <Mail size={16} className="text-purple-600" />
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            value={userInfo.email}
                                            disabled
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed"
                                        />
                                        <p className="text-xs text-gray-500">Email không thể thay đổi</p>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                            <Phone size={16} className="text-green-600" />
                                            Số điện thoại
                                        </label>
                                        <input
                                            type="tel"
                                            value={userInfo.so_dien_thoai}
                                            onChange={(e) => setUserInfo({ ...userInfo, so_dien_thoai: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 transition-all"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                            <Shield size={16} className="text-orange-600" />
                                            Vai trò
                                        </label>
                                        <input
                                            type="text"
                                            value={user?.vai_tro || 'Lễ tân'}
                                            disabled
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-500 cursor-not-allowed font-medium"
                                        />
                                    </div>

                                    <div className="md:col-span-2 space-y-2">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                            <MapPin size={16} className="text-red-600" />
                                            Địa chỉ
                                        </label>
                                        <input
                                            type="text"
                                            value={userInfo.dia_chi}
                                            onChange={(e) => setUserInfo({ ...userInfo, dia_chi: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-500 transition-all"
                                            placeholder="Nhập địa chỉ của bạn"
                                        />
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="px-8 py-6 bg-gradient-to-r from-purple-50 to-pink-50">
                                <h2 className="text-lg font-bold text-gray-900">Bảo mật tài khoản</h2>
                                <p className="text-sm text-gray-600 mt-1">Thay đổi mật khẩu để bảo mật tài khoản của bạn</p>
                            </div>

                            <form onSubmit={handleChangePassword} className="p-8">
                                <div className="max-w-2xl">
                                    {/* Security Info */}
                                    <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-2xl p-6 mb-8">
                                        <div className="flex items-start gap-4">
                                            <div className="p-3 bg-white rounded-xl shadow-md">
                                                <Shield size={24} className="text-purple-600" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 mb-2">Lưu ý về mật khẩu mạnh</h3>
                                                <ul className="text-sm text-gray-700 space-y-1">
                                                    <li>• Tối thiểu 6 ký tự</li>
                                                    <li>• Nên kết hợp chữ hoa, chữ thường và số</li>
                                                    <li>• Không sử dụng thông tin cá nhân dễ đoán</li>
                                                    <li>• Thay đổi mật khẩu định kỳ để bảo mật</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                                <Lock size={16} className="text-gray-600" />
                                                Mật khẩu hiện tại <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="password"
                                                value={passwordData.mat_khau_cu}
                                                onChange={(e) => setPasswordData({ ...passwordData, mat_khau_cu: e.target.value })}
                                                required
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                                placeholder="Nhập mật khẩu hiện tại"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                                <Lock size={16} className="text-blue-600" />
                                                Mật khẩu mới <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="password"
                                                value={passwordData.mat_khau_moi}
                                                onChange={(e) => setPasswordData({ ...passwordData, mat_khau_moi: e.target.value })}
                                                required
                                                minLength={6}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                                placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
                                            />
                                            {passwordData.mat_khau_moi && passwordData.mat_khau_moi.length < 6 && (
                                                <p className="text-xs text-red-500 flex items-center gap-1">
                                                    ⚠️ Mật khẩu phải có ít nhất 6 ký tự
                                                </p>
                                            )}
                                        </div>

                                        <div className="space-y-2">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                                                <Lock size={16} className="text-green-600" />
                                                Xác nhận mật khẩu mới <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="password"
                                                value={passwordData.xac_nhan_mat_khau}
                                                onChange={(e) => setPasswordData({ ...passwordData, xac_nhan_mat_khau: e.target.value })}
                                                required
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                                                placeholder="Nhập lại mật khẩu mới"
                                            />
                                            {passwordData.xac_nhan_mat_khau && passwordData.mat_khau_moi !== passwordData.xac_nhan_mat_khau && (
                                                <p className="text-xs text-red-500 flex items-center gap-1">
                                                    ⚠️ Mật khẩu xác nhận không khớp
                                                </p>
                                            )}
                                            {passwordData.xac_nhan_mat_khau && passwordData.mat_khau_moi === passwordData.xac_nhan_mat_khau && (
                                                <p className="text-xs text-green-600 flex items-center gap-1">
                                                    <CheckCircle size={12} /> Mật khẩu khớp
                                                </p>
                                            )}
                                        </div>

                                        <div className="pt-4">
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl font-semibold flex items-center gap-2"
                                            >
                                                <Shield size={20} />
                                                {loading ? 'Đang xử lý...' : 'Đổi mật khẩu'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TaiKhoan;
