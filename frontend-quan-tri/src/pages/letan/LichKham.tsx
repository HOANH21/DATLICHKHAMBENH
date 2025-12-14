import React, { useEffect, useState } from 'react';
import leTanApi, { LichKhamItem } from '../../api/leTanApi';
import taiKhamApi from '../../api/taiKhamApi';
import { toast } from 'react-toastify';
import {
    MagnifyingGlassIcon,
    CheckCircleIcon,
    XCircleIcon,
    FunnelIcon,
    ArrowPathIcon,
} from '@heroicons/react/24/outline';

const QuanLyLichKham: React.FC = () => {
    const [activeTab, setActiveTab] = useState<'lich-thuong' | 'lich-tai-kham'>('lich-thuong');
    const [loading, setLoading] = useState(false);
    const [danhSach, setDanhSach] = useState<LichKhamItem[]>([]);
    const [danhSachTaiKham, setDanhSachTaiKham] = useState<any[]>([]);
    const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
    });

    // Filters
    const [filters, setFilters] = useState({
        trang_thai: '',
        ngay_kham: '',
        ma_dat_lich: '',
        ten_benh_nhan: '',
        so_dien_thoai: '',
        loai_lich_kham: '',
    });

    const [showModal, setShowModal] = useState(false);
    const [selectedLich, setSelectedLich] = useState<LichKhamItem | null>(null);
    const [modalType, setModalType] = useState<'xac-nhan' | 'huy' | 'chi-tiet'>('xac-nhan');
    const [ghiChu, setGhiChu] = useState('');
    const [lyDoHuy, setLyDoHuy] = useState('');

    useEffect(() => {
        if (activeTab === 'lich-thuong') {
            fetchLichKham();
        } else {
            fetchLichTaiKham();
        }
    }, [activeTab, filters.trang_thai, filters.ngay_kham, filters.ma_dat_lich, filters.ten_benh_nhan, filters.so_dien_thoai]);

    // Effect riêng cho pagination
    useEffect(() => {
        if (pagination.page > 1) {
            if (activeTab === 'lich-thuong') {
                fetchLichKham();
            } else {
                fetchLichTaiKham();
            }
        }
    }, [pagination.page]);

    // Auto-refresh mỗi 30 giây để cập nhật lịch khám mới
    useEffect(() => {
        const interval = setInterval(() => {
            if (activeTab === 'lich-thuong') {
                fetchLichKham();
            } else {
                fetchLichTaiKham();
            }
        }, 30000); // 30 giây

        return () => clearInterval(interval);
    }, [activeTab, filters]);

    const fetchLichKham = async () => {
        try {
            setLoading(true);
            const response = await leTanApi.getLichKham({
                page: pagination.page,
                limit: pagination.limit,
                ...filters,
            });

            console.log('📊 Response từ API lễ tân:', response.data);

            if (response.data) {
                setDanhSach(response.data.danhSach || []);
                if (response.data.pagination) {
                    setPagination(response.data.pagination);
                }
                setLastUpdate(new Date());
            }
        } catch (error: any) {
            console.error('Lỗi khi tải danh sách:', error);
            toast.error(error.response?.data?.message || error.message || 'Lỗi khi tải danh sách lịch khám');
            setDanhSach([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchLichTaiKham = async () => {
        try {
            setLoading(true);
            const response = await taiKhamApi.layDanhSachLichTaiKham({
                page: pagination.page,
                limit: pagination.limit,
                trang_thai: filters.trang_thai,
                ngay_kham: filters.ngay_kham,
                ma_dat_lich: filters.ma_dat_lich,
                ten_benh_nhan: filters.ten_benh_nhan,
            });

            if (response.data) {
                setDanhSachTaiKham(response.data.danhSach || []);
                if (response.data.pagination) {
                    setPagination(response.data.pagination);
                }
                setLastUpdate(new Date());
            }
        } catch (error: any) {
            console.error('Lỗi khi tải danh sách tái khám:', error);
            toast.error(error.response?.data?.message || error.message || 'Lỗi khi tải danh sách lịch tái khám');
            setDanhSachTaiKham([]);
        } finally {
            setLoading(false);
        }
    };

    const handleXacNhan = async () => {
        if (!selectedLich) return;

        try {
            await leTanApi.xacNhanLichKham(selectedLich.id, { ghi_chu: ghiChu });
            toast.success('Xác nhận lịch khám thành công');
            setShowModal(false);
            setGhiChu('');
            fetchLichKham();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Lỗi khi xác nhận lịch khám');
        }
    };

    const handleHuy = async () => {
        if (!selectedLich || !lyDoHuy.trim()) {
            toast.warning('Vui lòng nhập lý do hủy');
            return;
        }

        try {
            await leTanApi.huyLichKham(selectedLich.id, { ly_do_huy: lyDoHuy });
            toast.success('Hủy lịch khám thành công');
            setShowModal(false);
            setLyDoHuy('');
            fetchLichKham();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Lỗi khi hủy lịch khám');
        }
    };

    const openModal = (lich: LichKhamItem, type: 'xac-nhan' | 'huy') => {
        setSelectedLich(lich);
        setModalType(type);
        setShowModal(true);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Chờ xác nhận':
                return 'bg-yellow-100 text-yellow-800';
            case 'Đã xác nhận':
                return 'bg-green-100 text-green-800';
            case 'Đang khám':
                return 'bg-blue-100 text-blue-800';
            case 'Hoàn thành':
            case 'Đã hoàn thành':
                return 'bg-purple-100 text-purple-800';
            case 'Đã hủy':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Quản lý lịch khám</h1>
                    <p className="text-gray-600 mt-2">
                        Duyệt và xác nhận lịch khám
                        <span className="ml-3 text-sm text-gray-500">
                            Cập nhật lần cuối: {lastUpdate.toLocaleTimeString('vi-VN')}
                        </span>
                    </p>
                </div>
                <button
                    onClick={() => activeTab === 'lich-thuong' ? fetchLichKham() : fetchLichTaiKham()}
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <ArrowPathIcon className={`h-5 w-5 ${loading ? 'animate-spin' : ''}`} />
                    {loading ? 'Đang tải...' : 'Làm mới'}
                </button>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-sm mb-6">
                <div className="flex border-b">
                    <button
                        onClick={() => {
                            setActiveTab('lich-thuong');
                            setPagination({ ...pagination, page: 1 });
                        }}
                        className={`flex-1 px-6 py-4 text-center font-semibold transition-colors ${activeTab === 'lich-thuong'
                            ? 'border-b-2 border-blue-600 text-blue-600'
                            : 'text-gray-600 hover:text-gray-800'
                            }`}
                    >
                        📅 Lịch khám thường
                    </button>
                    <button
                        onClick={() => {
                            setActiveTab('lich-tai-kham');
                            setPagination({ ...pagination, page: 1 });
                        }}
                        className={`flex-1 px-6 py-4 text-center font-semibold transition-colors ${activeTab === 'lich-tai-kham'
                            ? 'border-b-2 border-blue-600 text-blue-600'
                            : 'text-gray-600 hover:text-gray-800'
                            }`}
                    >
                        🔄 Lịch tái khám
                        {danhSachTaiKham.filter(l => l.trang_thai === 'Chờ xác nhận').length > 0 && (
                            <span className="ml-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                                {danhSachTaiKham.filter(l => l.trang_thai === 'Chờ xác nhận').length}
                            </span>
                        )}
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6 mb-6">
                <div className="flex items-center gap-2 mb-4">
                    <FunnelIcon className="h-5 w-5 text-gray-500" />
                    <h2 className="text-lg font-semibold text-gray-900">Bộ lọc</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Trạng thái
                        </label>
                        <select
                            value={filters.trang_thai}
                            onChange={(e) => setFilters({ ...filters, trang_thai: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Tất cả</option>
                            <option value="Chờ xác nhận">Chờ xác nhận</option>
                            <option value="Đã xác nhận">Đã xác nhận</option>
                            <option value="Đang khám">Đang khám</option>
                            <option value="Hoàn thành">Hoàn thành</option>
                            <option value="Đã hủy">Đã hủy</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Loại khám
                        </label>
                        <select
                            value={filters.loai_lich_kham}
                            onChange={(e) => setFilters({ ...filters, loai_lich_kham: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Tất cả</option>
                            <option value="Khám thường">Khám thường</option>
                            <option value="Khám định kỳ">Khám định kỳ</option>
                            <option value="Khám xin việc">Khám xin việc</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Ngày khám
                        </label>
                        <input
                            type="date"
                            value={filters.ngay_kham}
                            onChange={(e) => setFilters({ ...filters, ngay_kham: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Mã đặt lịch
                        </label>
                        <input
                            type="text"
                            placeholder="DL-202501-000001"
                            value={filters.ma_dat_lich}
                            onChange={(e) => setFilters({ ...filters, ma_dat_lich: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tên bệnh nhân
                        </label>
                        <input
                            type="text"
                            placeholder="Nguyễn Văn A"
                            value={filters.ten_benh_nhan}
                            onChange={(e) => setFilters({ ...filters, ten_benh_nhan: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Số điện thoại
                        </label>
                        <input
                            type="text"
                            placeholder="0123456789"
                            value={filters.so_dien_thoai}
                            onChange={(e) => setFilters({ ...filters, so_dien_thoai: e.target.value })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="mt-4 flex gap-2">
                    <button
                        onClick={() => fetchLichKham()}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
                    >
                        <MagnifyingGlassIcon className="h-5 w-5" />
                        Tìm kiếm
                    </button>
                    <button
                        onClick={() => {
                            setFilters({
                                trang_thai: '',
                                ngay_kham: '',
                                ma_dat_lich: '',
                                ten_benh_nhan: '',
                                so_dien_thoai: '',
                                loai_lich_kham: '',
                            });
                        }}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                    >
                        Xóa bộ lọc
                    </button>
                </div>
            </div>

            {/* Danh sách lịch khám */}
            <div className="bg-white rounded-lg shadow">
                <div className="overflow-x-auto">
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        </div>
                    ) : activeTab === 'lich-thuong' ? (
                        // Bảng lịch khám thường
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Mã đặt lịch
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Bệnh nhân & Liên hệ
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Bác sĩ
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Ngày/Giờ khám
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Loại khám
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Trạng thái
                                    </th>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {danhSach.length > 0 ? (
                                    danhSach.map((lich) => {
                                        const lyDoLower = (lich.ly_do_kham || '').toLowerCase();

                                        const resolvedLoaiKham =
                                            lich.loai_lich_kham ||
                                            (lich.khamXinViec ? 'Khám xin việc' : null) ||
                                            (lich.khamDinhKy ? 'Khám định kỳ' : null) ||
                                            (lyDoLower.includes('xin việc') || lyDoLower.includes('xin viec')
                                                ? 'Khám xin việc'
                                                : lyDoLower.includes('định kỳ') || lyDoLower.includes('dinh ky')
                                                    ? 'Khám định kỳ'
                                                    : null);

                                        const loaiKhamBadgeClass = resolvedLoaiKham === 'Khám định kỳ'
                                            ? 'bg-blue-100 text-blue-800'
                                            : resolvedLoaiKham === 'Khám xin việc'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-gray-100 text-gray-800';

                                        return (
                                            <tr key={lich.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-blue-600">
                                                    {lich.ma_dat_lich}
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="text-sm">
                                                        <div className="font-medium text-gray-900">
                                                            {lich.benh_nhan_ho_ten || lich.benhNhan?.nguoiDung?.ho_ten}
                                                            {lich.nguoi_than_quan_he && (
                                                                <span className="ml-2 px-2 py-0.5 text-xs rounded bg-purple-100 text-purple-700">
                                                                    {lich.nguoi_than_quan_he}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <div className="text-xs text-gray-500">
                                                            📞 {lich.benh_nhan_so_dien_thoai || lich.benhNhan?.nguoiDung?.so_dien_thoai}
                                                        </div>
                                                        {lich.benhNhan?.nguoi_lien_he_khan_cap && (
                                                            <div className="text-xs text-red-600 mt-1">
                                                                🚨 {lich.benhNhan.nguoi_lien_he_khan_cap} ({lich.benhNhan.sdt_lien_he_khan_cap})
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3">
                                                    <div className="text-sm text-gray-900">
                                                        {lich.bacSi?.nguoiDung?.ho_ten}
                                                    </div>
                                                    <div className="text-xs text-gray-500">
                                                        {lich.chuyenKhoa?.ten_chuyen_khoa}
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    <div className="text-sm text-gray-900">📅 {lich.ngay_kham}</div>
                                                    <div className="text-xs text-gray-500">🕐 {lich.gio_kham}</div>
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    <div className="flex items-center gap-1">
                                                        <span className={`px-2 py-1 text-xs font-semibold rounded ${loaiKhamBadgeClass}`}>
                                                            {resolvedLoaiKham || 'Khám thường'}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap">
                                                    <span
                                                        className={`px-2 py-1 text-xs font-semibold rounded ${getStatusColor(lich.trang_thai)}`}
                                                    >
                                                        {lich.trang_thai}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-3 whitespace-nowrap text-sm">
                                                    {lich.trang_thai === 'Chờ xác nhận' ? (
                                                        <div className="flex gap-2">
                                                            <button
                                                                onClick={() => openModal(lich, 'xac-nhan')}
                                                                className="text-green-600 hover:text-green-900 flex items-center gap-1"
                                                                title="Xác nhận"
                                                            >
                                                                <CheckCircleIcon className="h-5 w-5" />
                                                            </button>
                                                            <button
                                                                onClick={() => openModal(lich, 'huy')}
                                                                className="text-red-600 hover:text-red-900 flex items-center gap-1"
                                                                title="Hủy"
                                                            >
                                                                <XCircleIcon className="h-5 w-5" />
                                                            </button>
                                                        </div>
                                                    ) : lich.trang_thai === 'Đã hủy' ? (
                                                        <span className="text-xs text-gray-400 italic">Đã hủy</span>
                                                    ) : lich.trang_thai === 'Đã xác nhận' ? (
                                                        <span className="text-xs text-green-600">✓ Đã xác nhận</span>
                                                    ) : (
                                                        <span className="text-xs text-gray-500">{lich.trang_thai}</span>
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-8 text-center text-sm text-gray-500">
                                            Không tìm thấy lịch khám nào
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    ) : (
                        // Bảng lịch TÁI KHÁM - KHÁC với lịch thường
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-blue-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Mã đặt lịch
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Bệnh nhân
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Bác sĩ
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Ngày/Giờ khám
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Lý do khám
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Trạng thái
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {danhSachTaiKham.length > 0 ? (
                                    danhSachTaiKham.map((lich) => (
                                        <tr key={lich.id} className="hover:bg-blue-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm font-medium text-gray-900">
                                                        {lich.ma_dat_lich}
                                                    </span>
                                                    <span className="px-2 py-1 text-xs font-semibold bg-blue-100 text-blue-800 rounded-full">
                                                        🔄 TÁI KHÁM
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {lich.benhNhan?.nguoiDung?.ho_ten || 'N/A'}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {lich.benhNhan?.nguoiDung?.so_dien_thoai || 'N/A'}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">
                                                    {lich.bacSi?.nguoiDung?.ho_ten || 'N/A'}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    {lich.chuyenKhoa?.ten_chuyen_khoa || 'Tím Mạch'}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{lich.ngay_kham}</div>
                                                <div className="text-sm text-gray-500">{lich.gio_kham}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm text-gray-900 max-w-xs">
                                                    <div className="font-semibold text-blue-700">
                                                        {lich.ly_do_kham}
                                                    </div>
                                                    {lich.deXuat?.ly_do_tai_kham && (
                                                        <div className="text-xs text-gray-600 mt-1">
                                                            Đề xuất: {lich.deXuat.ly_do_tai_kham}
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span
                                                    className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                                                        lich.trang_thai
                                                    )}`}
                                                >
                                                    {lich.trang_thai}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                {lich.trang_thai === 'Chờ xác nhận' ? (
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => openModal(lich, 'xac-nhan')}
                                                            className="text-green-600 hover:text-green-900 flex items-center gap-1"
                                                            title="Xác nhận lịch tái khám"
                                                        >
                                                            <CheckCircleIcon className="h-5 w-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => openModal(lich, 'huy')}
                                                            className="text-red-600 hover:text-red-900 flex items-center gap-1"
                                                            title="Hủy"
                                                        >
                                                            <XCircleIcon className="h-5 w-5" />
                                                        </button>
                                                    </div>
                                                ) : lich.trang_thai === 'Đã hủy' ? (
                                                    <span className="text-xs text-gray-400 italic">Đã hủy</span>
                                                ) : lich.trang_thai === 'Đã xác nhận' ? (
                                                    <span className="text-xs text-green-600">✓ Đã xác nhận</span>
                                                ) : (
                                                    <span className="text-xs text-gray-500">{lich.trang_thai}</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-8 text-center text-sm text-gray-500">
                                            Không có lịch tái khám nào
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

            {/* Modal Xác nhận/Hủy/Chi tiết */}
            {showModal && selectedLich && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className={`bg-white rounded-lg p-6 ${modalType === 'chi-tiet' ? 'max-w-2xl' : 'max-w-md'} w-full mx-4 max-h-[90vh] overflow-y-auto`}>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                            {modalType === 'xac-nhan' ? 'Xác nhận lịch khám' :
                                modalType === 'huy' ? 'Hủy lịch khám' :
                                    'Chi tiết lịch khám'}
                        </h3>

                        {modalType === 'chi-tiet' ? (
                            // Modal chi tiết khám định kỳ / khám xin việc
                            <div className="space-y-6">
                                {/* Thông tin cơ bản */}
                                <div className="border-b pb-4">
                                    <h4 className="font-semibold text-gray-800 mb-3">Thông tin chung</h4>
                                    <div className="grid grid-cols-2 gap-3 text-sm">
                                        <div><span className="text-gray-600">Mã đặt lịch:</span> <span className="font-medium">{selectedLich.ma_dat_lich}</span></div>
                                        <div><span className="text-gray-600">Loại khám:</span> <span className="font-medium">{selectedLich.loai_lich_kham}</span></div>
                                        <div><span className="text-gray-600">Bệnh nhân:</span> <span className="font-medium">{selectedLich.benh_nhan_ho_ten || selectedLich.benhNhan.nguoiDung.ho_ten}</span></div>
                                        <div><span className="text-gray-600">Thời gian:</span> <span className="font-medium">{selectedLich.ngay_kham} - {selectedLich.gio_kham}</span></div>
                                    </div>
                                </div>

                                {/* Chi tiết khám định kỳ */}
                                {selectedLich.khamDinhKy && (
                                    <div className="bg-blue-50 rounded-lg p-4">
                                        <h4 className="font-semibold text-blue-800 mb-3 flex items-center gap-2">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                                            </svg>
                                            Thông tin khám định kỳ
                                        </h4>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Loại khám định kỳ:</span>
                                                <span className="font-medium text-gray-900">{selectedLich.khamDinhKy.loai_kham_dinh_ky}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Chu kỳ khám:</span>
                                                <span className="font-medium text-gray-900">{selectedLich.khamDinhKy.chu_ky} tháng</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Ngày bắt đầu:</span>
                                                <span className="font-medium text-gray-900">{selectedLich.khamDinhKy.ngay_bat_dau}</span>
                                            </div>
                                            {selectedLich.khamDinhKy.ngay_kham_tiep_theo && (
                                                <div className="flex justify-between">
                                                    <span className="text-gray-700">Lịch khám tiếp theo:</span>
                                                    <span className="font-medium text-gray-900">{selectedLich.khamDinhKy.ngay_kham_tiep_theo}</span>
                                                </div>
                                            )}
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-700">Trạng thái:</span>
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedLich.khamDinhKy.trang_thai === 'Đang hoạt động' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'
                                                    }`}>
                                                    {selectedLich.khamDinhKy.trang_thai}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Chi tiết khám xin việc */}
                                {selectedLich.khamXinViec && (
                                    <div className="bg-green-50 rounded-lg p-4">
                                        <h4 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                                                <path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z" />
                                            </svg>
                                            Thông tin khám xin việc
                                        </h4>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Công ty tuyển dụng:</span>
                                                <span className="font-medium text-gray-900">{selectedLich.khamXinViec.cong_ty_tuyen_dung}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Vị trí ứng tuyển:</span>
                                                <span className="font-medium text-gray-900">{selectedLich.khamXinViec.vi_tri_ung_tuyen}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-700">Loại khám:</span>
                                                <span className="font-medium text-gray-900">{selectedLich.loai_lich_kham || selectedLich.khamXinViec.loai_kham}</span>
                                            </div>
                                            {selectedLich.khamXinViec.ket_qua_kham && (
                                                <div className="flex justify-between items-center">
                                                    <span className="text-gray-700">Kết quả khám:</span>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${selectedLich.khamXinViec.ket_qua_kham === 'Đạt' ? 'bg-green-100 text-green-800' :
                                                        selectedLich.khamXinViec.ket_qua_kham === 'Không đạt' ? 'bg-red-100 text-red-800' :
                                                            'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                        {selectedLich.khamXinViec.ket_qua_kham}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                <div className="flex justify-end">
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                                    >
                                        Đóng
                                    </button>
                                </div>
                            </div>
                        ) : (
                            // Modal xác nhận / hủy (code cũ)
                            <>
                                <div className="mb-4">
                                    <p className="text-sm text-gray-600 mb-2">
                                        <strong>Mã:</strong> {selectedLich.ma_dat_lich}
                                    </p>
                                    <p className="text-sm text-gray-600 mb-2">
                                        <strong>Bệnh nhân:</strong> {selectedLich.benh_nhan_ho_ten || selectedLich.benhNhan.nguoiDung.ho_ten}
                                        {selectedLich.nguoi_than_quan_he && (
                                            <span className="ml-2 px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-700">
                                                {selectedLich.nguoi_than_quan_he}
                                            </span>
                                        )}
                                    </p>
                                    {selectedLich.nguoi_than_quan_he && selectedLich.benhNhan?.nguoiDung && (
                                        <p className="text-xs text-gray-500 mb-2">
                                            Người đăng ký: {selectedLich.benhNhan.nguoiDung.ho_ten}
                                        </p>
                                    )}
                                    <p className="text-sm text-gray-600 mb-2">
                                        <strong>Thời gian:</strong> {selectedLich.ngay_kham} - {selectedLich.gio_kham}
                                    </p>
                                </div>

                                {modalType === 'xac-nhan' ? (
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
                                ) : (
                                    <div className="mb-4">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Lý do hủy <span className="text-red-500">*</span>
                                        </label>
                                        <textarea
                                            value={lyDoHuy}
                                            onChange={(e) => setLyDoHuy(e.target.value)}
                                            rows={3}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                            placeholder="Nhập lý do hủy..."
                                            required
                                        />
                                    </div>
                                )}

                                <div className="flex gap-2 justify-end">
                                    <button
                                        onClick={() => {
                                            setShowModal(false);
                                            setGhiChu('');
                                            setLyDoHuy('');
                                        }}
                                        className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                    >
                                        Đóng
                                    </button>
                                    <button
                                        onClick={modalType === 'xac-nhan' ? handleXacNhan : handleHuy}
                                        className={`px-4 py-2 text-white rounded-lg ${modalType === 'xac-nhan'
                                            ? 'bg-green-600 hover:bg-green-700'
                                            : 'bg-red-600 hover:bg-red-700'
                                            }`}
                                    >
                                        {modalType === 'xac-nhan' ? 'Xác nhận' : 'Hủy lịch'}
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuanLyLichKham;
