import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
    Search, Building2, MapPin, Users, Calendar,
    Clock, Eye, X, CheckCircle, XCircle
} from 'lucide-react';
import truongKhoaApi from '@/api/truongKhoaApi';

interface PhongKham {
    id: number;
    ma_phong: string;
    ten_phong: string;
    vi_tri: string;
    chuyen_khoa_id: number;
    suc_chua: number;
    trang_thai: string;
    mo_ta?: string;
    chuyenKhoa?: {
        ten_chuyen_khoa: string;
    };
}

const PhongKhamPage = () => {
    const [rooms, setRooms] = useState<PhongKham[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [selectedRoom, setSelectedRoom] = useState<PhongKham | null>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    useEffect(() => {
        fetchRooms();
    }, []);

    const fetchRooms = async () => {
        try {
            setLoading(true);
            const response: any = await truongKhoaApi.getRooms();
            if (response.success) {
                setRooms(response.data);
            }
        } catch (error: any) {
            toast.error('Không thể tải danh sách phòng khám');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const filteredRooms = rooms.filter(room => {
        const matchSearch =
            room.ten_phong?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            room.ma_phong?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            room.vi_tri?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchStatus = statusFilter === 'all' || room.trang_thai === statusFilter;
        return matchSearch && matchStatus;
    });

    const getStatusIcon = (status: string) => {
        return status === 'Đang hoạt động' ?
            <CheckCircle className="text-green-600" size={20} /> :
            <XCircle className="text-red-600" size={20} />;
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
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Quản lý Phòng khám</h1>
                <p className="text-gray-600">Theo dõi và quản lý phòng khám trong chuyên khoa</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-100 text-sm mb-1">Tổng phòng khám</p>
                            <p className="text-3xl font-bold">{rooms.length}</p>
                        </div>
                        <Building2 className="opacity-80" size={40} />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-green-100 text-sm mb-1">Đang hoạt động</p>
                            <p className="text-3xl font-bold">
                                {rooms.filter(r => r.trang_thai === 'Đang hoạt động').length}
                            </p>
                        </div>
                        <CheckCircle className="opacity-80" size={40} />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-orange-100 text-sm mb-1">Tổng sức chứa</p>
                            <p className="text-3xl font-bold">
                                {rooms.reduce((sum, r) => sum + (r.suc_chua || 0), 0)}
                            </p>
                        </div>
                        <Users className="opacity-80" size={40} />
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
                            placeholder="Tìm kiếm theo tên, mã phòng, vị trí..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="all">Tất cả trạng thái</option>
                        <option value="Đang hoạt động">Đang hoạt động</option>
                        <option value="Ngừng hoạt động">Ngừng hoạt động</option>
                    </select>
                </div>

                <div className="mt-4">
                    <p className="text-sm text-gray-600">
                        Tìm thấy <span className="font-semibold text-blue-600">{filteredRooms.length}</span> phòng khám
                    </p>
                </div>
            </div>

            {/* Room List */}
            {loading ? (
                <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="text-gray-500 mt-4">Đang tải...</p>
                </div>
            ) : filteredRooms.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                    <Building2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">Không tìm thấy phòng khám nào</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRooms.map((room) => (
                        <div
                            key={room.id}
                            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-6 border-2 border-transparent hover:border-blue-200"
                        >
                            {/* Header */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                        <Building2 className="text-blue-600" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-800 text-lg">
                                            {room.ten_phong}
                                        </h3>
                                        <p className="text-sm text-gray-500">{room.ma_phong}</p>
                                    </div>
                                </div>
                                {getStatusIcon(room.trang_thai)}
                            </div>

                            {/* Info */}
                            <div className="space-y-3 mb-4">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <MapPin size={16} className="text-orange-600" />
                                    <span>{room.vi_tri}</span>
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Users size={16} className="text-green-600" />
                                    <span>Sức chứa: {room.suc_chua} người</span>
                                </div>
                            </div>

                            {/* Status */}
                            <div className="mb-4">
                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(room.trang_thai)}`}>
                                    {room.trang_thai}
                                </span>
                            </div>

                            {/* Action */}
                            <button
                                onClick={() => {
                                    setSelectedRoom(room);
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
            {showDetailModal && selectedRoom && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-gray-800">Chi tiết Phòng khám</h2>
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
                                <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <Building2 className="text-blue-600" size={32} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-800">{selectedRoom.ten_phong}</h3>
                                    <p className="text-gray-600 mt-1">Mã: {selectedRoom.ma_phong}</p>
                                    <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(selectedRoom.trang_thai)}`}>
                                        {selectedRoom.trang_thai}
                                    </span>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-orange-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">Vị trí</p>
                                    <p className="font-semibold text-gray-800">{selectedRoom.vi_tri}</p>
                                </div>
                                <div className="bg-green-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">Sức chứa</p>
                                    <p className="font-semibold text-gray-800">{selectedRoom.suc_chua} người</p>
                                </div>
                            </div>

                            {/* Description */}
                            {selectedRoom.mo_ta && (
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-2">Mô tả</p>
                                    <p className="text-gray-800 leading-relaxed">{selectedRoom.mo_ta}</p>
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

export default PhongKhamPage;
