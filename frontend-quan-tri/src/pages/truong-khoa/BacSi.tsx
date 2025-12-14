import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';
import {
    Search, Plus, Edit2, Trash2, UserCheck, Mail, Phone,
    Award, Calendar, Clock, Eye, X, Upload
} from 'lucide-react';

interface BacSi {
    id: number;
    nguoi_dung_id: number;
    chuyen_khoa_id: number;
    bang_cap: string;
    kinh_nghiem: number;
    mo_ta: string;
    trang_thai: string;
    nguoiDung?: {
        ho_ten: string;
        email: string;
        so_dien_thoai: string;
        avatar?: string;
    };
    chuyenKhoa?: {
        ten_chuyen_khoa: string;
    };
}

const BacSiPage = () => {
    const [doctors, setDoctors] = useState<BacSi[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedDoctor, setSelectedDoctor] = useState<BacSi | null>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const loadDoctors = async () => {
            try {
                setLoading(true);

                const token = localStorage.getItem('admin_token');
                console.log('🔍 [BacSi] Step 1: Check token');
                console.log('   Token exists:', !!token);

                if (!token) {
                    console.error('❌ [BacSi] No token found!');
                    if (isMounted) {
                        toast.error('Vui lòng đăng nhập lại');
                        setDoctors([]);
                        setLoading(false);
                    }
                    return;
                }

                console.log('🔍 [BacSi] Step 2: Calling API...');

                const response: any = await axios.get('http://localhost:5000/api/truong-khoa/bac-si', {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });

                console.log('📊 [BacSi] Step 3: Response received');
                console.log('   Response.data:', response?.data);

                if (isMounted) {
                    if (response?.data && response.data.success && Array.isArray(response.data.data)) {
                        console.log('✅ [BacSi] Step 4: Setting doctors:', response.data.data.length);
                        setDoctors(response.data.data);
                        toast.success(`Đã tải ${response.data.data.length} bác sĩ`);
                    } else {
                        console.error('❌ [BacSi] Invalid response');
                        toast.error('Dữ liệu không hợp lệ');
                        setDoctors([]);
                    }
                    setLoading(false);
                }
            } catch (error: any) {
                console.error('❌ [BacSi] Error:', error);
                if (isMounted) {
                    const errorMsg = error.response?.data?.message || error.message || 'Không thể tải danh sách bác sĩ';
                    toast.error(errorMsg);
                    setDoctors([]);
                    setLoading(false);
                }
            }
        };

        loadDoctors();

        return () => {
            isMounted = false;
        };
    }, []);

    const filteredDoctors = doctors.filter(doctor => {
        const matchSearch =
            doctor.nguoiDung?.ho_ten?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.nguoiDung?.email?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchStatus = statusFilter === 'all' || doctor.trang_thai === statusFilter;
        return matchSearch && matchStatus;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Đang làm việc': return 'bg-green-100 text-green-600';
            case 'Tạm nghỉ': return 'bg-yellow-100 text-yellow-600';
            case 'Đã nghỉ': return 'bg-red-100 text-red-600';
            default: return 'bg-gray-100 text-gray-600';
        }
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Quản lý Bác sĩ</h1>
                <p className="text-gray-600">Quản lý danh sách bác sĩ trong chuyên khoa</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Tìm kiếm theo tên, email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* Status Filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="all">Tất cả trạng thái</option>
                        <option value="Đang làm việc">Đang làm việc</option>
                        <option value="Tạm nghỉ">Tạm nghỉ</option>
                        <option value="Đã nghỉ">Đã nghỉ</option>
                    </select>
                </div>

                <div className="mt-4 flex items-center justify-between">
                    <p className="text-sm text-gray-600">
                        Tìm thấy <span className="font-semibold text-blue-600">{filteredDoctors.length}</span> bác sĩ
                    </p>
                </div>
            </div>

            {/* Doctor List */}
            {loading ? (
                <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="text-gray-500 mt-4">Đang tải...</p>
                </div>
            ) : filteredDoctors.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                    <UserCheck className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">Không tìm thấy bác sĩ nào</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDoctors.map((doctor) => (
                        <div
                            key={doctor.id}
                            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow p-6"
                        >
                            {/* Avatar & Name */}
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                                    {doctor.nguoiDung?.avatar ? (
                                        <img
                                            src={doctor.nguoiDung.avatar}
                                            alt={doctor.nguoiDung.ho_ten}
                                            className="w-16 h-16 rounded-full object-cover"
                                        />
                                    ) : (
                                        <UserCheck className="text-blue-600" size={28} />
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-800 text-lg">
                                        {doctor.nguoiDung?.ho_ten}
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        {doctor.chuyenKhoa?.ten_chuyen_khoa}
                                    </p>
                                </div>
                            </div>

                            {/* Info */}
                            <div className="space-y-2 mb-4">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Award size={16} className="text-blue-600" />
                                    <span>{doctor.bang_cap}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Clock size={16} className="text-green-600" />
                                    <span>{doctor.kinh_nghiem} năm kinh nghiệm</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Mail size={16} className="text-purple-600" />
                                    <span className="truncate">{doctor.nguoiDung?.email}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Phone size={16} className="text-orange-600" />
                                    <span>{doctor.nguoiDung?.so_dien_thoai}</span>
                                </div>
                            </div>

                            {/* Status */}
                            <div className="mb-4">
                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(doctor.trang_thai)}`}>
                                    {doctor.trang_thai}
                                </span>
                            </div>

                            {/* Actions */}
                            <button
                                onClick={() => {
                                    setSelectedDoctor(doctor);
                                    setShowDetailModal(true);
                                }}
                                className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                            >
                                <Eye size={18} />
                                Xem chi tiết
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Detail Modal */}
            {showDetailModal && selectedDoctor && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-gray-800">Thông tin Bác sĩ</h2>
                            <button
                                onClick={() => setShowDetailModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Avatar & Basic Info */}
                            <div className="flex items-center gap-6">
                                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center">
                                    {selectedDoctor.nguoiDung?.avatar ? (
                                        <img
                                            src={selectedDoctor.nguoiDung.avatar}
                                            alt={selectedDoctor.nguoiDung.ho_ten}
                                            className="w-24 h-24 rounded-full object-cover"
                                        />
                                    ) : (
                                        <UserCheck className="text-blue-600" size={40} />
                                    )}
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-800">
                                        {selectedDoctor.nguoiDung?.ho_ten}
                                    </h3>
                                    <p className="text-gray-600 mt-1">
                                        {selectedDoctor.chuyenKhoa?.ten_chuyen_khoa}
                                    </p>
                                    <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(selectedDoctor.trang_thai)}`}>
                                        {selectedDoctor.trang_thai}
                                    </span>
                                </div>
                            </div>

                            {/* Details Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-blue-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">Bằng cấp</p>
                                    <p className="font-semibold text-gray-800">{selectedDoctor.bang_cap}</p>
                                </div>
                                <div className="bg-green-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">Kinh nghiệm</p>
                                    <p className="font-semibold text-gray-800">{selectedDoctor.kinh_nghiem} năm</p>
                                </div>
                                <div className="bg-purple-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">Email</p>
                                    <p className="font-semibold text-gray-800">{selectedDoctor.nguoiDung?.email}</p>
                                </div>
                                <div className="bg-orange-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">Số điện thoại</p>
                                    <p className="font-semibold text-gray-800">{selectedDoctor.nguoiDung?.so_dien_thoai}</p>
                                </div>
                            </div>

                            {/* Description */}
                            {selectedDoctor.mo_ta && (
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-2">Mô tả</p>
                                    <p className="text-gray-800 leading-relaxed">{selectedDoctor.mo_ta}</p>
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

export default BacSiPage;
