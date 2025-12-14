import React, { useEffect, useState } from 'react';
import leTanApi, { HoaDon } from '../../api/leTanApi';
import { toast } from 'react-toastify';
import {
    MagnifyingGlassIcon,
    DocumentTextIcon,
    CheckCircleIcon,
    FunnelIcon,
} from '@heroicons/react/24/outline';

const QuanLyHoaDon: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [danhSach, setDanhSach] = useState<HoaDon[]>([]);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
    });

    const [filters, setFilters] = useState({
        trang_thai: '',
        ma_hoa_don: '',
        ten_benh_nhan: '',
        tu_ngay: '',
        den_ngay: '',
    });

    const [showDetailModal, setShowDetailModal] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [selectedHoaDon, setSelectedHoaDon] = useState<HoaDon | null>(null);
    const [phuongThucThanhToan, setPhuongThucThanhToan] = useState('Tiền mặt');
    const [ghiChu, setGhiChu] = useState('');
    const [soTienThanhToan, setSoTienThanhToan] = useState<string>('200000'); // Giá mặc định 200k

    useEffect(() => {
        fetchHoaDon();
    }, [pagination.page, filters]);

    const fetchHoaDon = async () => {
        try {
            setLoading(true);
            const response = await leTanApi.getHoaDon({
                page: pagination.page,
                limit: pagination.limit,
                ...filters,
            });

            setDanhSach(response.data.danhSach);
            setPagination(response.data.pagination);
        } catch (error: any) {
            toast.error(error.response?.data?.message || error.message || 'Lỗi khi tải danh sách hóa đơn');
        } finally {
            setLoading(false);
        }
    };

    const handleXemChiTiet = async (hoaDon: HoaDon) => {
        try {
            const response = await leTanApi.getChiTietHoaDon(hoaDon.id);
            setSelectedHoaDon(response.data);
            setShowDetailModal(true);
        } catch (error: any) {
            toast.error(error.response?.data?.message || error.message || 'Lỗi khi tải chi tiết hóa đơn');
        }
    };

    const handleXacNhanThanhToan = async () => {
        if (!selectedHoaDon) return;

        try {
            await leTanApi.xacNhanThanhToan(selectedHoaDon.id, {
                phuong_thuc_thanh_toan: phuongThucThanhToan,
                ghi_chu: ghiChu,
            });
            toast.success('Xác nhận thanh toán thành công');
            setShowPaymentModal(false);
            setGhiChu('');
            fetchHoaDon();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Lỗi khi xác nhận thanh toán');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Chưa thanh toán':
                return 'bg-yellow-100 text-yellow-800';
            case 'Đã thanh toán':
                return 'bg-green-100 text-green-800';
            case 'Đã hoàn tiền':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Quản lý hóa đơn</h1>
                <p className="text-gray-600 mt-2">Xem và xử lý hóa đơn thanh toán</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <div className="flex items-center gap-2 mb-4">
                    <FunnelIcon className="h-5 w-5 text-gray-500" />
                    <h2 className="text-lg font-semibold text-gray-900">Bộ lọc</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Trạng thái</label>
                        <select
                            value={filters.trang_thai}
                            onChange={(e) => setFilters({ ...filters, trang_thai: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Tất cả</option>
                            <option value="Chưa thanh toán">Chưa thanh toán</option>
                            <option value="Đã thanh toán">Đã thanh toán</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Mã hóa đơn</label>
                        <input
                            type="text"
                            placeholder="HD-202501-000001"
                            value={filters.ma_hoa_don}
                            onChange={(e) => setFilters({ ...filters, ma_hoa_don: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Tên bệnh nhân</label>
                        <input
                            type="text"
                            placeholder="Nguyễn Văn A"
                            value={filters.ten_benh_nhan}
                            onChange={(e) => setFilters({ ...filters, ten_benh_nhan: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Từ ngày</label>
                        <input
                            type="date"
                            value={filters.tu_ngay}
                            onChange={(e) => setFilters({ ...filters, tu_ngay: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Đến ngày</label>
                        <input
                            type="date"
                            value={filters.den_ngay}
                            onChange={(e) => setFilters({ ...filters, den_ngay: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="mt-4 flex gap-2">
                    <button
                        onClick={() => fetchHoaDon()}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
                    >
                        <MagnifyingGlassIcon className="h-5 w-5" />
                        Tìm kiếm
                    </button>
                    <button
                        onClick={() => {
                            setFilters({
                                trang_thai: '',
                                ma_hoa_don: '',
                                ten_benh_nhan: '',
                                tu_ngay: '',
                                den_ngay: '',
                            });
                        }}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                    >
                        Xóa bộ lọc
                    </button>
                </div>
            </div>

            {/* Danh sách hóa đơn */}
            <div className="bg-white rounded-lg shadow">
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        </div>
                    ) : (
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Mã hóa đơn
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Bệnh nhân
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Tổng tiền
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Phương thức
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Trạng thái
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Ngày tạo
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {danhSach.length > 0 ? (
                                    danhSach.map((hoaDon) => (
                                        <tr key={hoaDon.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                {hoaDon.ma_thanh_toan || hoaDon.ma_hoa_don}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {hoaDon.benhNhan?.nguoiDung?.ho_ten || 'N/A'}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {hoaDon.benhNhan?.nguoiDung?.so_dien_thoai || 'N/A'}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                                {parseFloat(hoaDon.thanh_tien).toLocaleString('vi-VN')} ₫
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {hoaDon.phuong_thuc_thanh_toan}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span
                                                    className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                                                        hoaDon.trang_thai
                                                    )}`}
                                                >
                                                    {hoaDon.trang_thai}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                {new Date(hoaDon.ngay_tao).toLocaleDateString('vi-VN')}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleXemChiTiet(hoaDon)}
                                                        className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                                                        title="Xem chi tiết"
                                                    >
                                                        <DocumentTextIcon className="h-5 w-5" />
                                                    </button>
                                                    {hoaDon.trang_thai === 'Chưa thanh toán' && (
                                                        <button
                                                            onClick={async () => {
                                                                try {
                                                                    const response = await leTanApi.getChiTietHoaDon(hoaDon.id);
                                                                    const chiTiet = response.data;
                                                                    setSelectedHoaDon(chiTiet);

                                                                    // Tự động lấy giá từ thanh_tien hoặc mặc định 200k
                                                                    const giaHoaDon = parseFloat(chiTiet.thanh_tien || chiTiet.tong_tien || '200000');
                                                                    setSoTienThanhToan(giaHoaDon > 0 ? giaHoaDon.toString() : '200000');

                                                                    setShowPaymentModal(true);
                                                                } catch (error: any) {
                                                                    toast.error('Không thể tải chi tiết hóa đơn');
                                                                }
                                                            }}
                                                            className="text-green-600 hover:text-green-900 flex items-center gap-1"
                                                            title="Thanh toán"
                                                        >
                                                            <CheckCircleIcon className="h-5 w-5" />
                                                        </button>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-8 text-center text-sm text-gray-500">
                                            Không tìm thấy hóa đơn nào
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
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

            {/* Modal Chi tiết hóa đơn */}
            {showDetailModal && selectedHoaDon && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Chi tiết hóa đơn</h3>

                        <div className="border-b pb-4 mb-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-600">Mã hóa đơn</p>
                                    <p className="text-base font-semibold">{selectedHoaDon.ma_thanh_toan || selectedHoaDon.ma_hoa_don}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Bệnh nhân</p>
                                    <p className="text-base font-semibold">
                                        {selectedHoaDon.benhNhan?.nguoiDung?.ho_ten || 'N/A'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Trạng thái</p>
                                    <span
                                        className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                                            selectedHoaDon.trang_thai
                                        )}`}
                                    >
                                        {selectedHoaDon.trang_thai}
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Phương thức thanh toán</p>
                                    <p className="text-base font-semibold">{selectedHoaDon.phuong_thuc_thanh_toan}</p>
                                </div>
                            </div>
                        </div>

                        <div className="mb-4">
                            <h4 className="text-base font-semibold mb-2">Chi tiết dịch vụ</h4>
                            <table className="min-w-full">
                                <thead>
                                    <tr className="border-b">
                                        <th className="text-left py-2 text-sm font-medium text-gray-700">Dịch vụ</th>
                                        <th className="text-right py-2 text-sm font-medium text-gray-700">Thành tiền</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {selectedHoaDon.tien_kham && parseFloat(selectedHoaDon.tien_kham) > 0 && (
                                        <tr className="border-b">
                                            <td className="py-2 text-sm">Tiền khám</td>
                                            <td className="text-right py-2 text-sm font-semibold">
                                                {parseFloat(selectedHoaDon.tien_kham).toLocaleString('vi-VN')} ₫
                                            </td>
                                        </tr>
                                    )}
                                    {selectedHoaDon.tien_thuoc && parseFloat(selectedHoaDon.tien_thuoc) > 0 && (
                                        <tr className="border-b">
                                            <td className="py-2 text-sm">Tiền thuốc</td>
                                            <td className="text-right py-2 text-sm font-semibold">
                                                {parseFloat(selectedHoaDon.tien_thuoc).toLocaleString('vi-VN')} ₫
                                            </td>
                                        </tr>
                                    )}
                                    {selectedHoaDon.tien_dich_vu && parseFloat(selectedHoaDon.tien_dich_vu) > 0 && (
                                        <tr className="border-b">
                                            <td className="py-2 text-sm">Tiền dịch vụ</td>
                                            <td className="text-right py-2 text-sm font-semibold">
                                                {parseFloat(selectedHoaDon.tien_dich_vu).toLocaleString('vi-VN')} ₫
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                                <tfoot>
                                    <tr className="font-semibold">
                                        <td colSpan={3} className="text-right py-2">
                                            Tổng tiền:
                                        </td>
                                        <td className="text-right py-2">
                                            {(parseFloat(selectedHoaDon.tong_tien) || 0).toLocaleString('vi-VN')} ₫
                                        </td>
                                    </tr>
                                    {parseFloat(selectedHoaDon.giam_gia || '0') > 0 && (
                                        <tr className="text-red-600">
                                            <td colSpan={3} className="text-right py-2">
                                                Giảm giá:
                                            </td>
                                            <td className="text-right py-2">
                                                -{(parseFloat(selectedHoaDon.giam_gia) || 0).toLocaleString('vi-VN')} ₫
                                            </td>
                                        </tr>
                                    )}
                                    <tr className="text-lg font-bold">
                                        <td colSpan={3} className="text-right py-2">
                                            {selectedHoaDon.trang_thai === 'Đã thanh toán' ? 'Khách đã trả:' : 'Thành tiền:'}
                                        </td>
                                        <td className="text-right py-2 text-blue-600">
                                            {selectedHoaDon.trang_thai === 'Đã thanh toán'
                                                ? (parseFloat(selectedHoaDon.benh_nhan_tra) || 0).toLocaleString('vi-VN')
                                                : (parseFloat(selectedHoaDon.thanh_tien) || 0).toLocaleString('vi-VN')
                                            } ₫
                                        </td>
                                    </tr>
                                </tfoot>
                            </table>
                        </div>

                        <div className="flex justify-end">
                            <button
                                onClick={() => setShowDetailModal(false)}
                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Thanh toán */}
            {showPaymentModal && selectedHoaDon && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Xác nhận thanh toán</h3>

                        <div className="mb-4">
                            <p className="text-sm text-gray-600 mb-2">
                                <strong>Mã hóa đơn:</strong> {selectedHoaDon.ma_thanh_toan || selectedHoaDon.ma_hoa_don}
                            </p>
                            <p className="text-sm text-gray-600 mb-2">
                                <strong>Bệnh nhân:</strong> {selectedHoaDon.benhNhan?.nguoiDung?.ho_ten || 'N/A'}
                            </p>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Số tiền thanh toán <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                value={soTienThanhToan}
                                onChange={(e) => setSoTienThanhToan(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                placeholder="Nhập số tiền (VNĐ)"
                                min="0"
                                step="1000"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Số tiền hiển thị: <span className="font-semibold text-blue-600">
                                    {parseInt(soTienThanhToan || '0').toLocaleString('vi-VN')} ₫
                                </span>
                            </p>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Phương thức thanh toán
                            </label>
                            <select
                                value={phuongThucThanhToan}
                                onChange={(e) => setPhuongThucThanhToan(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="Tiền mặt">Tiền mặt</option>
                                <option value="Chuyển khoản">Chuyển khoản</option>
                                <option value="Thẻ">Thẻ</option>
                                <option value="BHYT">BHYT</option>
                            </select>
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Ghi chú (tùy chọn)
                            </label>
                            <textarea
                                value={ghiChu}
                                onChange={(e) => setGhiChu(e.target.value)}
                                rows={3}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                placeholder="Nhập ghi chú..."
                            />
                        </div>

                        <div className="flex gap-2 justify-end">
                            <button
                                onClick={() => {
                                    setShowPaymentModal(false);
                                    setGhiChu('');
                                    setPhuongThucThanhToan('Tiền mặt');
                                }}
                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleXacNhanThanhToan}
                                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                            >
                                Xác nhận thanh toán
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuanLyHoaDon;
