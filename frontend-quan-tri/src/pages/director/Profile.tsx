import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { User, Mail, Phone, MapPin, Edit2, Save, X, Shield, Calendar, Briefcase, CheckCircle, RefreshCw, Lock } from 'lucide-react';
import { toast } from 'react-toastify';
import authApi from '@/api/authApi';
import axios from 'axios';

const DirectorProfile = () => {
    const { user, updateUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [fetchingData, setFetchingData] = useState(true);
    const [activeTab, setActiveTab] = useState<'info' | 'password'>('info');

    const [formData, setFormData] = useState({
        ho_ten: '',
        so_dien_thoai: '',
        dia_chi: ''
    });

    const [passwordData, setPasswordData] = useState({
        mat_khau_cu: '',
        mat_khau_moi: '',
        xac_nhan_mat_khau: ''
    });

    useEffect(() => {
        loadUserInfo();
    }, []);

    const loadUserInfo = async () => {
        try {
            setFetchingData(true);
            if (user?.id) {
                // Fetch dữ liệu từ database
                const token = localStorage.getItem('admin_token');
                const response = await axios.get(
                    `${import.meta.env.VITE_API_URL}/nguoi-dung/${user.id}`,
                    { headers: { Authorization: `Bearer ${token}` } }
                );

                const userData = response.data?.data || response.data;

                if (userData) {
                    setFormData({
                        ho_ten: userData.ho_ten || '',
                        so_dien_thoai: userData.so_dien_thoai || '',
                        dia_chi: userData.dia_chi || ''
                    });

                    // Cập nhật context
                    if (updateUser) {
                        updateUser({ ...user, ...userData });
                    }

                    toast.success('Đã tải dữ liệu từ database', { autoClose: 2000 });
                }
            } else if (user) {
                setFormData({
                    ho_ten: user.ho_ten || '',
                    so_dien_thoai: user.so_dien_thoai || '',
                    dia_chi: user.dia_chi || ''
                });
            }
        } catch (error: any) {
            console.error('Lỗi khi load user info:', error);
            toast.error('Không thể tải thông tin người dùng');
        } finally {
            setFetchingData(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem('admin_token');
            const response = await axios.put(
                `${import.meta.env.VITE_API_URL}/nguoi-dung/cap-nhat`,
                {
                    ho_ten: formData.ho_ten,
                    so_dien_thoai: formData.so_dien_thoai,
                    dia_chi: formData.dia_chi
                },
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            if (response.data.success) {
                toast.success('Cập nhật thông tin thành công!');
                setIsEditing(false);
                if (updateUser && user) {
                    updateUser({
                        ...user,
                        ho_ten: formData.ho_ten,
                        so_dien_thoai: formData.so_dien_thoai,
                        dia_chi: formData.dia_chi
                    });
                }
            }
        } catch (error: any) {
            console.error('Lỗi khi cập nhật thông tin:', error);
            toast.error(error.response?.data?.message || 'Có lỗi xảy ra khi cập nhật thông tin');
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = (field: string, value: string) => {
        setPasswordData(prev => ({ ...prev, [field]: value }));
    };

    const handleChangePassword = async () => {
        if (passwordData.mat_khau_moi !== passwordData.xac_nhan_mat_khau) {
            toast.error('Mật khẩu mới và xác nhận mật khẩu không khớp!');
            return;
        }

        if (passwordData.mat_khau_moi.length < 6) {
            toast.error('Mật khẩu mới phải có ít nhất 6 ký tự!');
            return;
        }

        setLoading(true);
        try {
            const token = localStorage.getItem('admin_token');
            const response = await axios.put(
                `${import.meta.env.VITE_API_URL}/nguoi-dung/${user?.id}/doi-mat-khau`,
                {
                    mat_khau_cu: passwordData.mat_khau_cu,
                    mat_khau_moi: passwordData.mat_khau_moi
                },
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            if ((response as any).success || response.data?.success) {
                toast.success('Đổi mật khẩu thành công!');
                setPasswordData({
                    mat_khau_cu: '',
                    mat_khau_moi: '',
                    xac_nhan_mat_khau: ''
                });
            }
        } catch (error: any) {
            console.error('Lỗi đổi mật khẩu:', error);
            toast.error(error.response?.data?.message || 'Không thể đổi mật khẩu');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        loadUserInfo();
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-gray-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl shadow-lg">
                                <Briefcase className="text-white" size={28} />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-1">Thông tin cá nhân</h1>
                                <p className="text-gray-600">Quản lý thông tin tài khoản Ban Giám Đốc</p>
                            </div>
                        </div>
                        {/* Database Status Badge */}
                        {!fetchingData && (
                            <div className="flex items-center space-x-3">
                                <div className="flex items-center space-x-2 px-4 py-2 bg-green-50 border border-green-200 rounded-lg">
                                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                    <span className="text-sm font-medium text-green-700">Dữ liệu từ database</span>
                                </div>
                                <button
                                    onClick={loadUserInfo}
                                    className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                                    title="Tải lại dữ liệu"
                                >
                                    <RefreshCw size={18} className="text-gray-600" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-6">
                    {/* Sidebar - Avatar & Info */}
                    <div className="col-span-12 lg:col-span-4">
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                            {/* Header gradient */}
                            <div className="h-24 bg-gradient-to-r from-purple-500 via-indigo-600 to-purple-600"></div>

                            <div className="px-6 pb-6 -mt-12">
                                {/* Avatar */}
                                <div className="relative inline-block">
                                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold shadow-xl ring-4 ring-white">
                                        {user?.ho_ten?.charAt(0).toUpperCase() || 'G'}
                                    </div>
                                </div>

                                <div className="mt-4">
                                    <h2 className="text-xl font-bold text-gray-900 mb-1">
                                        {user?.ho_ten || 'Ban Giám Đốc'}
                                    </h2>
                                    <p className="text-sm text-gray-500 mb-4 flex items-center">
                                        <Mail size={14} className="mr-1" />
                                        {user?.email}
                                    </p>

                                    {/* Role Badge */}
                                    <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl text-sm font-medium shadow-md">
                                        <Shield size={16} />
                                        <span>{user?.vai_tro || 'Ban Giám Đốc'}</span>
                                    </div>
                                </div>

                                {/* Stats Cards */}
                                <div className="mt-6 space-y-3">
                                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-white rounded-lg shadow-sm">
                                                <Shield size={18} className="text-purple-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500">Vai trò</p>
                                                <p className="font-semibold text-gray-900">Giám Đốc</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-white rounded-lg shadow-sm">
                                                <Calendar size={18} className="text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500">Ngày tham gia</p>
                                                <p className="font-semibold text-gray-900">
                                                    {(user as any)?.createdAt ? new Date((user as any).createdAt).toLocaleDateString('vi-VN') : 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="col-span-12 lg:col-span-8">
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden relative">
                            {/* Loading Overlay */}
                            {fetchingData && (
                                <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10 rounded-2xl">
                                    <div className="text-center">
                                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-3"></div>
                                        <p className="text-gray-600 font-medium">Đang tải dữ liệu từ database...</p>
                                    </div>
                                </div>
                            )}

                            {/* Tabs */}
                            <div className="border-b border-gray-200 bg-gradient-to-r from-gray-50 to-purple-50">
                                <div className="flex space-x-1 px-6">
                                    <button
                                        onClick={() => setActiveTab('info')}
                                        className={`py-4 px-6 font-medium text-sm transition-all duration-200 relative ${activeTab === 'info'
                                                ? 'text-purple-600'
                                                : 'text-gray-500 hover:text-gray-700'
                                            }`}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <User size={18} />
                                            <span>Thông tin cá nhân</span>
                                        </div>
                                        {activeTab === 'info' && (
                                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-t-full"></div>
                                        )}
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('password')}
                                        className={`py-4 px-6 font-medium text-sm transition-all duration-200 relative ${activeTab === 'password'
                                                ? 'text-purple-600'
                                                : 'text-gray-500 hover:text-gray-700'
                                            }`}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <Lock size={18} />
                                            <span>Đổi mật khẩu</span>
                                        </div>
                                        {activeTab === 'password' && (
                                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-t-full"></div>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Header - Only show for info tab */}
                            {activeTab === 'info' && (
                                <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-purple-50 flex items-center justify-between">
                                    <h2 className="font-semibold text-gray-900 flex items-center space-x-2">
                                        <User size={20} />
                                        <span>Thông tin chi tiết</span>
                                    </h2>
                                    {!isEditing ? (
                                        <button
                                            onClick={() => setIsEditing(true)}
                                            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg"
                                        >
                                            <Edit2 size={16} />
                                            <span>Chỉnh sửa</span>
                                        </button>
                                    ) : (
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                onClick={handleCancel}
                                                className="flex items-center space-x-2 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                            >
                                                <X size={16} />
                                                <span>Hủy</span>
                                            </button>
                                            <button
                                                onClick={handleSubmit}
                                                disabled={loading}
                                                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 disabled:opacity-50 shadow-md hover:shadow-lg transition-all"
                                            >
                                                <Save size={16} />
                                                <span>{loading ? 'Đang lưu...' : 'Lưu'}</span>
                                                {!loading && <CheckCircle size={16} />}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="p-8">
                                {activeTab === 'info' ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Họ và tên */}
                                        <div className="group">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                                <User size={16} className="text-purple-500" />
                                                Họ và tên
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.ho_ten}
                                                onChange={(e) => setFormData({ ...formData, ho_ten: e.target.value })}
                                                disabled={!isEditing}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 disabled:bg-gray-50 transition-all duration-200 hover:border-gray-300"
                                            />
                                        </div>

                                        {/* Email */}
                                        <div className="group">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                                <Mail size={16} className="text-purple-500" />
                                                Email
                                            </label>
                                            <input
                                                type="email"
                                                value={user?.email || ''}
                                                disabled
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-500"
                                            />
                                        </div>

                                        {/* Số điện thoại */}
                                        <div className="group">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                                <Phone size={16} className="text-purple-500" />
                                                Số điện thoại
                                            </label>
                                            <input
                                                type="tel"
                                                value={formData.so_dien_thoai}
                                                onChange={(e) => setFormData({ ...formData, so_dien_thoai: e.target.value })}
                                                disabled={!isEditing}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 disabled:bg-gray-50 transition-all duration-200 hover:border-gray-300"
                                                placeholder="Nhập số điện thoại"
                                            />
                                        </div>

                                        {/* Vai trò */}
                                        <div className="group">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                                <Shield size={16} className="text-purple-500" />
                                                Vai trò
                                            </label>
                                            <input
                                                type="text"
                                                value={user?.vai_tro || 'Ban giám đốc'}
                                                disabled
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 text-gray-500"
                                            />
                                        </div>

                                        {/* Địa chỉ */}
                                        <div className="md:col-span-2 group">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                                <MapPin size={16} className="text-purple-500" />
                                                Địa chỉ
                                            </label>
                                            <textarea
                                                value={formData.dia_chi}
                                                onChange={(e) => setFormData({ ...formData, dia_chi: e.target.value })}
                                                disabled={!isEditing}
                                                rows={3}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 disabled:bg-gray-50 transition-all duration-200 hover:border-gray-300 resize-none"
                                                placeholder="Nhập địa chỉ"
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        {/* Mật khẩu cũ */}
                                        <div className="group">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Mật khẩu hiện tại <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-purple-500 transition-colors" size={18} />
                                                <input
                                                    type="password"
                                                    value={passwordData.mat_khau_cu}
                                                    onChange={(e) => handlePasswordChange('mat_khau_cu', e.target.value)}
                                                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 hover:border-gray-300"
                                                    placeholder="Nhập mật khẩu hiện tại"
                                                />
                                            </div>
                                        </div>

                                        {/* Mật khẩu mới */}
                                        <div className="group">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Mật khẩu mới <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-purple-500 transition-colors" size={18} />
                                                <input
                                                    type="password"
                                                    value={passwordData.mat_khau_moi}
                                                    onChange={(e) => handlePasswordChange('mat_khau_moi', e.target.value)}
                                                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 hover:border-gray-300"
                                                    placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
                                                />
                                            </div>
                                        </div>

                                        {/* Xác nhận mật khẩu */}
                                        <div className="group">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Xác nhận mật khẩu mới <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-purple-500 transition-colors" size={18} />
                                                <input
                                                    type="password"
                                                    value={passwordData.xac_nhan_mat_khau}
                                                    onChange={(e) => handlePasswordChange('xac_nhan_mat_khau', e.target.value)}
                                                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 hover:border-gray-300"
                                                    placeholder="Nhập lại mật khẩu mới"
                                                />
                                            </div>
                                        </div>

                                        {/* Info Box */}
                                        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-xl p-4 flex items-start space-x-3">
                                            <div className="p-2 bg-purple-500 rounded-lg">
                                                <Shield className="text-white" size={20} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-purple-900 mb-1">Lưu ý bảo mật</p>
                                                <p className="text-sm text-purple-700">
                                                    Mật khẩu phải có ít nhất 6 ký tự. Bạn sẽ cần đăng nhập lại sau khi đổi mật khẩu.
                                                </p>
                                            </div>
                                        </div>

                                        {/* Change Password Button */}
                                        <div className="flex justify-end pt-6 border-t-2 border-gray-100">
                                            <button
                                                onClick={handleChangePassword}
                                                disabled={loading}
                                                className="px-8 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl hover:from-purple-600 hover:to-indigo-700 flex items-center space-x-2 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-medium"
                                            >
                                                <Lock size={18} />
                                                <span>{loading ? 'Đang xử lý...' : 'Đổi mật khẩu'}</span>
                                                <CheckCircle size={18} />
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DirectorProfile;
