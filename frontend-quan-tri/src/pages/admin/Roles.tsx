import { useState, useEffect } from 'react';
import vaiTroApi, { VaiTro } from '@/api/vaiTroApi';
import { toast } from 'react-toastify';
import {
    Shield, Search, Plus, Edit2, Trash2, X, Users, Eye, RefreshCw,
    Check, AlertCircle, Lock, UserCheck
} from 'lucide-react';

const AdminRoles = () => {
    const [roles, setRoles] = useState<VaiTro[]>([]);
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [editingRole, setEditingRole] = useState<VaiTro | null>(null);
    const [selectedRole, setSelectedRole] = useState<VaiTro | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [roleToDelete, setRoleToDelete] = useState<VaiTro | null>(null);

    const [searchKeyword, setSearchKeyword] = useState('');

    // Form data
    const [formData, setFormData] = useState({
        ten_vai_tro: '',
        mo_ta: ''
    });

    // Danh sách vai trò hệ thống (hardcode - không được xóa)
    const systemRoles = [1, 2, 3, 4]; // Bệnh nhân, Bác sĩ, Lễ tân, Admin

    // Load roles
    const loadRoles = async () => {
        try {
            setLoading(true);
            const response: any = await vaiTroApi.layDanhSach({
                keyword: searchKeyword
            });

            if (response.success) {
                setRoles(response.data.vaitros || response.data.vai_tro || []);
            }
        } catch (error: any) {
            toast.error(error.message || 'Lỗi khi tải danh sách vai trò');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadRoles();
    }, [searchKeyword]);

    // Handle modal
    const handleOpenModal = (role?: VaiTro) => {
        if (role) {
            setEditingRole(role);
            setFormData({
                ten_vai_tro: role.ten_vai_tro,
                mo_ta: role.mo_ta || ''
            });
        } else {
            setEditingRole(null);
            setFormData({
                ten_vai_tro: '',
                mo_ta: ''
            });
        }
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingRole(null);
    };

    // Handle submit
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);

            if (editingRole) {
                // Update
                const response: any = await vaiTroApi.capNhat(editingRole.id, formData);

                if (response.success) {
                    toast.success('Cập nhật vai trò thành công');
                    handleCloseModal();
                    loadRoles();
                }
            } else {
                // Create
                const response: any = await vaiTroApi.taoMoi(formData);

                if (response.success) {
                    toast.success('Thêm vai trò thành công');
                    handleCloseModal();
                    loadRoles();
                }
            }
        } catch (error: any) {
            toast.error(error.message || 'Có lỗi xảy ra');
        } finally {
            setLoading(false);
        }
    };

    // Handle delete
    const handleDeleteClick = (role: VaiTro) => {
        if (systemRoles.includes(role.id)) {
            toast.error('Không thể xóa vai trò hệ thống');
            return;
        }
        setRoleToDelete(role);
        setShowDeleteConfirm(true);
    };

    const handleDeleteConfirm = async () => {
        if (!roleToDelete) return;

        try {
            setLoading(true);
            const response: any = await vaiTroApi.xoa(roleToDelete.id);

            if (response.success) {
                toast.success('Xóa vai trò thành công');
                setShowDeleteConfirm(false);
                setRoleToDelete(null);
                loadRoles();
            }
        } catch (error: any) {
            toast.error(error.message || 'Không thể xóa vai trò');
        } finally {
            setLoading(false);
        }
    };

    // Handle view detail
    const handleViewDetail = (role: VaiTro) => {
        setSelectedRole(role);
        setShowDetailModal(true);
    };

    // Get role icon and color
    const getRoleStyle = (roleId: number) => {
        const styles: { [key: number]: { icon: any; bgColor: string; iconColor: string } } = {
            1: { icon: Users, bgColor: 'bg-gray-100', iconColor: 'text-gray-600' },       // Bệnh nhân
            2: { icon: UserCheck, bgColor: 'bg-green-100', iconColor: 'text-green-600' }, // Bác sĩ
            3: { icon: Users, bgColor: 'bg-orange-100', iconColor: 'text-orange-600' },   // Lễ tân
            4: { icon: Shield, bgColor: 'bg-blue-100', iconColor: 'text-blue-600' },      // Admin
            5: { icon: Lock, bgColor: 'bg-purple-100', iconColor: 'text-purple-600' },    // Trưởng khoa
            6: { icon: Users, bgColor: 'bg-pink-100', iconColor: 'text-pink-600' },       // Nhân sự
            7: { icon: Users, bgColor: 'bg-indigo-100', iconColor: 'text-indigo-600' },   // Kế hoạch
            8: { icon: Shield, bgColor: 'bg-red-100', iconColor: 'text-red-600' },        // Ban giám đốc
        };
        return styles[roleId] || { icon: Shield, bgColor: 'bg-gray-100', iconColor: 'text-gray-600' };
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <Shield className="w-7 h-7" />
                        Quản lý Phân quyền
                    </h1>
                    <p className="text-gray-600 mt-1">Quản lý vai trò và quyền hạn trong hệ thống</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
                >
                    <Plus className="w-5 h-5" />
                    Thêm vai trò
                </button>
            </div>

            {/* Search */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Search className="w-4 h-4 inline mr-1" />
                            Tìm kiếm vai trò
                        </label>
                        <input
                            type="text"
                            placeholder="Tên vai trò..."
                            value={searchKeyword}
                            onChange={(e) => setSearchKeyword(e.target.value)}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">&nbsp;</label>
                        <button
                            onClick={() => setSearchKeyword('')}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
                        >
                            <RefreshCw className="w-4 h-4" />
                            Đặt lại
                        </button>
                    </div>
                </div>
            </div>

            {/* Roles Grid */}
            <div className="bg-white rounded-lg shadow p-6">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Đang tải dữ liệu...</p>
                    </div>
                ) : roles.length === 0 ? (
                    <div className="text-center py-12">
                        <Shield className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-500">Chưa có vai trò nào</p>
                    </div>
                ) : (
                    <>
                        <div className="mb-4 text-gray-600">
                            Tìm thấy <span className="font-semibold text-gray-800">{roles.length}</span> vai trò
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {roles.map((role) => {
                                const style = getRoleStyle(role.id);
                                const Icon = style.icon;
                                const isSystemRole = systemRoles.includes(role.id);

                                return (
                                    <div
                                        key={role.id}
                                        className="border rounded-lg p-4 hover:shadow-lg transition relative"
                                    >
                                        {isSystemRole && (
                                            <div className="absolute top-2 right-2">
                                                <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full flex items-center gap-1">
                                                    <Lock className="w-3 h-3" />
                                                    Hệ thống
                                                </span>
                                            </div>
                                        )}

                                        {/* Icon & Name */}
                                        <div className="flex flex-col items-center text-center mb-4">
                                            <div className={`h-16 w-16 rounded-full ${style.bgColor} flex items-center justify-center mb-3`}>
                                                <Icon className={`w-8 h-8 ${style.iconColor}`} />
                                            </div>
                                            <h3 className="font-bold text-gray-800 text-lg">{role.ten_vai_tro}</h3>
                                            {role.mo_ta && (
                                                <p className="text-sm text-gray-600 mt-2 line-clamp-2">{role.mo_ta}</p>
                                            )}
                                        </div>

                                        {/* Stats */}
                                        <div className="border-t pt-3 mb-3">
                                            <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                                                <Users className="w-4 h-4" />
                                                <span>ID: {role.id}</span>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleViewDetail(role)}
                                                className="flex-1 px-3 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded transition flex items-center justify-center gap-1"
                                                title="Xem chi tiết"
                                            >
                                                <Eye className="w-4 h-4" />
                                                Chi tiết
                                            </button>
                                            <button
                                                onClick={() => handleOpenModal(role)}
                                                className="flex-1 px-3 py-2 text-sm text-green-600 hover:bg-green-50 rounded transition flex items-center justify-center gap-1"
                                                title="Chỉnh sửa"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                                Sửa
                                            </button>
                                            {!isSystemRole && (
                                                <button
                                                    onClick={() => handleDeleteClick(role)}
                                                    className="px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded transition"
                                                    title="Xóa"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}
            </div>

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-lg">
                        <div className="border-b px-6 py-4 flex justify-between items-center">
                            <h2 className="text-xl font-bold">
                                {editingRole ? 'Chỉnh sửa vai trò' : 'Thêm vai trò mới'}
                            </h2>
                            <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-700">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Tên vai trò <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.ten_vai_tro}
                                        onChange={(e) => setFormData({ ...formData, ten_vai_tro: e.target.value })}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="VD: Trưởng phòng, Giám đốc..."
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Mô tả
                                    </label>
                                    <textarea
                                        value={formData.mo_ta}
                                        onChange={(e) => setFormData({ ...formData, mo_ta: e.target.value })}
                                        rows={4}
                                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                        placeholder="Mô tả quyền hạn và trách nhiệm của vai trò này..."
                                    />
                                </div>

                                {editingRole && systemRoles.includes(editingRole.id) && (
                                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-start gap-2">
                                        <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                                        <div className="text-sm text-yellow-800">
                                            <strong>Lưu ý:</strong> Đây là vai trò hệ thống, chỉ có thể chỉnh sửa mô tả.
                                        </div>
                                    </div>
                                )}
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
                                    {loading ? 'Đang xử lý...' : (editingRole ? 'Cập nhật' : 'Thêm mới')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Detail Modal */}
            {showDetailModal && selectedRole && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-2xl">
                        <div className="border-b px-6 py-4 flex justify-between items-center">
                            <h2 className="text-xl font-bold">Chi tiết vai trò</h2>
                            <button onClick={() => setShowDetailModal(false)} className="text-gray-500 hover:text-gray-700">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="p-6">
                            <div className="flex items-center gap-4 mb-6 pb-6 border-b">
                                {(() => {
                                    const style = getRoleStyle(selectedRole.id);
                                    const Icon = style.icon;
                                    return (
                                        <div className={`h-20 w-20 rounded-full ${style.bgColor} flex items-center justify-center`}>
                                            <Icon className={`w-10 h-10 ${style.iconColor}`} />
                                        </div>
                                    );
                                })()}
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-800">{selectedRole.ten_vai_tro}</h3>
                                    {systemRoles.includes(selectedRole.id) && (
                                        <span className="inline-flex items-center gap-1 text-xs px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full mt-2">
                                            <Lock className="w-3 h-3" />
                                            Vai trò hệ thống
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm text-gray-500">ID Vai trò</label>
                                    <p className="font-medium text-lg">#{selectedRole.id}</p>
                                </div>

                                <div>
                                    <label className="text-sm text-gray-500">Tên vai trò</label>
                                    <p className="font-medium">{selectedRole.ten_vai_tro}</p>
                                </div>

                                {selectedRole.mo_ta && (
                                    <div>
                                        <label className="text-sm text-gray-500">Mô tả</label>
                                        <p className="font-medium text-gray-700">{selectedRole.mo_ta}</p>
                                    </div>
                                )}

                                {selectedRole.createdAt && (
                                    <div>
                                        <label className="text-sm text-gray-500">Ngày tạo</label>
                                        <p className="font-medium">
                                            {new Date(selectedRole.createdAt).toLocaleDateString('vi-VN')}
                                        </p>
                                    </div>
                                )}

                                {selectedRole.updatedAt && (
                                    <div>
                                        <label className="text-sm text-gray-500">Cập nhật lần cuối</label>
                                        <p className="font-medium">
                                            {new Date(selectedRole.updatedAt).toLocaleDateString('vi-VN')}
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div className="mt-6 pt-6 border-t flex gap-3">
                                <button
                                    onClick={() => {
                                        setShowDetailModal(false);
                                        handleOpenModal(selectedRole);
                                    }}
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2"
                                >
                                    <Edit2 className="w-4 h-4" />
                                    Chỉnh sửa
                                </button>
                                {!systemRoles.includes(selectedRole.id) && (
                                    <button
                                        onClick={() => {
                                            setShowDetailModal(false);
                                            handleDeleteClick(selectedRole);
                                        }}
                                        className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        Xóa vai trò
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirm Modal */}
            {showDeleteConfirm && roleToDelete && (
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
                                Bạn có chắc chắn muốn xóa vai trò <strong>{roleToDelete.ten_vai_tro}</strong>?
                            </p>

                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-6">
                                <div className="flex items-start gap-2">
                                    <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                                    <div className="text-sm text-yellow-800">
                                        <strong>Cảnh báo:</strong> Người dùng có vai trò này sẽ bị ảnh hưởng.
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => {
                                        setShowDeleteConfirm(false);
                                        setRoleToDelete(null);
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

export default AdminRoles;
