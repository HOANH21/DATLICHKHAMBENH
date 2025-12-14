import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { User, Mail, Phone, MapPin, Calendar, Lock, Save, Camera, Shield, Edit2, CheckCircle, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';
import axiosClient from '@/api/axiosClient';

const AdminProfile: React.FC = () => {
    const { user, updateUser } = useAuth();
    const [loading, setLoading] = useState(false);
    const [fetchingData, setFetchingData] = useState(true);
    const [activeTab, setActiveTab] = useState<'info' | 'password'>('info');

    const [profileData, setProfileData] = useState({
        ho_ten: '',
        email: '',
        so_dien_thoai: '',
        dia_chi: '',
        ngay_sinh: '',
        gioi_tinh: 'Nam'
    });

    const [passwordData, setPasswordData] = useState({
        mat_khau_cu: '',
        mat_khau_moi: '',
        xac_nhan_mat_khau: ''
    });

    // Fetch dữ liệu mới nhất từ database
    const fetchUserProfile = async () => {
        if (!user?.id) return;

        try {
            setFetchingData(true);
            const response = await axiosClient.get(`/nguoi-dung/${user.id}`);
            const userData = response.data?.data || response.data;

            if (userData) {
                setProfileData({
                    ho_ten: userData.ho_ten || '',
                    email: userData.email || '',
                    so_dien_thoai: userData.so_dien_thoai || '',
                    dia_chi: userData.dia_chi || '',
                    ngay_sinh: userData.ngay_sinh ? new Date(userData.ngay_sinh).toISOString().split('T')[0] : '',
                    gioi_tinh: userData.gioi_tinh || 'Nam'
                });

                // Cập nhật lại context với dữ liệu mới
                if (updateUser) {
                    updateUser({ ...user, ...userData });
                }

                toast.success('Đã tải dữ liệu mới từ database', { autoClose: 2000 });
            }
        } catch (error: any) {
            console.error('Lỗi tải thông tin:', error);
            toast.error('Không thể tải thông tin người dùng');
        } finally {
            setFetchingData(false);
        }
    };

    useEffect(() => {
        fetchUserProfile();
    }, [user?.id]);

    // Fallback: Dùng dữ liệu từ context nếu API chưa load
    useEffect(() => {
        if (user && !fetchingData) {
            setProfileData(prev => ({
                ho_ten: prev.ho_ten || user.ho_ten || '',
                email: prev.email || user.email || '',
                so_dien_thoai: prev.so_dien_thoai || user.so_dien_thoai || '',
                dia_chi: prev.dia_chi || user.dia_chi || '',
                ngay_sinh: prev.ngay_sinh || ((user as any).ngay_sinh ? new Date((user as any).ngay_sinh).toISOString().split('T')[0] : ''),
                gioi_tinh: prev.gioi_tinh || (user as any).gioi_tinh || 'Nam'
            }));
        }
    }, [user, fetchingData]);

    const handleProfileChange = (field: string, value: string) => {
        setProfileData(prev => ({ ...prev, [field]: value }));
    };

    const handlePasswordChange = (field: string, value: string) => {
        setPasswordData(prev => ({ ...prev, [field]: value }));
    };

    const handleUpdateProfile = async () => {
        setLoading(true);
        try {
            const response = await axiosClient.put(`/nguoi-dung/${user?.id}`, profileData);
            if ((response as any).success) {
                toast.success('Cập nhật thông tin thành công!');
                if (updateUser) {
                    updateUser({ ...user, ...profileData });
                }
            }
        } catch (error: any) {
            console.error('Lỗi cập nhật:', error);
            toast.error(error.response?.data?.message || 'Không thể cập nhật thông tin');
        } finally {
            setLoading(false);
        }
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
            const response = await axiosClient.put(`/nguoi-dung/${user?.id}/doi-mat-khau`, {
                mat_khau_cu: passwordData.mat_khau_cu,
                mat_khau_moi: passwordData.mat_khau_moi
            });

            if ((response as any).success) {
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

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header với gradient */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                                <User className="text-white" size={28} />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-1">Thông tin cá nhân</h1>
                                <p className="text-gray-600">Quản lý thông tin tài khoản và bảo mật</p>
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
                                    onClick={fetchUserProfile}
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
                    {/* Sidebar - Avatar & Basic Info */}
                    <div className="col-span-12 lg:col-span-4">
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                            {/* Header gradient */}
                            <div className="h-24 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600"></div>

                            <div className="px-6 pb-6 -mt-12">
                                {/* Avatar */}
                                <div className="relative inline-block">
                                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-3xl font-bold shadow-xl ring-4 ring-white transform hover:scale-105 transition-transform duration-200">
                                        {user?.ho_ten?.charAt(0).toUpperCase() || 'A'}
                                    </div>
                                    <button className="absolute -bottom-1 -right-1 p-2 bg-white rounded-xl shadow-lg border-2 border-blue-100 hover:bg-blue-50 hover:border-blue-300 transition-all duration-200">
                                        <Camera size={16} className="text-blue-600" />
                                    </button>
                                </div>

                                <div className="mt-4">
                                    <h2 className="text-xl font-bold text-gray-900 mb-1">
                                        {user?.ho_ten || 'Administrator'}
                                    </h2>
                                    <p className="text-sm text-gray-500 mb-4 flex items-center">
                                        <Mail size={14} className="mr-1" />
                                        {user?.email}
                                    </p>

                                    {/* Role Badge */}
                                    <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl text-sm font-medium shadow-md">
                                        <Shield size={16} />
                                        <span>{user?.vai_tro || 'Quản trị viên'}</span>
                                    </div>
                                </div>

                                {/* Stats Cards */}
                                <div className="mt-6 space-y-3">
                                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-white rounded-lg shadow-sm">
                                                <Shield size={18} className="text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500">Vai trò</p>
                                                <p className="font-semibold text-gray-900">Admin</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                                        <div className="flex items-center space-x-3">
                                            <div className="p-2 bg-white rounded-lg shadow-sm">
                                                <Calendar size={18} className="text-green-600" />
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
                                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-3"></div>
                                        <p className="text-gray-600 font-medium">Đang tải dữ liệu từ database...</p>
                                    </div>
                                </div>
                            )}

                            {/* Tabs với gradient */}
                            <div className="border-b border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50">
                                <div className="flex space-x-1 px-6">
                                    <button
                                        onClick={() => setActiveTab('info')}
                                        className={`py-4 px-6 font-medium text-sm transition-all duration-200 relative ${activeTab === 'info'
                                            ? 'text-blue-600'
                                            : 'text-gray-500 hover:text-gray-700'
                                            }`}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <User size={18} />
                                            <span>Thông tin cá nhân</span>
                                        </div>
                                        {activeTab === 'info' && (
                                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-t-full"></div>
                                        )}
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('password')}
                                        className={`py-4 px-6 font-medium text-sm transition-all duration-200 relative ${activeTab === 'password'
                                            ? 'text-blue-600'
                                            : 'text-gray-500 hover:text-gray-700'
                                            }`}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <Lock size={18} />
                                            <span>Đổi mật khẩu</span>
                                        </div>
                                        {activeTab === 'password' && (
                                            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-t-full"></div>
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="p-8">
                                {activeTab === 'info' ? (
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {/* Họ tên */}
                                            <div className="group">
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Họ và tên <span className="text-red-500">*</span>
                                                </label>
                                                <div className="relative">
                                                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors" size={18} />
                                                    <input
                                                        type="text"
                                                        value={profileData.ho_ten}
                                                        onChange={(e) => handleProfileChange('ho_ten', e.target.value)}
                                                        className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
                                                        placeholder="Nhập họ và tên"
                                                    />
                                                </div>
                                            </div>

                                            {/* Email */}
                                            <div className="group">
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Email <span className="text-red-500">*</span>
                                                </label>
                                                <div className="relative">
                                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors" size={18} />
                                                    <input
                                                        type="email"
                                                        value={profileData.email}
                                                        onChange={(e) => handleProfileChange('email', e.target.value)}
                                                        className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
                                                        placeholder="Nhập email"
                                                    />
                                                </div>
                                            </div>

                                            {/* Số điện thoại */}
                                            <div className="group">
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Số điện thoại
                                                </label>
                                                <div className="relative">
                                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors" size={18} />
                                                    <input
                                                        type="text"
                                                        value={profileData.so_dien_thoai}
                                                        onChange={(e) => handleProfileChange('so_dien_thoai', e.target.value)}
                                                        className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
                                                        placeholder="Nhập số điện thoại"
                                                    />
                                                </div>
                                            </div>

                                            {/* Ngày sinh */}
                                            <div className="group">
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Ngày sinh
                                                </label>
                                                <div className="relative">
                                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors" size={18} />
                                                    <input
                                                        type="date"
                                                        value={profileData.ngay_sinh}
                                                        onChange={(e) => handleProfileChange('ngay_sinh', e.target.value)}
                                                        className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
                                                    />
                                                </div>
                                            </div>

                                            {/* Giới tính */}
                                            <div className="group">
                                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                    Giới tính
                                                </label>
                                                <select
                                                    value={profileData.gioi_tinh}
                                                    onChange={(e) => handleProfileChange('gioi_tinh', e.target.value)}
                                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300 bg-white"
                                                >
                                                    <option value="Nam">Nam</option>
                                                    <option value="Nữ">Nữ</option>
                                                    <option value="Khác">Khác</option>
                                                </select>
                                            </div>
                                        </div>

                                        {/* Địa chỉ */}
                                        <div className="group">
                                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                Địa chỉ
                                            </label>
                                            <div className="relative">
                                                <MapPin className="absolute left-3 top-3 text-gray-400 group-hover:text-blue-500 transition-colors" size={18} />
                                                <textarea
                                                    value={profileData.dia_chi}
                                                    onChange={(e) => handleProfileChange('dia_chi', e.target.value)}
                                                    rows={3}
                                                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300 resize-none"
                                                    placeholder="Nhập địa chỉ"
                                                />
                                            </div>
                                        </div>

                                        {/* Save Button */}
                                        <div className="flex justify-end pt-6 border-t-2 border-gray-100">
                                            <button
                                                onClick={handleUpdateProfile}
                                                disabled={loading}
                                                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:from-blue-600 hover:to-indigo-700 flex items-center space-x-2 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-medium"
                                            >
                                                <Save size={18} />
                                                <span>{loading ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
                                                <CheckCircle size={18} />
                                            </button>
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
                                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors" size={18} />
                                                <input
                                                    type="password"
                                                    value={passwordData.mat_khau_cu}
                                                    onChange={(e) => handlePasswordChange('mat_khau_cu', e.target.value)}
                                                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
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
                                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors" size={18} />
                                                <input
                                                    type="password"
                                                    value={passwordData.mat_khau_moi}
                                                    onChange={(e) => handlePasswordChange('mat_khau_moi', e.target.value)}
                                                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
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
                                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-blue-500 transition-colors" size={18} />
                                                <input
                                                    type="password"
                                                    value={passwordData.xac_nhan_mat_khau}
                                                    onChange={(e) => handlePasswordChange('xac_nhan_mat_khau', e.target.value)}
                                                    className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 hover:border-gray-300"
                                                    placeholder="Nhập lại mật khẩu mới"
                                                />
                                            </div>
                                        </div>

                                        {/* Info Box */}
                                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-4 flex items-start space-x-3">
                                            <div className="p-2 bg-blue-500 rounded-lg">
                                                <Shield className="text-white" size={20} />
                                            </div>
                                            <div>
                                                <p className="text-sm font-semibold text-blue-900 mb-1">Lưu ý bảo mật</p>
                                                <p className="text-sm text-blue-700">
                                                    Mật khẩu phải có ít nhất 6 ký tự. Bạn sẽ cần đăng nhập lại sau khi đổi mật khẩu.
                                                </p>
                                            </div>
                                        </div>

                                        {/* Change Password Button */}
                                        <div className="flex justify-end pt-6 border-t-2 border-gray-100">
                                            <button
                                                onClick={handleChangePassword}
                                                disabled={loading}
                                                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl hover:from-blue-600 hover:to-indigo-700 flex items-center space-x-2 disabled:opacity-50 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-medium"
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

export default AdminProfile;
