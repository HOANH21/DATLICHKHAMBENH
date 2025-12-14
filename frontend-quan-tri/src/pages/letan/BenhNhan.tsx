import { useState, useEffect } from 'react';
import { Search, Eye, User, Phone } from 'lucide-react';
import { toast } from 'react-toastify';
import leTanApi from '@/api/leTanApi';

interface BenhNhan {
    id: number;
    ma_benh_nhan: string;
    ho_ten: string;
    ngay_sinh?: string;
    gioi_tinh?: string;
    so_dien_thoai: string;
    dia_chi?: string;
    email?: string;
    cccd?: string;
    bao_hiem_y_te?: string;
    nguoi_lien_he_khan_cap?: string;
    sdt_lien_he_khan_cap?: string;
    quan_he_nguoi_lien_he?: string;
}

const BenhNhanLeTan = () => {
    const [danhSachBenhNhan, setDanhSachBenhNhan] = useState<BenhNhan[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBenhNhan, setSelectedBenhNhan] = useState<BenhNhan | null>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0
    });

    useEffect(() => {
        fetchDanhSachBenhNhan();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pagination.page, searchTerm]);

    const fetchDanhSachBenhNhan = async () => {
        try {
            setLoading(true);
            const response: any = await leTanApi.getBenhNhan({
                page: pagination.page,
                limit: pagination.limit,
                search: searchTerm || undefined
            });

            console.log('📡 Response:', response);

            if (response.success) {
                const benhNhanList = response.data.danhSach || [];
                console.log('📋 Danh sách bệnh nhân:', benhNhanList.length, 'bản ghi');

                const formattedList = benhNhanList.map((bn: any) => ({
                    id: bn.id,
                    ma_benh_nhan: bn.ma_benh_nhan,
                    ho_ten: bn.nguoiDung?.ho_ten || '',
                    ngay_sinh: bn.nguoiDung?.ngay_sinh || '',
                    gioi_tinh: bn.nguoiDung?.gioi_tinh || '',
                    so_dien_thoai: bn.nguoiDung?.so_dien_thoai || '',
                    dia_chi: bn.nguoiDung?.dia_chi || '',
                    email: bn.nguoiDung?.email || '',
                    cccd: bn.nguoiDung?.cccd || '',
                    bao_hiem_y_te: bn.bao_hiem_y_te || '',
                    nguoi_lien_he_khan_cap: bn.nguoi_lien_he_khan_cap || '',
                    sdt_lien_he_khan_cap: bn.sdt_lien_he_khan_cap || '',
                    quan_he_nguoi_lien_he: bn.quan_he_nguoi_lien_he || ''
                }));

                console.log('✅ Formatted list:', formattedList);

                setDanhSachBenhNhan(formattedList);
                setPagination(prev => ({
                    ...prev,
                    total: response.data.tongSo || 0,
                    totalPages: response.data.tongSoTrang || 0
                }));
            }
        } catch (error: any) {
            console.error('❌ Lỗi khi tải danh sách bệnh nhân:', error);
            toast.error(error.response?.data?.message || 'Không thể tải danh sách bệnh nhân');
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetail = (benhNhan: BenhNhan) => {
        setSelectedBenhNhan(benhNhan);
        setShowDetailModal(true);
    };

    // Backend đã xử lý tìm kiếm
    const filteredBenhNhan = danhSachBenhNhan;

    const formatDate = (dateString?: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN');
    };

    const calculateAge = (dateString?: string) => {
        if (!dateString) return '';
        const today = new Date();
        const birthDate = new Date(dateString);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Danh sách bệnh nhân</h1>
                    <p className="text-gray-600 mt-1">Quản lý thông tin bệnh nhân</p>
                </div>
            </div>

            {/* Search */}
            <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Tìm kiếm theo tên, mã bệnh nhân, số điện thoại hoặc CCCD..."
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setPagination(prev => ({ ...prev, page: 1 }));
                        }}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Danh sách bệnh nhân */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        <p className="text-gray-600 mt-2">Đang tải dữ liệu...</p>
                    </div>
                ) : filteredBenhNhan.length === 0 ? (
                    <div className="text-center py-12">
                        <User className="mx-auto text-gray-400 mb-3" size={48} />
                        <p className="text-gray-600">Không tìm thấy bệnh nhân nào</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Mã BN
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Họ tên
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Tuổi / Giới tính
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Số điện thoại
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        CCCD
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        BHYT
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredBenhNhan.map((bn) => (
                                    <tr key={bn.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm font-medium text-gray-900">{bn.ma_benh_nhan}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{bn.ho_ten}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">
                                                {bn.ngay_sinh ? `${calculateAge(bn.ngay_sinh)} tuổi` : 'N/A'} / {bn.gioi_tinh || 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{bn.so_dien_thoai}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-700">
                                                {bn.cccd ? `****${bn.cccd.slice(-4)}` : <span className="text-gray-400 italic">Chưa có</span>}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-700">
                                                {bn.bao_hiem_y_te ? (
                                                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
                                                        Có BHYT
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-400 italic">Không có</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => handleViewDetail(bn)}
                                                className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-900"
                                            >
                                                <Eye size={16} />
                                                Xem chi tiết
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {!loading && filteredBenhNhan.length > 0 && pagination.totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
                        <div className="text-sm text-gray-700">
                            Hiển thị {(pagination.page - 1) * pagination.limit + 1} -{' '}
                            {Math.min(pagination.page * pagination.limit, pagination.total)} trong tổng số{' '}
                            {pagination.total}
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                                disabled={pagination.page === 1}
                                className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                            >
                                ← Trước
                            </button>
                            <div className="flex items-center gap-2 px-4 py-2 bg-teal-50 border-2 border-teal-500 rounded-lg">
                                <span className="font-semibold text-teal-700">Trang</span>
                                <span className="font-bold text-teal-900 text-lg">{pagination.page}</span>
                                <span className="text-teal-600">/</span>
                                <span className="font-bold text-teal-900 text-lg">{pagination.totalPages}</span>
                            </div>
                            <button
                                onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                                disabled={pagination.page === pagination.totalPages}
                                className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
                            >
                                Sau →
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal chi tiết bệnh nhân */}
            {showDetailModal && selectedBenhNhan && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">Thông tin bệnh nhân</h2>
                                    <p className="text-sm text-gray-600 mt-1">Mã BN: {selectedBenhNhan.ma_benh_nhan}</p>
                                </div>
                                <button
                                    onClick={() => {
                                        setShowDetailModal(false);
                                        setSelectedBenhNhan(null);
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Thông tin cá nhân */}
                            <div className="bg-blue-50 rounded-lg p-4">
                                <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                    <User size={18} />
                                    Thông tin cá nhân
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600">Họ tên</p>
                                        <p className="font-medium">{selectedBenhNhan.ho_ten}</p>
                                    </div>
                                    {selectedBenhNhan.ngay_sinh && (
                                        <div>
                                            <p className="text-sm text-gray-600">Ngày sinh</p>
                                            <p className="font-medium">
                                                {formatDate(selectedBenhNhan.ngay_sinh)} ({calculateAge(selectedBenhNhan.ngay_sinh)} tuổi)
                                            </p>
                                        </div>
                                    )}
                                    <div>
                                        <p className="text-sm text-gray-600">Giới tính</p>
                                        <p className="font-medium">{selectedBenhNhan.gioi_tinh || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600 flex items-center gap-1">
                                            <Phone size={14} />
                                            Số điện thoại
                                        </p>
                                        <p className="font-medium">{selectedBenhNhan.so_dien_thoai}</p>
                                    </div>
                                    {selectedBenhNhan.cccd && (
                                        <div>
                                            <p className="text-sm text-gray-600">Số CCCD</p>
                                            <p className="font-medium text-blue-700">{selectedBenhNhan.cccd}</p>
                                        </div>
                                    )}
                                    {selectedBenhNhan.bao_hiem_y_te && (
                                        <div>
                                            <p className="text-sm text-gray-600">Mã BHYT</p>
                                            <p className="font-medium text-green-700">{selectedBenhNhan.bao_hiem_y_te}</p>
                                        </div>
                                    )}
                                    {selectedBenhNhan.email && (
                                        <div className="col-span-2">
                                            <p className="text-sm text-gray-600">Email</p>
                                            <p className="font-medium">{selectedBenhNhan.email}</p>
                                        </div>
                                    )}
                                    {selectedBenhNhan.dia_chi && (
                                        <div className="col-span-2">
                                            <p className="text-sm text-gray-600">Địa chỉ</p>
                                            <p className="font-medium">{selectedBenhNhan.dia_chi}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Thông tin người liên hệ khẩn cấp */}
                            {(selectedBenhNhan.nguoi_lien_he_khan_cap || selectedBenhNhan.sdt_lien_he_khan_cap) && (
                                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                        <Phone size={18} className="text-green-600" />
                                        Thông tin người liên hệ khẩn cấp
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        {selectedBenhNhan.nguoi_lien_he_khan_cap && (
                                            <div>
                                                <p className="text-sm text-gray-600">Họ tên người liên hệ</p>
                                                <p className="font-medium">{selectedBenhNhan.nguoi_lien_he_khan_cap}</p>
                                            </div>
                                        )}
                                        {selectedBenhNhan.sdt_lien_he_khan_cap && (
                                            <div>
                                                <p className="text-sm text-gray-600">Số điện thoại</p>
                                                <p className="font-medium">{selectedBenhNhan.sdt_lien_he_khan_cap}</p>
                                            </div>
                                        )}
                                        {selectedBenhNhan.quan_he_nguoi_lien_he && (
                                            <div className="col-span-2">
                                                <p className="text-sm text-gray-600">Quan hệ với bệnh nhân</p>
                                                <p className="font-medium">{selectedBenhNhan.quan_he_nguoi_lien_he}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Lưu ý */}
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                <p className="text-sm text-yellow-800">
                                    <strong>📋 Lưu ý:</strong> Lễ tân có quyền xem thông tin liên hệ và giấy tờ tùy thân của bệnh nhân
                                    để phục vụ công tác tiếp đón và xác nhận lịch khám. Vui lòng bảo mật thông tin.
                                </p>
                            </div>
                        </div>

                        <div className="p-6 border-t bg-gray-50">
                            <button
                                onClick={() => {
                                    setShowDetailModal(false);
                                    setSelectedBenhNhan(null);
                                }}
                                className="w-full px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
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

export default BenhNhanLeTan;
