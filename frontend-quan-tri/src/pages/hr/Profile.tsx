import { useState, useEffect } from 'react';
import {
    UserIcon,
    EnvelopeIcon,
    PhoneIcon,
    MapPinIcon,
    CakeIcon,
    KeyIcon,
    PencilIcon,
    CheckIcon,
    XMarkIcon
} from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';

const HRProfile = () => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [editMode, setEditMode] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);

    const [formData, setFormData] = useState({
        ho_ten: '',
        so_dien_thoai: '',
        ngay_sinh: '',
        gioi_tinh: 'Nam' as 'Nam' | 'Nữ' | 'Khác',
        dia_chi: ''
    });

    const [passwordData, setPasswordData] = useState({
        mat_khau_cu: '',
        mat_khau_moi: '',
        xac_nhan_mat_khau: ''
    });

    useEffect(() => {
        fetchUserInfo();
    }, []);

    const fetchUserInfo = () => {
        try {
            setLoading(true);
            // Lấy thông tin từ localStorage
            const userInfo = JSON.parse(localStorage.getItem('admin_user') || '{}');
            setUser(userInfo);
            setFormData({
                ho_ten: userInfo.ho_ten || '',
                so_dien_thoai: userInfo.so_dien_thoai || '',
                ngay_sinh: userInfo.ngay_sinh || '',
                gioi_tinh: userInfo.gioi_tinh || 'Nam',
                dia_chi: userInfo.dia_chi || ''
            });
        } catch (error) {
            console.error('Lỗi tải thông tin:', error);
            toast.error('Không thể tải thông tin cá nhân');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async () => {
        try {
            // TODO: Call API to update user info
            toast.success('Cập nhật thông tin thành công');

            // Update localStorage
            const updatedUser = { ...user, ...formData };
            localStorage.setItem('admin_user', JSON.stringify(updatedUser));
            setUser(updatedUser);
            setEditMode(false);
        } catch (error: any) {
            console.error('Lỗi cập nhật:', error);
            toast.error('Không thể cập nhật thông tin');
        }
    };

    const handleChangePassword = async () => {
        try {
            if (passwordData.mat_khau_moi !== passwordData.xac_nhan_mat_khau) {
                toast.error('Mật khẩu xác nhận không khớp');
                return;
            }

            if (passwordData.mat_khau_moi.length < 6) {
                toast.error('Mật khẩu mới phải có ít nhất 6 ký tự');
                return;
            }

            // TODO: Call API to change password
            toast.success('Đổi mật khẩu thành công');
            setShowPasswordModal(false);
            setPasswordData({
                mat_khau_cu: '',
                mat_khau_moi: '',
                xac_nhan_mat_khau: ''
            });
        } catch (error: any) {
            console.error('Lỗi đổi mật khẩu:', error);
            toast.error('Không thể đổi mật khẩu');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Thông tin cá nhân</h1>
                        <p className="text-gray-600 mt-1">Quản lý thông tin tài khoản của bạn</p>
                    </div>
                    <UserIcon className="h-12 w-12 text-pink-600" />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Card */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="text-center">
                            <div className="h-24 w-24 mx-auto bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-3xl font-bold">
                                    {user?.ho_ten?.charAt(0)?.toUpperCase() || 'U'}
                                </span>
                            </div>
                            <h2 className="mt-4 text-xl font-semibold text-gray-900">{user?.ho_ten}</h2>
                            <p className="text-gray-500">{user?.vaiTro?.ten_vai_tro || 'Phòng Nhân sự'}</p>
                            <div className="mt-4 pt-4 border-t border-gray-200">
                                <div className="flex items-center justify-center text-sm text-gray-600">
                                    <EnvelopeIcon className="h-4 w-4 mr-2" />
                                    {user?.email}
                                </div>
                                {user?.so_dien_thoai && (
                                    <div className="flex items-center justify-center text-sm text-gray-600 mt-2">
                                        <PhoneIcon className="h-4 w-4 mr-2" />
                                        {user.so_dien_thoai}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="mt-6 space-y-3">
                            <button
                                onClick={() => setShowPasswordModal(true)}
                                className="w-full flex items-center justify-center px-4 py-2 border border-pink-600 text-pink-600 rounded-lg hover:bg-pink-50 transition-colors"
                            >
                                <KeyIcon className="h-5 w-5 mr-2" />
                                Đổi mật khẩu
                            </button>
                        </div>

                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Trạng thái:</span>
                                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                                        {user?.trang_thai || 'Hoạt động'}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Ngày tham gia:</span>
                                    <span className="text-gray-900">
                                        {user?.ngay_tao ? new Date(user.ngay_tao).toLocaleDateString('vi-VN') : 'N/A'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Information Form */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-semibold text-gray-800">Thông tin chi tiết</h3>
                            {!editMode ? (
                                <button
                                    onClick={() => setEditMode(true)}
                                    className="flex items-center px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
                                >
                                    <PencilIcon className="h-4 w-4 mr-2" />
                                    Chỉnh sửa
                                </button>
                            ) : (
                                <div className="flex space-x-2">
                                    <button
                                        onClick={handleUpdate}
                                        className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                    >
                                        <CheckIcon className="h-4 w-4 mr-2" />
                                        Lưu
                                    </button>
                                    <button
                                        onClick={() => {
                                            setEditMode(false);
                                            fetchUserInfo();
                                        }}
                                        className="flex items-center px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                    >
                                        <XMarkIcon className="h-4 w-4 mr-2" />
                                        Hủy
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <UserIcon className="h-4 w-4 inline mr-1" />
                                    Họ và tên
                                </label>
                                <input
                                    type="text"
                                    value={formData.ho_ten}
                                    onChange={(e) => setFormData({ ...formData, ho_ten: e.target.value })}
                                    disabled={!editMode}
                                    className={`w-full px-4 py-2 border rounded-lg ${editMode
                                            ? 'border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent'
                                            : 'border-gray-200 bg-gray-50'
                                        }`}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <EnvelopeIcon className="h-4 w-4 inline mr-1" />
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={user?.email}
                                    disabled
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <PhoneIcon className="h-4 w-4 inline mr-1" />
                                    Số điện thoại
                                </label>
                                <input
                                    type="tel"
                                    value={formData.so_dien_thoai}
                                    onChange={(e) => setFormData({ ...formData, so_dien_thoai: e.target.value })}
                                    disabled={!editMode}
                                    className={`w-full px-4 py-2 border rounded-lg ${editMode
                                            ? 'border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent'
                                            : 'border-gray-200 bg-gray-50'
                                        }`}
                                    placeholder="0912345678"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <CakeIcon className="h-4 w-4 inline mr-1" />
                                    Ngày sinh
                                </label>
                                <input
                                    type="date"
                                    value={formData.ngay_sinh}
                                    onChange={(e) => setFormData({ ...formData, ngay_sinh: e.target.value })}
                                    disabled={!editMode}
                                    className={`w-full px-4 py-2 border rounded-lg ${editMode
                                            ? 'border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent'
                                            : 'border-gray-200 bg-gray-50'
                                        }`}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Giới tính
                                </label>
                                <select
                                    value={formData.gioi_tinh}
                                    onChange={(e) => setFormData({ ...formData, gioi_tinh: e.target.value as any })}
                                    disabled={!editMode}
                                    className={`w-full px-4 py-2 border rounded-lg ${editMode
                                            ? 'border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent'
                                            : 'border-gray-200 bg-gray-50'
                                        }`}
                                >
                                    <option value="Nam">Nam</option>
                                    <option value="Nữ">Nữ</option>
                                    <option value="Khác">Khác</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Vai trò
                                </label>
                                <input
                                    type="text"
                                    value={user?.vaiTro?.ten_vai_tro || 'Phòng Nhân sự'}
                                    disabled
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    <MapPinIcon className="h-4 w-4 inline mr-1" />
                                    Địa chỉ
                                </label>
                                <textarea
                                    value={formData.dia_chi}
                                    onChange={(e) => setFormData({ ...formData, dia_chi: e.target.value })}
                                    disabled={!editMode}
                                    rows={3}
                                    className={`w-full px-4 py-2 border rounded-lg ${editMode
                                            ? 'border-gray-300 focus:ring-2 focus:ring-pink-500 focus:border-transparent'
                                            : 'border-gray-200 bg-gray-50'
                                        }`}
                                    placeholder="Nhập địa chỉ đầy đủ"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Change Password Modal */}
            {showPasswordModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Đổi mật khẩu</h2>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Mật khẩu hiện tại
                                    </label>
                                    <input
                                        type="password"
                                        value={passwordData.mat_khau_cu}
                                        onChange={(e) => setPasswordData({ ...passwordData, mat_khau_cu: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                        placeholder="Nhập mật khẩu hiện tại"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Mật khẩu mới
                                    </label>
                                    <input
                                        type="password"
                                        value={passwordData.mat_khau_moi}
                                        onChange={(e) => setPasswordData({ ...passwordData, mat_khau_moi: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                        placeholder="Nhập mật khẩu mới"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Xác nhận mật khẩu mới
                                    </label>
                                    <input
                                        type="password"
                                        value={passwordData.xac_nhan_mat_khau}
                                        onChange={(e) => setPasswordData({ ...passwordData, xac_nhan_mat_khau: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                        placeholder="Nhập lại mật khẩu mới"
                                    />
                                </div>
                                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                                    <p className="text-sm text-yellow-800">
                                        <strong>Lưu ý:</strong> Mật khẩu phải có ít nhất 6 ký tự.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowPasswordModal(false);
                                    setPasswordData({
                                        mat_khau_cu: '',
                                        mat_khau_moi: '',
                                        xac_nhan_mat_khau: ''
                                    });
                                }}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleChangePassword}
                                className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
                            >
                                Đổi mật khẩu
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HRProfile;
