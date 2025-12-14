import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
    Search, Stethoscope, DollarSign, Eye, X,
    CheckCircle, XCircle, Tag, FileText
} from 'lucide-react';
import truongKhoaApi from '@/api/truongKhoaApi';

interface DichVu {
    id: number;
    ma_dich_vu: string;
    ten_dich_vu: string;
    chuyen_khoa_id: number;
    gia: number;
    thoi_gian_thuc_hien: number;
    mo_ta?: string;
    trang_thai: string;
    chuyenKhoa?: {
        ten_chuyen_khoa: string;
    };
}

const DichVuPage = () => {
    const [services, setServices] = useState<DichVu[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedService, setSelectedService] = useState<DichVu | null>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            setLoading(true);
            const response: any = await truongKhoaApi.getServices();
            if (response.success) {
                setServices(response.data);
            }
        } catch (error: any) {
            toast.error('Không thể tải danh sách dịch vụ');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const filteredServices = services.filter(service => {
        const matchSearch =
            service.ten_dich_vu?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            service.ma_dich_vu?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchStatus = statusFilter === 'all' || service.trang_thai === statusFilter;
        return matchSearch && matchStatus;
    });

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    };

    const getStatusColor = (status: string) => {
        return status === 'Đang hoạt động' ?
            'bg-green-100 text-green-600' :
            'bg-red-100 text-red-600';
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Quản lý Dịch vụ</h1>
                <p className="text-gray-600">Quản lý danh sách dịch vụ khám chữa bệnh</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-purple-100 text-sm mb-1">Tổng dịch vụ</p>
                            <p className="text-3xl font-bold">{services.length}</p>
                        </div>
                        <Stethoscope className="opacity-80" size={40} />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-green-100 text-sm mb-1">Đang hoạt động</p>
                            <p className="text-3xl font-bold">
                                {services.filter(s => s.trang_thai === 'Đang hoạt động').length}
                            </p>
                        </div>
                        <CheckCircle className="opacity-80" size={40} />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-100 text-sm mb-1">Giá trung bình</p>
                            <p className="text-xl font-bold">
                                {services.length > 0 ? formatPrice(services.reduce((sum, s) => sum + s.gia, 0) / services.length) : '0đ'}
                            </p>
                        </div>
                        <DollarSign className="opacity-80" size={40} />
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Tìm kiếm theo tên, mã dịch vụ..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                        <option value="all">Tất cả trạng thái</option>
                        <option value="Đang hoạt động">Đang hoạt động</option>
                        <option value="Ngừng hoạt động">Ngừng hoạt động</option>
                    </select>
                </div>

                <div className="mt-4">
                    <p className="text-sm text-gray-600">
                        Tìm thấy <span className="font-semibold text-purple-600">{filteredServices.length}</span> dịch vụ
                    </p>
                </div>
            </div>

            {/* Service List */}
            {loading ? (
                <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
                    <p className="text-gray-500 mt-4">Đang tải...</p>
                </div>
            ) : filteredServices.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                    <Stethoscope className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">Không tìm thấy dịch vụ nào</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredServices.map((service) => (
                        <div
                            key={service.id}
                            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-6 border-2 border-transparent hover:border-purple-200"
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                        <Stethoscope className="text-purple-600" size={24} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-800 text-lg line-clamp-2">
                                            {service.ten_dich_vu}
                                        </h3>
                                        <p className="text-sm text-gray-500">{service.ma_dich_vu}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Price */}
                            <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg mb-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">Giá dịch vụ</span>
                                    <div className="flex items-center gap-1">
                                        <DollarSign className="text-purple-600" size={20} />
                                        <span className="text-xl font-bold text-purple-600">
                                            {formatPrice(service.gia)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Tag size={16} className="text-blue-600" />
                                    <span className="truncate">{service.chuyenKhoa?.ten_chuyen_khoa}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <FileText size={16} className="text-orange-600" />
                                    <span>Thời gian: {service.thoi_gian_thuc_hien} phút</span>
                                </div>
                            </div>

                            {/* Status */}
                            <div className="mb-4">
                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(service.trang_thai)}`}>
                                    {service.trang_thai}
                                </span>
                            </div>

                            {/* Action */}
                            <button
                                onClick={() => {
                                    setSelectedService(service);
                                    setShowDetailModal(true);
                                }}
                                className="w-full py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                            >
                                <Eye size={18} />
                                Xem chi tiết
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Detail Modal */}
            {showDetailModal && selectedService && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-gray-800">Chi tiết Dịch vụ</h2>
                            <button
                                onClick={() => setShowDetailModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Basic Info */}
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <Stethoscope className="text-purple-600" size={32} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-800">{selectedService.ten_dich_vu}</h3>
                                    <p className="text-gray-600 mt-1">Mã: {selectedService.ma_dich_vu}</p>
                                    <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(selectedService.trang_thai)}`}>
                                        {selectedService.trang_thai}
                                    </span>
                                </div>
                            </div>

                            {/* Price Highlight */}
                            <div className="bg-gradient-to-r from-purple-100 to-blue-100 p-6 rounded-xl border-2 border-purple-200">
                                <p className="text-sm text-gray-600 mb-2">Giá dịch vụ</p>
                                <p className="text-3xl font-bold text-purple-600">{formatPrice(selectedService.gia)}</p>
                            </div>

                            {/* Details */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-blue-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">Chuyên khoa</p>
                                    <p className="font-semibold text-gray-800">{selectedService.chuyenKhoa?.ten_chuyen_khoa}</p>
                                </div>
                                <div className="bg-orange-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">Thời gian thực hiện</p>
                                    <p className="font-semibold text-gray-800">{selectedService.thoi_gian_thuc_hien} phút</p>
                                </div>
                            </div>

                            {/* Description */}
                            {selectedService.mo_ta && (
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-2">Mô tả dịch vụ</p>
                                    <p className="text-gray-800 leading-relaxed">{selectedService.mo_ta}</p>
                                </div>
                            )}
                        </div>

                        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6">
                            <button
                                onClick={() => setShowDetailModal(false)}
                                className="w-full py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DichVuPage;
