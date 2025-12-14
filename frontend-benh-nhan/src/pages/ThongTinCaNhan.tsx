import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import userApi, { CapNhatThongTinData, DoiMatKhauData } from '@/api/userApi';
import { toast } from 'react-toastify';
import {
    User,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Droplet,
    AlertCircle,
    Save,
    Edit2,
    X,
    Camera,
    Lock,
    Eye,
    EyeOff
} from 'lucide-react';

const ThongTinCaNhan = () => {
    const { user, updateUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [showPasswords, setShowPasswords] = useState({
        old: false,
        new: false,
        confirm: false
    });
    const [passwordData, setPasswordData] = useState<DoiMatKhauData>({
        mat_khau_cu: '',
        mat_khau_moi: '',
        xac_nhan_mat_khau: ''
    });
    const [formData, setFormData] = useState<CapNhatThongTinData>({
        ho_ten: '',
        so_dien_thoai: '',
        ngay_sinh: '',
        gioi_tinh: 'Khác',
        dia_chi: '',
        nhom_mau: undefined,
        tien_su_benh: '',
        di_ung: ''
    });

    useEffect(() => {
        loadUserInfo();
    }, []);

    const loadUserInfo = async () => {
        try {
            const response: any = await userApi.layThongTin();
            console.log('Response từ API:', response);

            if (response.success && response.data) {
                const userData = response.data;

                // Format ngày sinh về YYYY-MM-DD cho input type="date"
                let formattedDate = '';
                if (userData.ngay_sinh) {
                    const date = new Date(userData.ngay_sinh);
                    if (!isNaN(date.getTime())) {
                        // Format thành YYYY-MM-DD
                        formattedDate = date.toISOString().split('T')[0];
                    }
                }
                console.log('📅 Ngày sinh gốc:', userData.ngay_sinh, '→ Formatted:', formattedDate);

                setFormData({
                    ho_ten: userData.ho_ten || '',
                    so_dien_thoai: userData.so_dien_thoai || '',
                    ngay_sinh: formattedDate,
                    gioi_tinh: userData.gioi_tinh || 'Khác',
                    dia_chi: userData.dia_chi || '',
                    nhom_mau: userData.nhom_mau || undefined,
                    tien_su_benh: userData.tien_su_benh || '',
                    di_ung: userData.di_ung || ''
                });
            } else {
                console.error('Response không có success hoặc data:', response);
                toast.error('Không thể tải thông tin người dùng');
            }
        } catch (error: any) {
            console.error('Lỗi khi load user info:', error);
            console.error('Error response:', error.response);
            toast.error(error.response?.data?.message || 'Không thể tải thông tin người dùng');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response: any = await userApi.capNhatThongTin(formData);
            console.log('✅ Response từ API cập nhật:', response);

            if (response.success) {
                toast.success('Cập nhật thông tin thành công!');
                setIsEditing(false);

                // Cập nhật context
                if (updateUser && response.data) {
                    updateUser(response.data);
                }

                // Reload lại thông tin để đảm bảo dữ liệu mới nhất
                await loadUserInfo();
            } else {
                toast.error(response.message || 'Cập nhật thất bại');
            }
        } catch (error: any) {
            console.error('❌ Lỗi cập nhật:', error);
            toast.error(error.response?.data?.message || error.message || 'Cập nhật thất bại');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        loadUserInfo(); // Reload lại data gốc
    };

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate
        if (passwordData.mat_khau_moi.length < 6) {
            toast.error('Mật khẩu mới phải có ít nhất 6 ký tự');
            return;
        }

        if (passwordData.mat_khau_moi !== passwordData.xac_nhan_mat_khau) {
            toast.error('Mật khẩu xác nhận không khớp');
            return;
        }

        setLoading(true);
        try {
            const response: any = await userApi.doiMatKhau(passwordData);
            if (response.success) {
                toast.success('Đổi mật khẩu thành công!');
                setShowPasswordModal(false);
                setPasswordData({
                    mat_khau_cu: '',
                    mat_khau_moi: '',
                    xac_nhan_mat_khau: ''
                });
                setShowPasswords({ old: false, new: false, confirm: false });
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Đổi mật khẩu thất bại');
        } finally {
            setLoading(false);
        }
    };

    const handleAvatarChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Kiểm tra loại file
        if (!file.type.startsWith('image/')) {
            toast.error('Vui lòng chọn file ảnh');
            return;
        }

        // Kiểm tra kích thước (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            toast.error('Kích thước ảnh tối đa 5MB');
            return;
        }

        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('avatar', file);

            const response: any = await userApi.capNhatAvatar(formData);
            if (response.success) {
                toast.success('Cập nhật avatar thành công!');
                // Reload user info để lấy avatar mới
                loadUserInfo();
                // Cập nhật context
                if (updateUser && user) {
                    updateUser({ ...user, avatar: response.data.avatar });
                }
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Upload avatar thất bại');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden">
                {/* Header */}
                <div className="bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] px-8 py-10 text-white">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6">
                            <div className="w-28 h-28 bg-white rounded-3xl flex items-center justify-center text-[#90CAF9] text-5xl font-bold relative group shadow-lg overflow-hidden">
                                {user?.avatar ? (
                                    <img
                                        src={`http://localhost:5000${user.avatar}`}
                                        alt={user.ho_ten}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    user?.ho_ten?.charAt(0).toUpperCase()
                                )}
                                <label
                                    htmlFor="avatar-upload"
                                    className="absolute inset-0 bg-black bg-opacity-50 rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                                >
                                    <Camera className="text-white" size={28} />
                                </label>
                                <input
                                    id="avatar-upload"
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleAvatarChange}
                                    disabled={loading}
                                />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold">{user?.ho_ten}</h1>
                                <p className="text-white text-opacity-90 flex items-center gap-2 mt-2 text-lg">
                                    <Mail size={18} />
                                    {user?.email}
                                </p>
                            </div>
                        </div>
                        {!isEditing && (
                            <button
                                onClick={() => setIsEditing(true)}
                                className="bg-white text-[#90CAF9] px-8 py-3 rounded-2xl font-bold hover:shadow-lg transition-all duration-300 flex items-center gap-2 hover:-translate-y-0.5"
                            >
                                <Edit2 size={20} />
                                Chỉnh sửa
                            </button>
                        )}
                    </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Họ tên */}
                        <div>
                            <label className="block text-sm font-bold text-[#424242] mb-3">
                                <User className="inline mr-2" size={18} />
                                Họ và tên
                            </label>
                            <input
                                type="text"
                                value={formData.ho_ten}
                                onChange={(e) => setFormData({ ...formData, ho_ten: e.target.value })}
                                disabled={!isEditing}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent disabled:bg-[#F5F5F5] disabled:text-[#757575] transition-all duration-300"
                            />
                        </div>

                        {/* Email (không cho edit) */}
                        <div>
                            <label className="block text-sm font-bold text-[#424242] mb-3">
                                <Mail className="inline mr-2" size={18} />
                                Email
                            </label>
                            <input
                                type="email"
                                value={user?.email || ''}
                                disabled
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl bg-[#F5F5F5] text-[#757575]"
                            />
                        </div>

                        {/* Số điện thoại */}
                        <div>
                            <label className="block text-sm font-bold text-[#424242] mb-3">
                                <Phone className="inline mr-2" size={18} />
                                Số điện thoại
                            </label>
                            <input
                                type="tel"
                                value={formData.so_dien_thoai}
                                onChange={(e) => setFormData({ ...formData, so_dien_thoai: e.target.value })}
                                disabled={!isEditing}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent disabled:bg-[#F5F5F5] disabled:text-[#757575] transition-all duration-300"
                            />
                        </div>

                        {/* Ngày sinh */}
                        <div>
                            <label className="block text-sm font-bold text-[#424242] mb-3">
                                <Calendar className="inline mr-2" size={18} />
                                Ngày sinh
                            </label>
                            <input
                                type="date"
                                value={formData.ngay_sinh}
                                onChange={(e) => setFormData({ ...formData, ngay_sinh: e.target.value })}
                                disabled={!isEditing}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent disabled:bg-[#F5F5F5] disabled:text-[#757575] transition-all duration-300"
                            />
                        </div>

                        {/* Giới tính */}
                        <div>
                            <label className="block text-sm font-bold text-[#424242] mb-3">
                                Giới tính
                            </label>
                            <select
                                value={formData.gioi_tinh}
                                onChange={(e) => setFormData({ ...formData, gioi_tinh: e.target.value as any })}
                                disabled={!isEditing}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent disabled:bg-[#F5F5F5] disabled:text-[#757575] transition-all duration-300"
                            >
                                <option value="Nam">Nam</option>
                                <option value="Nữ">Nữ</option>
                                <option value="Khác">Khác</option>
                            </select>
                        </div>

                        {/* Nhóm máu */}
                        <div>
                            <label className="block text-sm font-bold text-[#424242] mb-3">
                                <Droplet className="inline mr-2" size={18} />
                                Nhóm máu
                            </label>
                            <select
                                value={formData.nhom_mau || ''}
                                onChange={(e) => setFormData({ ...formData, nhom_mau: e.target.value as any })}
                                disabled={!isEditing}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent disabled:bg-[#F5F5F5] disabled:text-[#757575] transition-all duration-300"
                            >
                                <option value="">Chưa xác định</option>
                                <option value="A">A</option>
                                <option value="B">B</option>
                                <option value="AB">AB</option>
                                <option value="O">O</option>
                            </select>
                        </div>

                        {/* Địa chỉ */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-[#424242] mb-3">
                                <MapPin className="inline mr-2" size={18} />
                                Địa chỉ
                            </label>
                            <input
                                type="text"
                                value={formData.dia_chi}
                                onChange={(e) => setFormData({ ...formData, dia_chi: e.target.value })}
                                disabled={!isEditing}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent disabled:bg-[#F5F5F5] disabled:text-[#757575] transition-all duration-300"
                                placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành phố"
                            />
                        </div>

                        {/* Tiền sử bệnh */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-[#424242] mb-3">
                                <AlertCircle className="inline mr-2" size={18} />
                                Tiền sử bệnh
                            </label>
                            <textarea
                                value={formData.tien_su_benh}
                                onChange={(e) => setFormData({ ...formData, tien_su_benh: e.target.value })}
                                disabled={!isEditing}
                                rows={3}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent disabled:bg-[#F5F5F5] disabled:text-[#757575] transition-all duration-300"
                                placeholder="Các bệnh đã từng mắc, bệnh mãn tính..."
                            />
                        </div>

                        {/* Dị ứng */}
                        <div className="md:col-span-2">
                            <label className="block text-sm font-bold text-[#424242] mb-3">
                                <AlertCircle className="inline mr-2 text-[#EF9A9A]" size={18} />
                                Dị ứng thuốc/thực phẩm
                            </label>
                            <textarea
                                value={formData.di_ung}
                                onChange={(e) => setFormData({ ...formData, di_ung: e.target.value })}
                                disabled={!isEditing}
                                rows={3}
                                className="w-full px-5 py-3 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent disabled:bg-[#F5F5F5] disabled:text-[#757575] transition-all duration-300"
                                placeholder="Thuốc, thực phẩm gây dị ứng..."
                            />
                        </div>
                    </div>

                    {/* Buttons */}
                    {isEditing && (
                        <div className="flex gap-4 mt-8 justify-end">
                            <button
                                type="button"
                                onClick={handleCancel}
                                className="px-8 py-3 border-2 border-[#F5F5F5] rounded-2xl text-[#757575] hover:bg-[#F5F5F5] transition-all duration-300 flex items-center gap-2 font-semibold"
                            >
                                <X size={20} />
                                Hủy
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="px-8 py-3 bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white rounded-2xl hover:shadow-[0_8px_20px_rgba(144,202,249,0.4)] disabled:opacity-50 transition-all duration-300 flex items-center gap-2 font-semibold hover:-translate-y-0.5"
                            >
                                <Save size={20} />
                                {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
                            </button>
                        </div>
                    )}
                </form>

                {/* Nút đổi mật khẩu - luôn hiển thị */}
                <div className="px-8 pb-8">
                    <div className="pt-8 border-t-2 border-[#F5F5F5]">
                        <button
                            type="button"
                            onClick={() => setShowPasswordModal(true)}
                            className="px-8 py-3 bg-gradient-to-r from-[#CE93D8] to-[#BA68C8] text-white rounded-2xl hover:shadow-[0_8px_20px_rgba(206,147,216,0.4)] transition-all duration-300 flex items-center gap-2 font-semibold hover:-translate-y-0.5"
                        >
                            <Lock size={20} />
                            Đổi mật khẩu
                        </button>
                    </div>
                </div>
            </div>

            {/* Thông tin bổ sung */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg shadow p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <Calendar className="text-blue-600" size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Ngày tham gia</p>
                            <p className="font-semibold text-gray-800">
                                {user?.ngay_tao ? new Date(user.ngay_tao).toLocaleDateString('vi-VN') : 'N/A'}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                            <User className="text-green-600" size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Vai trò</p>
                            <p className="font-semibold text-gray-800">{user?.vai_tro || 'Bệnh nhân'}</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-4">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                            <Droplet className="text-purple-600" size={24} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Nhóm máu</p>
                            <p className="font-semibold text-gray-800">{formData.nhom_mau || 'Chưa cập nhật'}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal đổi mật khẩu */}
            {showPasswordModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.2)] max-w-md w-full overflow-hidden">
                        {/* Header */}
                        <div className="bg-gradient-to-br from-[#CE93D8] to-[#BA68C8] px-8 py-6 text-white">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold flex items-center gap-3">
                                    <Lock size={28} />
                                    Đổi mật khẩu
                                </h2>
                                <button
                                    onClick={() => {
                                        setShowPasswordModal(false);
                                        setPasswordData({
                                            mat_khau_cu: '',
                                            mat_khau_moi: '',
                                            xac_nhan_mat_khau: ''
                                        });
                                        setShowPasswords({ old: false, new: false, confirm: false });
                                    }}
                                    className="hover:bg-white hover:bg-opacity-20 rounded-xl p-2 transition-all duration-300"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                        </div>

                        {/* Form */}
                        <form onSubmit={handlePasswordChange} className="p-8 space-y-6">
                            {/* Mật khẩu cũ */}
                            <div>
                                <label className="block text-sm font-bold text-[#424242] mb-3">
                                    Mật khẩu hiện tại
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPasswords.old ? "text" : "password"}
                                        value={passwordData.mat_khau_cu}
                                        onChange={(e) => setPasswordData({ ...passwordData, mat_khau_cu: e.target.value })}
                                        className="w-full px-5 py-3 pr-12 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#CE93D8] focus:border-transparent transition-all duration-300"
                                        placeholder="Nhập mật khẩu hiện tại"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPasswords({ ...showPasswords, old: !showPasswords.old })}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#757575] hover:text-[#CE93D8] transition-colors"
                                    >
                                        {showPasswords.old ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* Mật khẩu mới */}
                            <div>
                                <label className="block text-sm font-bold text-[#424242] mb-3">
                                    Mật khẩu mới
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPasswords.new ? "text" : "password"}
                                        value={passwordData.mat_khau_moi}
                                        onChange={(e) => setPasswordData({ ...passwordData, mat_khau_moi: e.target.value })}
                                        className="w-full px-5 py-3 pr-12 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#CE93D8] focus:border-transparent transition-all duration-300"
                                        placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
                                        required
                                        minLength={6}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#757575] hover:text-[#CE93D8] transition-colors"
                                    >
                                        {showPasswords.new ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* Xác nhận mật khẩu */}
                            <div>
                                <label className="block text-sm font-bold text-[#424242] mb-3">
                                    Xác nhận mật khẩu mới
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPasswords.confirm ? "text" : "password"}
                                        value={passwordData.xac_nhan_mat_khau}
                                        onChange={(e) => setPasswordData({ ...passwordData, xac_nhan_mat_khau: e.target.value })}
                                        className="w-full px-5 py-3 pr-12 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#CE93D8] focus:border-transparent transition-all duration-300"
                                        placeholder="Nhập lại mật khẩu mới"
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#757575] hover:text-[#CE93D8] transition-colors"
                                    >
                                        {showPasswords.confirm ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* Thông báo lỗi nếu mật khẩu không khớp */}
                            {passwordData.mat_khau_moi && passwordData.xac_nhan_mat_khau &&
                                passwordData.mat_khau_moi !== passwordData.xac_nhan_mat_khau && (
                                    <div className="flex items-center gap-2 text-[#EF9A9A] bg-red-50 px-4 py-3 rounded-2xl">
                                        <AlertCircle size={18} />
                                        <span className="text-sm font-medium">Mật khẩu xác nhận không khớp</span>
                                    </div>
                                )}

                            {/* Buttons */}
                            <div className="flex gap-4 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowPasswordModal(false);
                                        setPasswordData({
                                            mat_khau_cu: '',
                                            mat_khau_moi: '',
                                            xac_nhan_mat_khau: ''
                                        });
                                        setShowPasswords({ old: false, new: false, confirm: false });
                                    }}
                                    className="flex-1 px-6 py-3 border-2 border-[#F5F5F5] rounded-2xl text-[#757575] hover:bg-[#F5F5F5] transition-all duration-300 font-semibold"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading || passwordData.mat_khau_moi !== passwordData.xac_nhan_mat_khau}
                                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#CE93D8] to-[#BA68C8] text-white rounded-2xl hover:shadow-[0_8px_20px_rgba(206,147,216,0.4)] disabled:opacity-50 transition-all duration-300 font-semibold hover:-translate-y-0.5"
                                >
                                    {loading ? 'Đang xử lý...' : 'Đổi mật khẩu'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ThongTinCaNhan;
