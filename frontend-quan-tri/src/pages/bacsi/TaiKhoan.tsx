import { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Lock, Edit2, Save, X, Shield, Calendar, Briefcase, Award, UserCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import axiosClient from '@/api/axiosClient';
import { useAuth } from '@/context/AuthContext';

interface ThongTinCaNhan {
    ho_ten: string;
    email: string;
    so_dien_thoai: string;
    dia_chi: string;
    ngay_sinh?: string;
    gioi_tinh?: string;
}

interface DoiMatKhau {
    mat_khau_cu: string;
    mat_khau_moi: string;
    xac_nhan_mat_khau: string;
}

const TaiKhoanBacSi = () => {
    const { user, updateUser } = useAuth();
    const [activeTab, setActiveTab] = useState<'info' | 'password'>('info');
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);

    // State cho thông tin cá nhân
    const [thongTin, setThongTin] = useState<ThongTinCaNhan>({
        ho_ten: '',
        email: '',
        so_dien_thoai: '',
        dia_chi: '',
        ngay_sinh: '',
        gioi_tinh: ''
    });

    // State cho đổi mật khẩu
    const [doiMatKhau, setDoiMatKhau] = useState<DoiMatKhau>({
        mat_khau_cu: '',
        mat_khau_moi: '',
        xac_nhan_mat_khau: ''
    });

    useEffect(() => {
        if (user) {
            setThongTin({
                ho_ten: user.ho_ten || '',
                email: user.email || '',
                so_dien_thoai: user.so_dien_thoai || '',
                dia_chi: user.dia_chi || '',
                ngay_sinh: user.ngay_sinh || '',
                gioi_tinh: user.gioi_tinh || ''
            });
        }
    }, [user]);

    const handleUpdateInfo = async () => {
        if (!thongTin.ho_ten.trim()) {
            toast.error('Vui lòng nhập họ tên');
            return;
        }

        if (!thongTin.email.trim()) {
            toast.error('Vui lòng nhập email');
            return;
        }

        // Prevent double submission
        if (loading) {
            return;
        }

        try {
            setLoading(true);

            // Xóa tất cả toast cũ
            toast.dismiss();

            // Loại bỏ các field undefined/empty để tránh lỗi
            const dataToSend = {
                ho_ten: thongTin.ho_ten,
                so_dien_thoai: thongTin.so_dien_thoai || '',
                dia_chi: thongTin.dia_chi || '',
                ngay_sinh: thongTin.ngay_sinh || null,
                gioi_tinh: thongTin.gioi_tinh || null
            };

            console.log('📤 Dữ liệu gửi lên:', dataToSend);

            const response: any = await axiosClient.put('/nguoi-dung/cap-nhat', dataToSend);

            console.log('📥 Response từ server:', response);
            console.log('📥 Success status:', response?.success);

            if (response && response.success === true) {
                toast.success('Cập nhật thông tin thành công');
                setIsEditing(false);

                // Lấy data từ backend (có đầy đủ thông tin)
                const updatedUserData = response.data;

                console.log('✅ User data nhận được:', updatedUserData);

                // Đảm bảo vai_tro được giữ nguyên từ user hiện tại
                const userToSave = {
                    ...updatedUserData,
                    vai_tro: updatedUserData.vaiTro?.ten_vai_tro || user?.vai_tro || 'Bác sĩ',
                    vai_tro_id: updatedUserData.vai_tro_id || user?.vai_tro_id
                };

                console.log('✅ User data sau khi xử lý:', userToSave);

                // Cập nhật user trong context
                updateUser(userToSave);

                // Cập nhật localStorage để giữ dữ liệu khi refresh
                localStorage.setItem('admin_user', JSON.stringify(userToSave));
                console.log('✅ Đã cập nhật thông tin và lưu vào localStorage:', userToSave);
            } else {
                toast.error(response?.message || 'Cập nhật không thành công');
                console.error('❌ Backend trả về success = false:', response);
            }
        } catch (error: any) {
            console.error('❌ Lỗi khi cập nhật thông tin:', error);
            console.error('❌ Error response:', error.response?.data);
            console.error('❌ Error status:', error.response?.status);
            if (error.response?.status === 401) {
                toast.error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!');
                setTimeout(() => {
                    localStorage.clear();
                    window.location.href = '/auth/login';
                }, 2000);
            } else {
                toast.error(error.response?.data?.message || 'Có lỗi xảy ra khi cập nhật thông tin');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!doiMatKhau.mat_khau_cu.trim()) {
            toast.error('Vui lòng nhập mật khẩu cũ');
            return;
        }

        if (!doiMatKhau.mat_khau_moi.trim()) {
            toast.error('Vui lòng nhập mật khẩu mới');
            return;
        }

        if (doiMatKhau.mat_khau_moi.length < 6) {
            toast.error('Mật khẩu mới phải có ít nhất 6 ký tự');
            return;
        }

        if (doiMatKhau.mat_khau_moi !== doiMatKhau.xac_nhan_mat_khau) {
            toast.error('Xác nhận mật khẩu không khớp');
            return;
        }

        try {
            setLoading(true);

            await axiosClient.post('/auth/doi-mat-khau', {
                mat_khau_cu: doiMatKhau.mat_khau_cu,
                mat_khau_moi: doiMatKhau.mat_khau_moi
            });

            toast.success('Đổi mật khẩu thành công');
            setDoiMatKhau({
                mat_khau_cu: '',
                mat_khau_moi: '',
                xac_nhan_mat_khau: ''
            });
        } catch (error: any) {
            console.error('Lỗi khi đổi mật khẩu:', error);
            if (error.response?.status === 401) {
                toast.error('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại!');
                setTimeout(() => {
                    localStorage.clear();
                    window.location.href = '/auth/login';
                }, 2000);
            } else {
                toast.error(error.response?.data?.message || 'Có lỗi xảy ra khi đổi mật khẩu');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
            <div className="max-w-5xl mx-auto space-y-6">
                {/* Header Card with Avatar */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
                    <div className="flex items-center gap-6">
                        <div className="relative">
                            <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-4 border-white/30">
                                <UserCircle className="w-16 h-16 text-white" />
                            </div>
                            <div className="absolute -bottom-2 -right-2 bg-green-400 rounded-full p-2 border-4 border-white">
                                <Award className="w-4 h-4 text-white" />
                            </div>
                        </div>
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold mb-1">{user?.ho_ten || 'Bác sĩ'}</h1>
                            <p className="text-blue-100 flex items-center gap-2">
                                <Briefcase className="w-4 h-4" />
                                {user?.vai_tro || 'Bác sĩ'} - Bệnh viện Bình Dương
                            </p>
                        </div>
                        <div className="text-right">
                            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 inline-block">
                                <p className="text-xs text-blue-100">Thành viên từ</p>
                                <p className="text-sm font-semibold">Tháng 1, 2024</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs Navigation */}
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="border-b border-gray-200">
                        <div className="flex">
                            <button
                                onClick={() => setActiveTab('info')}
                                className={`flex-1 px-6 py-4 text-sm font-semibold border-b-4 transition-all flex items-center justify-center gap-2 ${activeTab === 'info'
                                    ? 'border-blue-500 text-blue-600 bg-blue-50'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                <User size={18} />
                                Thông tin cá nhân
                            </button>
                            <button
                                onClick={() => setActiveTab('password')}
                                className={`flex-1 px-6 py-4 text-sm font-semibold border-b-4 transition-all flex items-center justify-center gap-2 ${activeTab === 'password'
                                    ? 'border-blue-500 text-blue-600 bg-blue-50'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                                    }`}
                            >
                                <Shield size={18} />
                                Đổi mật khẩu
                            </button>
                        </div>
                    </div>

                    {activeTab === 'info' ? (
                        <>
                            <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-200">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                            <User className="text-blue-600" />
                                            Thông tin cá nhân
                                        </h2>
                                        <p className="text-sm text-gray-600 mt-1">Quản lý thông tin tài khoản của bạn</p>
                                    </div>
                                    {!isEditing ? (
                                        <button
                                            onClick={() => setIsEditing(true)}
                                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
                                        >
                                            <Edit2 size={18} />
                                            Chỉnh sửa
                                        </button>
                                    ) : (
                                        <div className="flex gap-3">
                                            <button
                                                type="button"
                                                onClick={() => setIsEditing(false)}
                                                className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all"
                                            >
                                                <X size={18} />
                                                Hủy
                                            </button>
                                            <button
                                                type="button"
                                                onClick={handleUpdateInfo}
                                                disabled={loading}
                                                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
                                            >
                                                <Save size={18} />
                                                {loading ? 'Đang lưu...' : 'Lưu thay đổi'}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="p-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Họ và tên */}
                                    <div className="group">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                                                <User size={16} className="text-blue-600" />
                                            </div>
                                            Họ và tên
                                        </label>
                                        <input
                                            type="text"
                                            value={thongTin.ho_ten}
                                            onChange={(e) => setThongTin({ ...thongTin, ho_ten: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600 transition-all"
                                            placeholder="Nhập họ và tên"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="group">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                                                <Mail size={16} className="text-purple-600" />
                                            </div>
                                            Email
                                            <span className="ml-auto text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">Không thể thay đổi</span>
                                        </label>
                                        <input
                                            type="email"
                                            value={thongTin.email}
                                            disabled
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
                                        />
                                    </div>

                                    {/* Số điện thoại */}
                                    <div className="group">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                                                <Phone size={16} className="text-green-600" />
                                            </div>
                                            Số điện thoại
                                        </label>
                                        <input
                                            type="tel"
                                            value={thongTin.so_dien_thoai}
                                            onChange={(e) => setThongTin({ ...thongTin, so_dien_thoai: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600 transition-all"
                                            placeholder="Nhập số điện thoại"
                                        />
                                    </div>

                                    {/* Vai trò */}
                                    <div className="group">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                            <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
                                                <Briefcase size={16} className="text-orange-600" />
                                            </div>
                                            Vai trò
                                            <span className="ml-auto text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">Hệ thống</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={user?.vai_tro || 'Bác sĩ'}
                                            disabled
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed font-semibold"
                                        />
                                    </div>

                                    {/* Địa chỉ */}
                                    <div className="md:col-span-2 group">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                            <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                                                <MapPin size={16} className="text-red-600" />
                                            </div>
                                            Địa chỉ
                                        </label>
                                        <input
                                            type="text"
                                            value={thongTin.dia_chi}
                                            onChange={(e) => setThongTin({ ...thongTin, dia_chi: e.target.value })}
                                            disabled={!isEditing}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent disabled:bg-gray-50 disabled:text-gray-600 transition-all"
                                            placeholder="Nhập địa chỉ đầy đủ"
                                        />
                                    </div>
                                </div>

                                {/* Info Box */}
                                <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 border-blue-500 rounded-lg p-4">
                                    <div className="flex items-start gap-3">
                                        <Shield className="text-blue-600 mt-0.5 flex-shrink-0" size={20} />
                                        <div className="text-sm">
                                            <p className="font-semibold text-gray-900 mb-1">Bảo mật thông tin</p>
                                            <p className="text-gray-600">Thông tin cá nhân của bạn được mã hóa và bảo vệ theo tiêu chuẩn an ninh cao nhất.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 border-b border-gray-200">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                        <Shield className="text-blue-600" />
                                        Đổi mật khẩu
                                    </h2>
                                    <p className="text-sm text-gray-600 mt-1">Cập nhật mật khẩu để bảo mật tài khoản</p>
                                </div>
                            </div>

                            <form onSubmit={handleChangePassword} className="p-8">
                                <div className="max-w-2xl mx-auto space-y-6">
                                    {/* Security Alert */}
                                    <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-lg p-4">
                                        <div className="flex items-start gap-3">
                                            <Lock className="text-yellow-600 mt-0.5 flex-shrink-0" size={20} />
                                            <div className="text-sm">
                                                <p className="font-semibold text-gray-900 mb-1">Lưu ý quan trọng</p>
                                                <ul className="text-gray-700 space-y-1 list-disc list-inside">
                                                    <li>Mật khẩu phải có ít nhất 6 ký tự</li>
                                                    <li>Nên kết hợp chữ hoa, chữ thường và số</li>
                                                    <li>Không chia sẻ mật khẩu với người khác</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Mật khẩu hiện tại */}
                                    <div className="group">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                                                <Lock size={16} className="text-blue-600" />
                                            </div>
                                            Mật khẩu hiện tại
                                        </label>
                                        <input
                                            type="password"
                                            value={doiMatKhau.mat_khau_cu}
                                            onChange={(e) => setDoiMatKhau({ ...doiMatKhau, mat_khau_cu: e.target.value })}
                                            required
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                            placeholder="Nhập mật khẩu hiện tại"
                                        />
                                    </div>

                                    {/* Mật khẩu mới */}
                                    <div className="group">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                                                <Lock size={16} className="text-green-600" />
                                            </div>
                                            Mật khẩu mới
                                        </label>
                                        <input
                                            type="password"
                                            value={doiMatKhau.mat_khau_moi}
                                            onChange={(e) => setDoiMatKhau({ ...doiMatKhau, mat_khau_moi: e.target.value })}
                                            required
                                            minLength={6}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                                            placeholder="Nhập mật khẩu mới (tối thiểu 6 ký tự)"
                                        />
                                        <div className="mt-2 flex items-center gap-2">
                                            <div className={`h-1 flex-1 rounded-full transition-all ${doiMatKhau.mat_khau_moi.length === 0 ? 'bg-gray-200' :
                                                doiMatKhau.mat_khau_moi.length < 6 ? 'bg-red-400' :
                                                    doiMatKhau.mat_khau_moi.length < 8 ? 'bg-yellow-400' :
                                                        'bg-green-400'
                                                }`}></div>
                                            <span className={`text-xs font-medium ${doiMatKhau.mat_khau_moi.length === 0 ? 'text-gray-500' :
                                                doiMatKhau.mat_khau_moi.length < 6 ? 'text-red-500' :
                                                    doiMatKhau.mat_khau_moi.length < 8 ? 'text-yellow-600' :
                                                        'text-green-600'
                                                }`}>
                                                {doiMatKhau.mat_khau_moi.length === 0 ? 'Chưa nhập' :
                                                    doiMatKhau.mat_khau_moi.length < 6 ? 'Yếu' :
                                                        doiMatKhau.mat_khau_moi.length < 8 ? 'Trung bình' :
                                                            'Mạnh'}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Xác nhận mật khẩu */}
                                    <div className="group">
                                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                                            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                                                <Lock size={16} className="text-purple-600" />
                                            </div>
                                            Xác nhận mật khẩu mới
                                        </label>
                                        <input
                                            type="password"
                                            value={doiMatKhau.xac_nhan_mat_khau}
                                            onChange={(e) => setDoiMatKhau({ ...doiMatKhau, xac_nhan_mat_khau: e.target.value })}
                                            required
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                            placeholder="Nhập lại mật khẩu mới"
                                        />
                                        {doiMatKhau.xac_nhan_mat_khau && (
                                            <p className={`mt-2 text-sm font-medium ${doiMatKhau.mat_khau_moi === doiMatKhau.xac_nhan_mat_khau
                                                ? 'text-green-600 flex items-center gap-1'
                                                : 'text-red-600 flex items-center gap-1'
                                                }`}>
                                                {doiMatKhau.mat_khau_moi === doiMatKhau.xac_nhan_mat_khau ? (
                                                    <>✓ Mật khẩu khớp</>
                                                ) : (
                                                    <>✗ Mật khẩu không khớp</>
                                                )}
                                            </p>
                                        )}
                                    </div>

                                    {/* Submit Button */}
                                    <div className="pt-4">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl font-semibold"
                                        >
                                            <Shield size={20} />
                                            {loading ? 'Đang xử lý...' : 'Cập nhật mật khẩu'}
                                        </button>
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

export default TaiKhoanBacSi;
