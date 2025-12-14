import { useState, useEffect } from 'react';
import {
    UsersIcon,
    MagnifyingGlassIcon,
    PlusIcon,
    PencilIcon,
    TrashIcon,
    FunnelIcon,
    XMarkIcon,
    EyeIcon,
    LockClosedIcon,
    LockOpenIcon,
    ArrowPathIcon
} from '@heroicons/react/24/outline';
import nguoiDungApi, { NguoiDung } from '../../api/nguoiDungApi';
import vaiTroApi from '../../api/vaiTroApi';
import { toast } from 'react-toastify';

const HREmployees = () => {
    const [employees, setEmployees] = useState<NguoiDung[]>([]);
    const [roles, setRoles] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedRole, setSelectedRole] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    // Modals
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState<NguoiDung | null>(null);

    // Form data
    const [formData, setFormData] = useState({
        ho_ten: '',
        email: '',
        mat_khau: '',
        so_dien_thoai: '',
        ngay_sinh: '',
        gioi_tinh: 'Nam' as 'Nam' | 'Nữ' | 'Khác',
        dia_chi: '',
        vai_tro_id: 0
    });

    useEffect(() => {
        fetchEmployees();
        fetchRoles();
    }, [currentPage, searchTerm, selectedRole, selectedStatus]);

    const fetchEmployees = async () => {
        try {
            setLoading(true);

            // Build filter: lọc vai trò ở backend
            const filterVaiTro = selectedRole
                ? parseInt(selectedRole)
                : undefined; // Nếu có chọn vai trò cụ thể thì dùng nó

            const response = await nguoiDungApi.layDanhSach({
                page: currentPage,
                limit: 10,
                keyword: searchTerm,
                vai_tro_id: filterVaiTro,
                trang_thai: selectedStatus,
                exclude_benh_nhan: 'true' // Luôn loại bỏ bệnh nhân
            });

            console.log('📊 Response nhân viên full:', response);
            console.log('📊 Response.data:', response?.data);

            // ⚠️ axiosClient interceptor đã return response.data
            // Backend: { success: true, data: { nguoiDungs: [...], pagination: {...} } }
            // Sau interceptor: response = { success: true, data: { nguoiDungs: [...], pagination: {...} } }
            const allUsers = response?.data?.nguoiDungs || [];
            const paginationData = response?.data?.pagination;

            console.log('📊 All users:', allUsers);
            console.log('📊 Pagination:', paginationData);

            // Backend đã lọc bỏ bệnh nhân rồi, không cần lọc lại ở frontend
            setEmployees(allUsers);
            setTotalPages(paginationData?.totalPages || 1);
        } catch (error: any) {
            console.error('❌ Lỗi tải danh sách nhân viên:', error);
            console.error('❌ Error response:', error.response?.data);

            const errorMessage = error.response?.data?.message || error.message || 'Không thể tải danh sách nhân viên';
            toast.error(`Lỗi: ${errorMessage}`);

            // Reset về empty array để tránh crash
            setEmployees([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchRoles = async () => {
        try {
            const response = await vaiTroApi.layTatCa();

            console.log('📊 Response vai trò full:', response);
            console.log('📊 Response.data:', response?.data);

            // ⚠️ Sau interceptor: response = { success: true, data: { vaitros: [...] } }
            const allRoles = response?.data?.vaitros || [];

            console.log('📊 All roles:', allRoles);

            // Lọc bỏ vai trò "Bệnh nhân" (id = 1)
            const rolesList = Array.isArray(allRoles)
                ? allRoles.filter((r: any) => r.id !== 1)
                : [];

            console.log('📊 Roles sau lọc:', rolesList);

            setRoles(rolesList);
        } catch (error: any) {
            console.error('❌ Lỗi tải vai trò:', error);
            console.error('❌ Error response:', error.response?.data);

            // Set empty array để tránh crash
            setRoles([]);
            toast.error('Không thể tải danh sách vai trò');
        }
    };

    const handleAdd = async () => {
        try {
            if (!formData.ho_ten || !formData.email || !formData.mat_khau || !formData.vai_tro_id) {
                toast.error('Vui lòng điền đầy đủ thông tin bắt buộc');
                return;
            }

            await nguoiDungApi.taoMoi(formData);
            toast.success('Thêm nhân viên thành công');
            setShowAddModal(false);
            resetForm();
            fetchEmployees();
        } catch (error: any) {
            console.error('Lỗi thêm nhân viên:', error);
            toast.error(error.response?.data?.message || 'Không thể thêm nhân viên');
        }
    };

    const handleEdit = async () => {
        try {
            if (!selectedEmployee) return;

            const updateData: any = {
                ho_ten: formData.ho_ten,
                so_dien_thoai: formData.so_dien_thoai,
                ngay_sinh: formData.ngay_sinh,
                gioi_tinh: formData.gioi_tinh,
                dia_chi: formData.dia_chi,
                vai_tro_id: formData.vai_tro_id
            };

            await nguoiDungApi.capNhat(selectedEmployee.id, updateData);
            toast.success('Cập nhật nhân viên thành công');
            setShowEditModal(false);
            resetForm();
            fetchEmployees();
        } catch (error: any) {
            console.error('Lỗi cập nhật:', error);
            toast.error(error.response?.data?.message || 'Không thể cập nhật nhân viên');
        }
    };

    const handleDelete = async () => {
        try {
            if (!selectedEmployee) return;

            await nguoiDungApi.xoa(selectedEmployee.id);
            toast.success('Xóa nhân viên thành công');
            setShowDeleteModal(false);
            setSelectedEmployee(null);
            fetchEmployees();
        } catch (error: any) {
            console.error('Lỗi xóa:', error);
            toast.error(error.response?.data?.message || 'Không thể xóa nhân viên');
        }
    };

    const handleToggleStatus = async (employee: NguoiDung) => {
        try {
            const newStatus = employee.trang_thai === 'Hoạt động' ? 'Tạm khóa' : 'Hoạt động';
            await nguoiDungApi.thayDoiTrangThai(employee.id, newStatus);
            toast.success(`${newStatus === 'Hoạt động' ? 'Mở khóa' : 'Khóa'} tài khoản thành công`);
            fetchEmployees();
        } catch (error: any) {
            console.error('Lỗi thay đổi trạng thái:', error);
            toast.error('Không thể thay đổi trạng thái');
        }
    };

    const handleResetPassword = async (employee: NguoiDung) => {
        if (!window.confirm(`Bạn có chắc muốn reset mật khẩu cho ${employee.ho_ten}?`)) return;

        try {
            await nguoiDungApi.resetMatKhau(employee.id);
            toast.success('Reset mật khẩu thành công. Mật khẩu mới đã được gửi qua email.');
        } catch (error: any) {
            console.error('Lỗi reset mật khẩu:', error);
            toast.error('Không thể reset mật khẩu');
        }
    };

    const openEditModal = (employee: NguoiDung) => {
        setSelectedEmployee(employee);
        setFormData({
            ho_ten: employee.ho_ten,
            email: employee.email,
            mat_khau: '',
            so_dien_thoai: employee.so_dien_thoai || '',
            ngay_sinh: employee.ngay_sinh || '',
            gioi_tinh: employee.gioi_tinh || 'Nam',
            dia_chi: employee.dia_chi || '',
            vai_tro_id: employee.vai_tro_id
        });
        setShowEditModal(true);
    };

    const openDetailModal = (employee: NguoiDung) => {
        setSelectedEmployee(employee);
        setShowDetailModal(true);
    };

    const openDeleteModal = (employee: NguoiDung) => {
        setSelectedEmployee(employee);
        setShowDeleteModal(true);
    };

    const resetForm = () => {
        setFormData({
            ho_ten: '',
            email: '',
            mat_khau: '',
            so_dien_thoai: '',
            ngay_sinh: '',
            gioi_tinh: 'Nam',
            dia_chi: '',
            vai_tro_id: 0
        });
        setSelectedEmployee(null);
    };

    const resetFilters = () => {
        setSearchTerm('');
        setSelectedRole('');
        setSelectedStatus('');
        setCurrentPage(1);
    };

    const getRoleName = (employee: NguoiDung) => {
        console.log('🔍 Get role name for:', employee.ho_ten, {
            vai_tro_id: employee.vai_tro_id,
            vai_tro: employee.vai_tro,
            vaiTro: (employee as any).vaiTro
        });

        // Ưu tiên 1: Lấy từ relationship vai_tro
        if (employee.vai_tro?.ten_vai_tro) {
            return employee.vai_tro.ten_vai_tro;
        }

        // Ưu tiên 2: Lấy từ vaiTro (lowercase alias)
        if ((employee as any).vaiTro?.ten_vai_tro) {
            return (employee as any).vaiTro.ten_vai_tro;
        }

        // Fallback: tìm trong danh sách roles
        if (employee.vai_tro_id && roles.length > 0) {
            const role = roles.find(r => r.id === employee.vai_tro_id);
            if (role?.ten_vai_tro) {
                return role.ten_vai_tro;
            }
        }

        // Nếu vai_tro_id là null hoặc undefined
        if (!employee.vai_tro_id) {
            return 'Chưa có vai trò';
        }

        // Hiển thị ID nếu không tìm thấy tên
        return `Vai trò #${employee.vai_tro_id}`;
    };

    const getRoleBadgeColor = (roleId: number) => {
        const colors: any = {
            2: 'bg-green-100 text-green-800',      // Bác sĩ
            3: 'bg-orange-100 text-orange-800',    // Lễ tân
            4: 'bg-blue-100 text-blue-800',        // Admin
            5: 'bg-purple-100 text-purple-800',    // Trưởng khoa
            6: 'bg-pink-100 text-pink-800',        // Nhân sự
            8: 'bg-red-100 text-red-800'           // Giám đốc
        };
        return colors[roleId] || 'bg-gray-100 text-gray-800';
    };

    const getStatusBadgeColor = (status: string) => {
        return status === 'Hoạt động'
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800';
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Quản lý Nhân viên</h1>
                        <p className="text-gray-600 mt-1">Quản lý tất cả nhân viên trong hệ thống</p>
                    </div>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="flex items-center px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
                    >
                        <PlusIcon className="h-5 w-5 mr-2" />
                        Thêm nhân viên
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Search */}
                    <div className="relative">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Tìm theo tên, email, SĐT..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                        />
                    </div>

                    {/* Role Filter */}
                    <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    >
                        <option value="">Tất cả vai trò</option>
                        {roles.map((role) => (
                            <option key={role.id} value={role.id}>{role.ten_vai_tro}</option>
                        ))}
                    </select>

                    {/* Status Filter */}
                    <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    >
                        <option value="">Tất cả trạng thái</option>
                        <option value="Hoạt động">Hoạt động</option>
                        <option value="Tạm khóa">Tạm khóa</option>
                    </select>

                    {/* Reset */}
                    <button
                        onClick={resetFilters}
                        className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                        <XMarkIcon className="h-5 w-5 mr-2" />
                        Đặt lại
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Tổng nhân viên</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{employees.length}</p>
                        </div>
                        <UsersIcon className="h-10 w-10 text-pink-600" />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Hoạt động</p>
                            <p className="text-2xl font-bold text-green-600 mt-1">
                                {employees.filter(e => e.trang_thai === 'Hoạt động').length}
                            </p>
                        </div>
                        <LockOpenIcon className="h-10 w-10 text-green-600" />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Tạm khóa</p>
                            <p className="text-2xl font-bold text-red-600 mt-1">
                                {employees.filter(e => e.trang_thai === 'Tạm khóa').length}
                            </p>
                        </div>
                        <LockClosedIcon className="h-10 w-10 text-red-600" />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Bác sĩ</p>
                            <p className="text-2xl font-bold text-purple-600 mt-1">
                                {employees.filter(e => e.vai_tro_id === 2).length}
                            </p>
                        </div>
                        <UsersIcon className="h-10 w-10 text-purple-600" />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
                    </div>
                ) : employees.length === 0 ? (
                    <div className="text-center py-12">
                        <UsersIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">Không có nhân viên</h3>
                        <p className="mt-1 text-sm text-gray-500">Bắt đầu bằng cách thêm nhân viên mới.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Nhân viên
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Liên hệ
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Vai trò
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Trạng thái
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {employees.map((employee, index) => (
                                    <tr key={`${employee.id}-${index}`} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0">
                                                    <div className="h-10 w-10 rounded-full bg-pink-100 flex items-center justify-center">
                                                        <span className="text-pink-600 font-medium">
                                                            {employee.ho_ten.charAt(0).toUpperCase()}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">{employee.ho_ten}</div>
                                                    <div className="text-sm text-gray-500">{employee.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{employee.so_dien_thoai || 'N/A'}</div>
                                            <div className="text-sm text-gray-500">{employee.dia_chi || 'N/A'}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleBadgeColor(employee.vai_tro_id)}`}>
                                                {getRoleName(employee)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeColor(employee.trang_thai)}`}>
                                                {employee.trang_thai}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex items-center space-x-2">
                                                <button
                                                    onClick={() => openDetailModal(employee)}
                                                    className="text-blue-600 hover:text-blue-900"
                                                    title="Xem chi tiết"
                                                >
                                                    <EyeIcon className="h-5 w-5" />
                                                </button>
                                                <button
                                                    onClick={() => openEditModal(employee)}
                                                    className="text-indigo-600 hover:text-indigo-900"
                                                    title="Sửa"
                                                >
                                                    <PencilIcon className="h-5 w-5" />
                                                </button>
                                                <button
                                                    onClick={() => handleToggleStatus(employee)}
                                                    className={employee.trang_thai === 'Hoạt động' ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'}
                                                    title={employee.trang_thai === 'Hoạt động' ? 'Khóa' : 'Mở khóa'}
                                                >
                                                    {employee.trang_thai === 'Hoạt động' ? (
                                                        <LockClosedIcon className="h-5 w-5" />
                                                    ) : (
                                                        <LockOpenIcon className="h-5 w-5" />
                                                    )}
                                                </button>
                                                <button
                                                    onClick={() => handleResetPassword(employee)}
                                                    className="text-orange-600 hover:text-orange-900"
                                                    title="Reset mật khẩu"
                                                >
                                                    <ArrowPathIcon className="h-5 w-5" />
                                                </button>
                                                <button
                                                    onClick={() => openDeleteModal(employee)}
                                                    className="text-red-600 hover:text-red-900"
                                                    title="Xóa"
                                                >
                                                    <TrashIcon className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
                        <div className="flex-1 flex justify-between sm:hidden">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Trước
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                            >
                                Sau
                            </button>
                        </div>
                        <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm text-gray-700">
                                    Trang <span className="font-medium">{currentPage}</span> / <span className="font-medium">{totalPages}</span>
                                </p>
                            </div>
                            <div>
                                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                                    <button
                                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                        disabled={currentPage === 1}
                                        className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                                    >
                                        Trước
                                    </button>
                                    <button
                                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                        disabled={currentPage === totalPages}
                                        className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50"
                                    >
                                        Sau
                                    </button>
                                </nav>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Add Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Thêm nhân viên mới</h2>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Họ tên <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.ho_ten}
                                        onChange={(e) => setFormData({ ...formData, ho_ten: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                        placeholder="Nguyễn Văn A"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                        placeholder="email@binhduong.vn"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Mật khẩu <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="password"
                                        value={formData.mat_khau}
                                        onChange={(e) => setFormData({ ...formData, mat_khau: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                        placeholder="Mật khẩu"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Số điện thoại
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.so_dien_thoai}
                                        onChange={(e) => setFormData({ ...formData, so_dien_thoai: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                        placeholder="0912345678"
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
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Giới tính
                                    </label>
                                    <select
                                        value={formData.gioi_tinh}
                                        onChange={(e) => setFormData({ ...formData, gioi_tinh: e.target.value as any })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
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
                                        value={formData.vai_tro_id}
                                        onChange={(e) => setFormData({ ...formData, vai_tro_id: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    >
                                        <option value={0}>Chọn vai trò</option>
                                        {roles.map((role) => (
                                            <option key={role.id} value={role.id}>{role.ten_vai_tro}</option>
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
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                        rows={2}
                                        placeholder="Địa chỉ đầy đủ"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowAddModal(false);
                                    resetForm();
                                }}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleAdd}
                                className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
                            >
                                Thêm nhân viên
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Modal - Similar to Add Modal */}
            {showEditModal && selectedEmployee && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Cập nhật nhân viên</h2>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Họ tên</label>
                                    <input
                                        type="text"
                                        value={formData.ho_ten}
                                        onChange={(e) => setFormData({ ...formData, ho_ten: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        disabled
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Số điện thoại</label>
                                    <input
                                        type="text"
                                        value={formData.so_dien_thoai}
                                        onChange={(e) => setFormData({ ...formData, so_dien_thoai: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Ngày sinh</label>
                                    <input
                                        type="date"
                                        value={formData.ngay_sinh}
                                        onChange={(e) => setFormData({ ...formData, ngay_sinh: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Giới tính</label>
                                    <select
                                        value={formData.gioi_tinh}
                                        onChange={(e) => setFormData({ ...formData, gioi_tinh: e.target.value as any })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    >
                                        <option value="Nam">Nam</option>
                                        <option value="Nữ">Nữ</option>
                                        <option value="Khác">Khác</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Vai trò</label>
                                    <select
                                        value={formData.vai_tro_id}
                                        onChange={(e) => setFormData({ ...formData, vai_tro_id: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    >
                                        {roles.map((role) => (
                                            <option key={role.id} value={role.id}>{role.ten_vai_tro}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ</label>
                                    <textarea
                                        value={formData.dia_chi}
                                        onChange={(e) => setFormData({ ...formData, dia_chi: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                        rows={2}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowEditModal(false);
                                    resetForm();
                                }}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleEdit}
                                className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
                            >
                                Cập nhật
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Detail Modal */}
            {showDetailModal && selectedEmployee && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Chi tiết nhân viên</h2>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600">Họ tên</p>
                                    <p className="font-medium">{selectedEmployee.ho_ten}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Email</p>
                                    <p className="font-medium">{selectedEmployee.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Số điện thoại</p>
                                    <p className="font-medium">{selectedEmployee.so_dien_thoai || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Ngày sinh</p>
                                    <p className="font-medium">{selectedEmployee.ngay_sinh || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Giới tính</p>
                                    <p className="font-medium">{selectedEmployee.gioi_tinh || 'N/A'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Vai trò</p>
                                    <span className={`px-2 py-1 text-xs rounded-full ${getRoleBadgeColor(selectedEmployee.vai_tro_id)}`}>
                                        {getRoleName(selectedEmployee)}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Trạng thái</p>
                                    <span className={`px-2 py-1 text-xs rounded-full ${getStatusBadgeColor(selectedEmployee.trang_thai)}`}>
                                        {selectedEmployee.trang_thai}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Ngày tạo</p>
                                    <p className="font-medium">{new Date(selectedEmployee.ngay_tao).toLocaleDateString('vi-VN')}</p>
                                </div>
                                <div className="col-span-2">
                                    <p className="text-sm text-gray-600">Địa chỉ</p>
                                    <p className="font-medium">{selectedEmployee.dia_chi || 'N/A'}</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-200 flex justify-end">
                            <button
                                onClick={() => setShowDetailModal(false)}
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Modal */}
            {showDeleteModal && selectedEmployee && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full">
                        <div className="p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Xác nhận xóa</h3>
                            <p className="text-gray-600">
                                Bạn có chắc muốn xóa nhân viên <strong>{selectedEmployee.ho_ten}</strong>?
                                Hành động này không thể hoàn tác.
                            </p>
                        </div>
                        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowDeleteModal(false);
                                    setSelectedEmployee(null);
                                }}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                            >
                                Xóa
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HREmployees;
