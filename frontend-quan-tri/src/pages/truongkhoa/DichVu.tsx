import { useState, useEffect } from 'react';
import { truongKhoaApi } from '@/api/truongKhoaApi';
import {
    PlusIcon,
    PencilSquareIcon,
    TrashIcon,
    CubeIcon,
    ChevronLeftIcon,
    ChevronRightIcon
} from '@heroicons/react/24/outline';

interface Service {
    id: number;
    ten_dich_vu: string;
    mo_ta: string;
    gia: number;
    don_vi: string;
    trang_thai: string;
}

const DichVu = () => {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(6);
    const [formData, setFormData] = useState({
        ten_dich_vu: '',
        mo_ta: '',
        gia: 0,
        don_vi: '',
        trang_thai: 'Hoạt động'
    });

    useEffect(() => {
        loadServices();
    }, []);

    const loadServices = async () => {
        try {
            setLoading(true);
            const response: any = await truongKhoaApi.getServices();
            if (response.success) {
                setServices(response.data);
            }
        } catch (error: any) {
            alert(error.response?.data?.message || 'Không thể tải danh sách dịch vụ');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingId) {
                const response: any = await truongKhoaApi.updateService(editingId, formData);
                if (response.success) {
                    alert('Cập nhật dịch vụ thành công');
                }
            } else {
                const response: any = await truongKhoaApi.createService(formData);
                if (response.success) {
                    alert('Thêm dịch vụ mới thành công');
                }
            }
            setShowModal(false);
            resetForm();
            loadServices();
        } catch (error: any) {
            alert(error.response?.data?.message || 'Không thể lưu dịch vụ');
        }
    };

    const handleEdit = (service: Service) => {
        setEditingId(service.id);
        setFormData({
            ten_dich_vu: service.ten_dich_vu,
            mo_ta: service.mo_ta,
            gia: service.gia,
            don_vi: service.don_vi,
            trang_thai: service.trang_thai
        });
        setShowModal(true);
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Bạn có chắc chắn muốn xóa dịch vụ này?')) return;
        try {
            const response: any = await truongKhoaApi.deleteService(id);
            if (response.success) {
                alert('Xóa dịch vụ thành công');
                loadServices();
            }
        } catch (error: any) {
            alert(error.response?.data?.message || 'Không thể xóa dịch vụ');
        }
    };

    const resetForm = () => {
        setEditingId(null);
        setFormData({
            ten_dich_vu: '',
            mo_ta: '',
            gia: 0,
            don_vi: '',
            trang_thai: 'Hoạt động'
        });
    };

    if (loading) {
        return <div className="flex justify-center items-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>;
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Quản lý Dịch vụ</h1>
                    <p className="text-gray-600 mt-1">Quản lý danh sách, giá và chuyên khoa dịch vụ</p>
                </div>
                <button
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                    className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    <PlusIcon className="h-5 w-5 mr-2" />
                    Thêm dịch vụ
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services
                    .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
                    .map((service) => (
                        <div key={service.id} className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center">
                                    <CubeIcon className="h-8 w-8 text-blue-500 mr-3" />
                                    <div>
                                        <h3 className="text-lg font-semibold">{service.ten_dich_vu}</h3>
                                        <span className={`px-2 py-1 text-xs rounded-full mt-1 inline-block ${service.trang_thai === 'Hoạt động'
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-red-100 text-red-800'
                                            }`}>
                                            {service.trang_thai}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{service.mo_ta}</p>

                            <div className="space-y-2 text-sm mb-4">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Giá:</span>
                                    <span className="font-semibold text-blue-600">
                                        {new Intl.NumberFormat('vi-VN', {
                                            style: 'currency',
                                            currency: 'VND'
                                        }).format(service.gia)}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Đơn vị:</span>
                                    <span className="font-medium">{service.don_vi}</span>
                                </div>
                            </div>

                            <div className="flex space-x-2">
                                <button
                                    onClick={() => handleEdit(service)}
                                    className="flex-1 flex items-center justify-center px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                                >
                                    <PencilSquareIcon className="h-4 w-4 mr-1" />
                                    Sửa
                                </button>
                                <button
                                    onClick={() => handleDelete(service.id)}
                                    className="flex-1 flex items-center justify-center px-3 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                                >
                                    <TrashIcon className="h-4 w-4 mr-1" />
                                    Xóa
                                </button>
                            </div>
                        </div>
                    ))}
            </div>

            {/* Phân trang */}
            {services.length > itemsPerPage && (
                <div className="mt-6 flex items-center justify-between px-6 py-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-xl border border-green-100">
                    <div className="text-sm text-gray-700">
                        Hiển thị <span className="font-bold text-green-600">{((currentPage - 1) * itemsPerPage) + 1}</span> -
                        <span className="font-bold text-green-600">{Math.min(currentPage * itemsPerPage, services.length)}</span> /
                        <span className="font-bold text-green-600">{services.length}</span> dịch vụ
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-green-200 rounded-lg hover:bg-green-50 hover:border-green-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                            <ChevronLeftIcon className="w-4 h-4" />
                            <span className="font-medium">Trước</span>
                        </button>
                        <div className="px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg font-bold shadow-md">
                            Trang {currentPage} / {Math.ceil(services.length / itemsPerPage)}
                        </div>
                        <button
                            onClick={() => setCurrentPage(p => Math.min(Math.ceil(services.length / itemsPerPage), p + 1))}
                            disabled={currentPage >= Math.ceil(services.length / itemsPerPage)}
                            className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-green-200 rounded-lg hover:bg-green-50 hover:border-green-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                            <span className="font-medium">Sau</span>
                            <ChevronRightIcon className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full p-6">
                        <h3 className="text-lg font-semibold mb-4">
                            {editingId ? 'Cập nhật dịch vụ' : 'Thêm dịch vụ mới'}
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Tên dịch vụ *
                                </label>
                                <input
                                    type="text"
                                    value={formData.ten_dich_vu}
                                    onChange={(e) => setFormData({ ...formData, ten_dich_vu: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Mô tả
                                </label>
                                <textarea
                                    value={formData.mo_ta}
                                    onChange={(e) => setFormData({ ...formData, mo_ta: e.target.value })}
                                    rows={3}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Giá (VNĐ) *
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.gia}
                                        onChange={(e) => setFormData({ ...formData, gia: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        min="0"
                                        step="1000"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Đơn vị
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.don_vi}
                                        onChange={(e) => setFormData({ ...formData, don_vi: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        placeholder="VD: Lần, Ngày..."
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Trạng thái
                                </label>
                                <select
                                    value={formData.trang_thai}
                                    onChange={(e) => setFormData({ ...formData, trang_thai: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="Hoạt động">Hoạt động</option>
                                    <option value="Tạm ngưng">Tạm ngưng</option>
                                </select>
                            </div>

                            <div className="flex justify-end space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowModal(false);
                                        resetForm();
                                    }}
                                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    {editingId ? 'Cập nhật' : 'Thêm mới'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DichVu;
