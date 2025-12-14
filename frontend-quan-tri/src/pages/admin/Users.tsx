import { useState, useEffect } from 'react';
import nguoiDungApi, { NguoiDung, TaoNguoiDungData, CapNhatNguoiDungData } from '@/api/nguoiDungApi';
import vaiTroApi, { VaiTro } from '@/api/vaiTroApi';
import { toast } from 'react-toastify';
import {
    Users, Search, Plus, Edit2, Trash2, X, Lock, UserCheck, UserX, Eye, Mail, Phone,
    Calendar, MapPin, Shield, Filter, RefreshCw
} from 'lucide-react';

const AdminUsers = () => {
    const [users, setUsers] = useState<NguoiDung[]>([]);
    const [vaiTros, setVaiTros] = useState<VaiTro[]>([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [editingUser, setEditingUser] = useState<NguoiDung | null>(null);
    const [selectedUser, setSelectedUser] = useState<NguoiDung | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [userToDelete, setUserToDelete] = useState<NguoiDung | null>(null);

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 12,
        total: 0,
        totalPages: 0
    });

    // Filters
    const [filters, setFilters] = useState({
        keyword: '',
        vai_tro_id: '',
        trang_thai: ''
    });

    // Form data
    const [formData, setFormData] = useState<TaoNguoiDungData>({
        ho_ten: '',
        email: '',
        mat_khau: '',
        so_dien_thoai: '',
        ngay_sinh: '',
        gioi_tinh: 'Khác',
        dia_chi: '',
        vai_tro_id: 1
    });

    // Vai trò options
    const vaiTroOptions = [
        { id: 1, ten: 'Bệnh nhân' },
        { id: 2, ten: 'Bác sĩ' },
        { id: 3, ten: 'Lễ tân' },
        { id: 4, ten: 'Quản trị viên (Admin)' },
        { id: 5, ten: 'Trưởng khoa' },
        { id: 6, ten: 'Phòng nhân sự' },
        { id: 8, ten: 'Ban giám đốc' }
    ];

    // Load users
    const loadUsers = async () => {
        try {
            setLoading(true);
            const response: any = await nguoiDungApi.layDanhSach({
                ...filters,
                vai_tro_id: filters.vai_tro_id ? Number(filters.vai_tro_id) : undefined,
                page: pagination.page,
                limit: pagination.limit
            });

            if (response.success) {
                setUsers(response.data.nguoiDungs || response.data.nguoi_dung || []);
                setPagination(prev => ({
                    ...prev,
                    total: response.data.pagination.total,
                    totalPages: response.data.pagination.totalPages
                }));
            }
        } catch (error: any) {
            toast.error(error.message || 'Lỗi khi tải danh sách người dùng');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
        loadVaiTros();
    }, [pagination.page]);

    useEffect(() => {
        if (pagination.page === 1) {
            loadUsers();
        } else {
            setPagination(prev => ({ ...prev, page: 1 }));
        }
    }, [filters]);

    // Load vai trò
    const loadVaiTros = async () => {
        try {
            const response: any = await vaiTroApi.layDanhSach();
            if (response.success) {
                setVaiTros(response.data.vaitros || response.data.vai_tro || []);
            }
        } catch (error: any) {
            console.error('Lỗi khi tải vai trò:', error);
        }
    };

    // Handle modal
    const handleOpenModal = (user?: NguoiDung) => {
        if (user) {
            setEditingUser(user);
            setFormData({
                ho_ten: user.ho_ten,
                email: user.email,
                mat_khau: '',
                so_dien_thoai: user.so_dien_thoai || '',
                ngay_sinh: user.ngay_sinh || '',
                gioi_tinh: user.gioi_tinh || 'Khác',
                dia_chi: user.dia_chi || '',
                vai_tro_id: user.vai_tro_id
            });
        } else {
            setEditingUser(null);
            setFormData({
                ho_ten: '',
                email: '',
                mat_khau: '',
                so_dien_thoai: '',
                ngay_sinh: '',
                gioi_tinh: 'Khác',
                dia_chi: '',
                vai_tro_id: 1
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingUser(null);
    };

    // Handle submit
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            if (editingUser) {
                // Update
                const updateData: CapNhatNguoiDungData = {
                    ho_ten: formData.ho_ten,
                    so_dien_thoai: formData.so_dien_thoai,
                    ngay_sinh: formData.ngay_sinh,
                    gioi_tinh: formData.gioi_tinh,
                    dia_chi: formData.dia_chi,
                    vai_tro_id: formData.vai_tro_id
                };

                const response: any = await nguoiDungApi.capNhat(editingUser.id, updateData);

                if (response.success) {
                    toast.success('Cập nhật người dùng thành công');
                    handleCloseModal();
                    loadUsers();
                }
            } else {
                // Create
                if (!formData.mat_khau) {
                    toast.error('Vui lòng nhập mật khẩu');
                    return;
                }

                const response: any = await nguoiDungApi.taoMoi(formData);

                if (response.success) {
                    toast.success('Thêm người dùng thành công');
                    handleCloseModal();
                    loadUsers();
                }
            }
        } catch (error: any) {
            toast.error(error.message || 'Có lỗi xảy ra');
        } finally {
            setLoading(false);
        }
    };

    // Handle delete
    const handleDeleteClick = (user: NguoiDung) => {
        setUserToDelete(user);
        setShowDeleteConfirm(true);
    };

    const handleDeleteConfirm = async () => {
        if (!userToDelete) return;

        try {
            setLoading(true);
            const response: any = await nguoiDungApi.xoa(userToDelete.id);

            if (response.success) {
                toast.success('Xóa người dùng thành công');
                setShowDeleteConfirm(false);
                setUserToDelete(null);
                loadUsers();
            }
        } catch (error: any) {
            toast.error(error.message || 'Không thể xóa người dùng');
        } finally {
            setLoading(false);
        }
    };

    // Handle status change
    const handleChangeStatus = async (userId: number, newStatus: string) => {
        try {
            const response: any = await nguoiDungApi.thayDoiTrangThai(userId, newStatus);

            if (response.success) {
                toast.success('Thay đổi trạng thái thành công');
                loadUsers();
            }
        } catch (error: any) {
            toast.error(error.message || 'Không thể thay đổi trạng thái');
        }
    };

    // Handle reset password
    const handleResetPassword = async (userId: number) => {
        if (!window.confirm('Bạn có chắc muốn reset mật khẩu cho người dùng này?')) {
            return;
        }

        try {
            const response: any = await nguoiDungApi.resetMatKhau(userId);

            if (response.success) {
                toast.success('Reset mật khẩu thành công. Mật khẩu mới đã được gửi qua email.');
            }
        } catch (error: any) {
            toast.error(error.message || 'Không thể reset mật khẩu');
        }
    };

    // Handle view detail
    const handleViewDetail = (user: NguoiDung) => {
        setSelectedUser(user);
        setShowDetailModal(true);
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <Users className="w-7 h-7" />
                        Quản lý Người dùng
                    </h1>
                    <p className="text-gray-600 mt-1">Quản lý tất cả người dùng trong hệ thống</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
                >
                    <Plus className="w-5 h-5" />
                    Thêm người dùng
                </button>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Search className="w-4 h-4 inline mr-1" />
                            Tìm kiếm
                        </label>
                        <input
                            type="text"
                            placeholder="Tên, email, số điện thoại..."
                            value={filters.keyword}
                            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Shield className="w-4 h-4 inline mr-1" />
                            Vai trò
                        </label>
                        <select
                            value={filters.vai_tro_id}
                            onChange={(e) => setFilters({ ...filters, vai_tro_id: e.target.value })}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Tất cả vai trò</option>
                            {vaiTroOptions.map(vt => (
                                <option key={vt.id} value={vt.id}>{vt.ten}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Filter className="w-4 h-4 inline mr-1" />
                            Trạng thái
                        </label>
                        <select
                            value={filters.trang_thai}
                            onChange={(e) => setFilters({ ...filters, trang_thai: e.target.value })}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Tất cả</option>
                            <option value="Hoạt động">Hoạt động</option>
                            <option value="Tạm khóa">Tạm khóa</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">&nbsp;</label>
                        <button
                            onClick={() => setFilters({ keyword: '', vai_tro_id: '', trang_thai: '' })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2"
                        >
                            <RefreshCw className="w-4 h-4" />
                            Đặt lại
                        </button>
                    </div>
                </div>
            </div>

            {/* User List */}
            <div className="bg-white rounded-lg shadow p-6">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Đang tải dữ liệu...</p>
                    </div>
                ) : users.length === 0 ? (
                    <div className="text-center py-12">
                        <Users className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-500">Chưa có người dùng nào</p>
                    </div>
                ) : (
                    <>
                        <div className="mb-4 text-gray-600">
                            Tìm thấy <span className="font-semibold text-gray-800">{pagination.total}</span> người dùng
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {users.map((user) => (
                                <div key={user.id} className="border rounded-lg p-4 hover:shadow-lg transition">
                                    {/* Avatar & Name */}
                                    <div className="flex items-start gap-3 mb-3">
                                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                                            <span className="text-white font-bold text-xl">
                                                {user.ho_ten.charAt(0).toUpperCase()}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-semibold text-gray-800 truncate">
                                                {user.bacSi?.hoc_vi && <span className="mr-1">{user.bacSi.hoc_vi}</span>}
                                                {user.ho_ten}
                                            </h3>
                                            <p className="text-sm text-gray-500 truncate">{user.email}</p>
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="space-y-2 mb-3">
                                        {user.so_dien_thoai && (
                                            <div className="flex items-center gap-2 text-sm text-gray-600">
                                                <Phone className="w-4 h-4" />
                                                <span>{user.so_dien_thoai}</span>
                                            </div>
                                        )}
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs px-2 py-1 bg-purple-100 text-purple-800 rounded-full">
                                                {vaiTroOptions.find(vt => vt.id === user.vai_tro_id)?.ten || 'N/A'}
                                            </span>
                                            <span className={`text-xs px-2 py-1 rounded-full ${user.trang_thai === 'Hoạt động'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-red-100 text-red-800'
                                                }`}>
                                                {user.trang_thai}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-2 pt-3 border-t">
                                        <button
                                            onClick={() => handleViewDetail(user)}
                                            className="flex-1 px-2 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded transition flex items-center justify-center gap-1"
                                            title="Xem chi tiết"
                                        >
                                            <Eye className="w-3 h-3" />
                                            Chi tiết
                                        </button>
                                        <button
                                            onClick={() => handleOpenModal(user)}
                                            className="flex-1 px-2 py-1 text-xs text-green-600 hover:bg-green-50 rounded transition flex items-center justify-center gap-1"
                                            title="Chỉnh sửa"
                                        >
                                            <Edit2 className="w-3 h-3" />
                                            Sửa
                                        </button>
                                        <button
                                            onClick={() => handleChangeStatus(user.id, user.trang_thai === 'Hoạt động' ? 'Tạm khóa' : 'Hoạt động')}
                                            className={`flex-1 px-2 py-1 text-xs rounded transition flex items-center justify-center gap-1 ${user.trang_thai === 'Hoạt động'
                                                ? 'text-orange-600 hover:bg-orange-50'
                                                : 'text-green-600 hover:bg-green-50'
                                                }`}
                                            title={user.trang_thai === 'Hoạt động' ? 'Khóa' : 'Mở khóa'}
                                        >
                                            {user.trang_thai === 'Hoạt động' ? <UserX className="w-3 h-3" /> : <UserCheck className="w-3 h-3" />}
                                            {user.trang_thai === 'Hoạt động' ? 'Khóa' : 'Mở'}
                                        </button>
                                        <button
                                            onClick={() => handleDeleteClick(user)}
                                            className="px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded transition"
                                            title="Xóa"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        {pagination.totalPages > 1 && (
                            <div className="mt-6 flex justify-center gap-2">
                                <button
                                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                                    disabled={pagination.page === 1}
                                    className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                                >
                                    Trước
                                </button>
                                <span className="px-4 py-2">
                                    Trang {pagination.page} / {pagination.totalPages}
                                </span>
                                <button
                                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                                    disabled={pagination.page === pagination.totalPages}
                                    className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                                >
                                    Sau
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
                            <h2 className="text-xl font-bold">
                                {editingUser ? 'Chỉnh sửa người dùng' : 'Thêm người dùng mới'}
                            </h2>
                            <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-700">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Họ và tên <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.ho_ten}
                                        onChange={(e) => setFormData({ ...formData, ho_ten: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        disabled={!!editingUser}
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                                    />
                                </div>

                                {!editingUser && (
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Mật khẩu <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="password"
                                            required={!editingUser}
                                            value={formData.mat_khau}
                                            onChange={(e) => setFormData({ ...formData, mat_khau: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                    </div>
                                )}

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Số điện thoại
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.so_dien_thoai}
                                        onChange={(e) => setFormData({ ...formData, so_dien_thoai: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Ngày sinh
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.ngay_sinh}
                                        onChange={(e) => setFormData({ ...formData, ngay_sinh: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Giới tính
                                    </label>
                                    <select
                                        value={formData.gioi_tinh}
                                        onChange={(e) => setFormData({ ...formData, gioi_tinh: e.target.value as 'Nam' | 'Nữ' | 'Khác' })}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="Nam">Nam</option>
                                        <option value="Nữ">Nữ</option>
                                        <option value="Khác">Khác</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Vai trò <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        required
                                        value={formData.vai_tro_id}
                                        onChange={(e) => setFormData({ ...formData, vai_tro_id: Number(e.target.value) })}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        {vaiTroOptions.map(vt => (
                                            <option key={vt.id} value={vt.id}>{vt.ten}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Địa chỉ
                                    </label>
                                    <textarea
                                        value={formData.dia_chi}
                                        onChange={(e) => setFormData({ ...formData, dia_chi: e.target.value })}
                                        rows={3}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div className="mt-6 flex gap-3 justify-end">
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="px-4 py-2 border rounded-lg hover:bg-gray-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {loading ? 'Đang xử lý...' : (editingUser ? 'Cập nhật' : 'Thêm mới')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Detail Modal */}
            {showDetailModal && selectedUser && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
                            <h2 className="text-xl font-bold">Chi tiết người dùng</h2>
                            <button onClick={() => setShowDetailModal(false)} className="text-gray-500 hover:text-gray-700">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="p-6">
                            <div className="flex items-center gap-4 mb-6 pb-6 border-b">
                                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                                    <span className="text-white font-bold text-3xl">
                                        {selectedUser.ho_ten.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-800">
                                        {selectedUser.bacSi?.hoc_vi && <span className="mr-1">{selectedUser.bacSi.hoc_vi}</span>}
                                        {selectedUser.ho_ten}
                                    </h3>
                                    <p className="text-gray-600">{selectedUser.email}</p>
                                    <div className="flex gap-2 mt-2">
                                        <span className="text-xs px-2 py-1 bg-purple-100 text-purple-800 rounded-full">
                                            {vaiTroOptions.find(vt => vt.id === selectedUser.vai_tro_id)?.ten}
                                        </span>
                                        <span className={`text-xs px-2 py-1 rounded-full ${selectedUser.trang_thai === 'Hoạt động'
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-red-100 text-red-800'
                                            }`}>
                                            {selectedUser.trang_thai}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                {selectedUser.so_dien_thoai && (
                                    <div>
                                        <label className="text-sm text-gray-500 flex items-center gap-1">
                                            <Phone className="w-4 h-4" />
                                            Số điện thoại
                                        </label>
                                        <p className="font-medium">{selectedUser.so_dien_thoai}</p>
                                    </div>
                                )}
                                {selectedUser.ngay_sinh && (
                                    <div>
                                        <label className="text-sm text-gray-500 flex items-center gap-1">
                                            <Calendar className="w-4 h-4" />
                                            Ngày sinh
                                        </label>
                                        <p className="font-medium">{new Date(selectedUser.ngay_sinh).toLocaleDateString('vi-VN')}</p>
                                    </div>
                                )}
                                <div>
                                    <label className="text-sm text-gray-500">Giới tính</label>
                                    <p className="font-medium">{selectedUser.gioi_tinh || 'Chưa cập nhật'}</p>
                                </div>
                                {selectedUser.bacSi?.hoc_vi && (
                                    <div>
                                        <label className="text-sm text-gray-500">Học vị</label>
                                        <p className="font-medium">{selectedUser.bacSi.hoc_vi}</p>
                                    </div>
                                )}
                                {selectedUser.bacSi?.chuyenKhoa?.ten_chuyen_khoa && (
                                    <div>
                                        <label className="text-sm text-gray-500">Chuyên khoa</label>
                                        <p className="font-medium">{selectedUser.bacSi.chuyenKhoa.ten_chuyen_khoa}</p>
                                    </div>
                                )}
                                {selectedUser.bacSi?.ma_bac_si && (
                                    <div>
                                        <label className="text-sm text-gray-500">Mã bác sĩ</label>
                                        <p className="font-medium">{selectedUser.bacSi.ma_bac_si}</p>
                                    </div>
                                )}
                                {selectedUser.dia_chi && (
                                    <div className="col-span-2">
                                        <label className="text-sm text-gray-500 flex items-center gap-1">
                                            <MapPin className="w-4 h-4" />
                                            Địa chỉ
                                        </label>
                                        <p className="font-medium">{selectedUser.dia_chi}</p>
                                    </div>
                                )}
                            </div>

                            <div className="mt-6 pt-6 border-t flex gap-3">
                                <button
                                    onClick={() => {
                                        setShowDetailModal(false);
                                        handleOpenModal(selectedUser);
                                    }}
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
                                >
                                    <Edit2 className="w-4 h-4" />
                                    Chỉnh sửa
                                </button>
                                <button
                                    onClick={() => handleResetPassword(selectedUser.id)}
                                    className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center justify-center gap-2"
                                >
                                    <Lock className="w-4 h-4" />
                                    Reset mật khẩu
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirm Modal */}
            {showDeleteConfirm && userToDelete && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-md">
                        <div className="p-6">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center">
                                    <Trash2 className="w-6 h-6 text-red-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">Xác nhận xóa</h3>
                                    <p className="text-sm text-gray-600">Hành động này không thể hoàn tác</p>
                                </div>
                            </div>

                            <p className="text-gray-700 mb-6">
                                Bạn có chắc chắn muốn xóa người dùng <strong>{userToDelete.ho_ten}</strong>?
                            </p>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => {
                                        setShowDeleteConfirm(false);
                                        setUserToDelete(null);
                                    }}
                                    className="flex-1 px-4 py-2 border rounded-lg hover:bg-gray-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    onClick={handleDeleteConfirm}
                                    disabled={loading}
                                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                                >
                                    {loading ? 'Đang xóa...' : 'Xóa'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminUsers;
