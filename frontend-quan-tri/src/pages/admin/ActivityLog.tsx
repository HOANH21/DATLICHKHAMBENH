import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
    FileText, Search, Filter, RefreshCw, Calendar, User, Activity,
    Eye, Download, Trash2, AlertCircle
} from 'lucide-react';

interface LogEntry {
    id: number;
    nguoi_dung_id: number;
    nguoi_dung?: {
        ho_ten: string;
        email: string;
    };
    hanh_dong: string;
    mo_ta: string;
    ip_address?: string;
    user_agent?: string;
    created_at: string;
}

const AdminActivityLog = () => {
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    const [pagination, setPagination] = useState({
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0
    });

    const [filters, setFilters] = useState({
        keyword: '',
        hanh_dong: '',
        tu_ngay: '',
        den_ngay: '',
        nguoi_dung_id: ''
    });

    // Mock data - trong thực tế sẽ call API
    const mockLogs: LogEntry[] = [
        {
            id: 1,
            nguoi_dung_id: 1,
            nguoi_dung: { ho_ten: 'Administrator', email: 'admin@binhduong.vn' },
            hanh_dong: 'Đăng nhập',
            mo_ta: 'Đăng nhập vào hệ thống thành công',
            ip_address: '192.168.1.1',
            user_agent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
            created_at: new Date().toISOString()
        },
        {
            id: 2,
            nguoi_dung_id: 1,
            nguoi_dung: { ho_ten: 'Administrator', email: 'admin@binhduong.vn' },
            hanh_dong: 'Tạo người dùng',
            mo_ta: 'Tạo người dùng mới: Nguyễn Văn A',
            ip_address: '192.168.1.1',
            created_at: new Date(Date.now() - 3600000).toISOString()
        },
        {
            id: 3,
            nguoi_dung_id: 2,
            nguoi_dung: { ho_ten: 'Bác sĩ Nguyễn Thị Hương', email: 'huong.nguyen@binhduong.vn' },
            hanh_dong: 'Cập nhật hồ sơ',
            mo_ta: 'Cập nhật hồ sơ bệnh án cho bệnh nhân #123',
            ip_address: '192.168.1.5',
            created_at: new Date(Date.now() - 7200000).toISOString()
        },
        {
            id: 4,
            nguoi_dung_id: 1,
            nguoi_dung: { ho_ten: 'Administrator', email: 'admin@binhduong.vn' },
            hanh_dong: 'Xóa dữ liệu',
            mo_ta: 'Xóa người dùng: Trần Văn B (ID: 15)',
            ip_address: '192.168.1.1',
            created_at: new Date(Date.now() - 10800000).toISOString()
        },
        {
            id: 5,
            nguoi_dung_id: 3,
            nguoi_dung: { ho_ten: 'Lê Tân Mai', email: 'mai.le@binhduong.vn' },
            hanh_dong: 'Thanh toán',
            mo_ta: 'Xác nhận thanh toán cho lịch khám #456',
            ip_address: '192.168.1.10',
            created_at: new Date(Date.now() - 14400000).toISOString()
        }
    ];

    useEffect(() => {
        loadLogs();
    }, [pagination.page]);

    useEffect(() => {
        if (pagination.page === 1) {
            loadLogs();
        } else {
            setPagination(prev => ({ ...prev, page: 1 }));
        }
    }, [filters]);

    const loadLogs = async () => {
        try {
            setLoading(true);
            // TODO: Call API thật
            // const response = await lichSuApi.layDanhSach({ ...filters, ...pagination });

            // Mock data
            await new Promise(resolve => setTimeout(resolve, 500));
            setLogs(mockLogs);
            setPagination(prev => ({
                ...prev,
                total: mockLogs.length,
                totalPages: Math.ceil(mockLogs.length / prev.limit)
            }));
        } catch (error: any) {
            toast.error('Lỗi khi tải nhật ký hoạt động');
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetail = (log: LogEntry) => {
        setSelectedLog(log);
        setShowDetailModal(true);
    };

    const handleExport = () => {
        toast.info('Chức năng xuất báo cáo đang được phát triển');
    };

    const handleClearOldLogs = () => {
        if (window.confirm('Bạn có chắc muốn xóa các log cũ (> 30 ngày)?')) {
            toast.info('Chức năng xóa log cũ đang được phát triển');
        }
    };

    const getActionColor = (action: string) => {
        switch (action) {
            case 'Đăng nhập':
                return 'bg-blue-100 text-blue-800';
            case 'Tạo người dùng':
            case 'Tạo dữ liệu':
                return 'bg-green-100 text-green-800';
            case 'Cập nhật hồ sơ':
            case 'Cập nhật dữ liệu':
                return 'bg-yellow-100 text-yellow-800';
            case 'Xóa dữ liệu':
                return 'bg-red-100 text-red-800';
            case 'Thanh toán':
                return 'bg-purple-100 text-purple-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const formatDateTime = (dateString: string) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('vi-VN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        }).format(date);
    };

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <FileText className="w-7 h-7" />
                        Nhật ký hoạt động
                    </h1>
                    <p className="text-gray-600 mt-1">Theo dõi tất cả hoạt động trong hệ thống</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleExport}
                        className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-700 transition"
                    >
                        <Download className="w-5 h-5" />
                        Xuất báo cáo
                    </button>
                    <button
                        onClick={handleClearOldLogs}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 transition"
                    >
                        <Trash2 className="w-5 h-5" />
                        Xóa log cũ
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Search className="w-4 h-4 inline mr-1" />
                            Tìm kiếm
                        </label>
                        <input
                            type="text"
                            placeholder="Mô tả, người dùng..."
                            value={filters.keyword}
                            onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Filter className="w-4 h-4 inline mr-1" />
                            Hành động
                        </label>
                        <select
                            value={filters.hanh_dong}
                            onChange={(e) => setFilters({ ...filters, hanh_dong: e.target.value })}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Tất cả</option>
                            <option value="Đăng nhập">Đăng nhập</option>
                            <option value="Tạo dữ liệu">Tạo dữ liệu</option>
                            <option value="Cập nhật dữ liệu">Cập nhật dữ liệu</option>
                            <option value="Xóa dữ liệu">Xóa dữ liệu</option>
                            <option value="Thanh toán">Thanh toán</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Calendar className="w-4 h-4 inline mr-1" />
                            Từ ngày
                        </label>
                        <input
                            type="date"
                            value={filters.tu_ngay}
                            onChange={(e) => setFilters({ ...filters, tu_ngay: e.target.value })}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            <Calendar className="w-4 h-4 inline mr-1" />
                            Đến ngày
                        </label>
                        <input
                            type="date"
                            value={filters.den_ngay}
                            onChange={(e) => setFilters({ ...filters, den_ngay: e.target.value })}
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">&nbsp;</label>
                        <button
                            onClick={() => setFilters({ keyword: '', hanh_dong: '', tu_ngay: '', den_ngay: '', nguoi_dung_id: '' })}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2"
                        >
                            <RefreshCw className="w-4 h-4" />
                            Đặt lại
                        </button>
                    </div>
                </div>
            </div>

            {/* Log List */}
            <div className="bg-white rounded-lg shadow">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Đang tải dữ liệu...</p>
                    </div>
                ) : logs.length === 0 ? (
                    <div className="text-center py-12">
                        <FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-500">Chưa có nhật ký nào</p>
                    </div>
                ) : (
                    <>
                        <div className="p-4 border-b">
                            <p className="text-gray-600">
                                Tìm thấy <span className="font-semibold text-gray-800">{pagination.total}</span> bản ghi
                            </p>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Thời gian
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Người dùng
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Hành động
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Mô tả
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            IP Address
                                        </th>
                                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Thao tác
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {logs.map((log) => (
                                        <tr key={log.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                {formatDateTime(log.created_at)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <User className="w-4 h-4 text-gray-400" />
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">
                                                            {log.nguoi_dung?.ho_ten}
                                                        </p>
                                                        <p className="text-xs text-gray-500">
                                                            {log.nguoi_dung?.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 py-1 text-xs rounded-full ${getActionColor(log.hanh_dong)}`}>
                                                    {log.hanh_dong}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {log.mo_ta}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                {log.ip_address || '-'}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <button
                                                    onClick={() => handleViewDetail(log)}
                                                    className="text-blue-600 hover:text-blue-800"
                                                    title="Xem chi tiết"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {pagination.totalPages > 1 && (
                            <div className="p-4 border-t flex justify-center gap-2">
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

            {/* Detail Modal */}
            {showDetailModal && selectedLog && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg w-full max-w-2xl">
                        <div className="border-b px-6 py-4 flex justify-between items-center">
                            <h2 className="text-xl font-bold">Chi tiết nhật ký</h2>
                            <button onClick={() => setShowDetailModal(false)} className="text-gray-500 hover:text-gray-700">
                                <Activity className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="p-6">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm text-gray-500">ID</label>
                                    <p className="font-medium">#{selectedLog.id}</p>
                                </div>
                                <div>
                                    <label className="text-sm text-gray-500">Thời gian</label>
                                    <p className="font-medium">{formatDateTime(selectedLog.created_at)}</p>
                                </div>
                                <div>
                                    <label className="text-sm text-gray-500">Người dùng</label>
                                    <p className="font-medium">{selectedLog.nguoi_dung?.ho_ten}</p>
                                    <p className="text-sm text-gray-500">{selectedLog.nguoi_dung?.email}</p>
                                </div>
                                <div>
                                    <label className="text-sm text-gray-500">Hành động</label>
                                    <p className="font-medium">
                                        <span className={`px-2 py-1 text-xs rounded-full ${getActionColor(selectedLog.hanh_dong)}`}>
                                            {selectedLog.hanh_dong}
                                        </span>
                                    </p>
                                </div>
                                <div className="col-span-2">
                                    <label className="text-sm text-gray-500">Mô tả chi tiết</label>
                                    <p className="font-medium">{selectedLog.mo_ta}</p>
                                </div>
                                <div>
                                    <label className="text-sm text-gray-500">IP Address</label>
                                    <p className="font-medium">{selectedLog.ip_address || 'Không xác định'}</p>
                                </div>
                                {selectedLog.user_agent && (
                                    <div className="col-span-2">
                                        <label className="text-sm text-gray-500">User Agent</label>
                                        <p className="font-medium text-xs break-all">{selectedLog.user_agent}</p>
                                    </div>
                                )}
                            </div>

                            <div className="mt-6 flex justify-end">
                                <button
                                    onClick={() => setShowDetailModal(false)}
                                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                                >
                                    Đóng
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminActivityLog;
