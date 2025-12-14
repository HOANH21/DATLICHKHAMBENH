import { useState, useEffect } from 'react';
import {
    DollarSign,
    TrendingUp,
    Calendar,
    Download,
    Filter,
    RefreshCw,
    FileText,
    BarChart3
} from 'lucide-react';
import baoCaoApi, { BaoCaoParams } from '@/api/baoCaoApi';
import { toast } from 'react-toastify';
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    Area,
    AreaChart
} from 'recharts';

const DirectorReports = () => {
    const [loading, setLoading] = useState(false);
    const [doanhThuData, setDoanhThuData] = useState<any[]>([]);
    const [datLichData, setDatLichData] = useState<any[]>([]);

    // Mặc định: 30 ngày gần nhất
    const getDefaultDateRange = () => {
        const today = new Date();
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(today.getDate() - 30);

        return {
            tu_ngay: thirtyDaysAgo.toISOString().split('T')[0],
            den_ngay: today.toISOString().split('T')[0]
        };
    };

    const [filters, setFilters] = useState<BaoCaoParams>({
        ...getDefaultDateRange(),
        group_by: 'day'
    });

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            setLoading(true);

            console.log('🔍 Fetching reports with filters:', filters);

            const [doanhThuRes, datLichRes] = await Promise.all([
                baoCaoApi.baoCaoDoanhThuTheoThoiGian(filters),
                baoCaoApi.baoCaoDatLichTheoThoiGian(filters)
            ]);

            console.log('📊 Doanh thu response:', doanhThuRes);
            console.log('📅 Đặt lịch response:', datLichRes);

            setDoanhThuData(doanhThuRes.data || []);
            setDatLichData(datLichRes.data || []);

            console.log('✅ Data set successfully');
        } catch (error: any) {
            console.error('❌ Lỗi tải báo cáo:', error);
            toast.error('Không thể tải báo cáo');
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (key: string, value: any) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleApplyFilter = () => {
        fetchReports();
    };

    const exportToExcel = () => {
        toast.info('Chức năng export Excel đang được phát triển...');
    };

    const exportToPDF = () => {
        toast.info('Chức năng export PDF đang được phát triển...');
    };

    // Format data for charts
    const chartData = doanhThuData.map((item, index) => ({
        thoi_gian: item.thoi_gian || item.ngay || `Ngày ${index + 1}`,
        'Doanh thu (triệu)': (parseFloat(item.tong_doanh_thu || 0) / 1000000).toFixed(2),
        'Số lịch khám': datLichData[index]?.so_lich_kham || 0
    }));

    // Calculate summary
    const tongDoanhThu = doanhThuData.reduce((sum, item) => sum + parseFloat(item.tong_doanh_thu || 0), 0);
    const tongLichKham = datLichData.reduce((sum, item) => sum + (item.so_lich_kham || 0), 0);
    const doanhThuTrungBinh = tongDoanhThu / (doanhThuData.length || 1);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800 mb-2">
                            Báo cáo Tài chính & Doanh thu
                        </h1>
                        <p className="text-gray-600">Phân tích chi tiết doanh thu và lịch khám</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={exportToExcel}
                            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                        >
                            <Download className="w-4 h-4" />
                            Excel
                        </button>
                        <button
                            onClick={exportToPDF}
                            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                        >
                            <FileText className="w-4 h-4" />
                            PDF
                        </button>
                    </div>
                </div>

                {/* Filters */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Từ ngày
                        </label>
                        <input
                            type="date"
                            value={filters.tu_ngay}
                            onChange={(e) => handleFilterChange('tu_ngay', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Đến ngày
                        </label>
                        <input
                            type="date"
                            value={filters.den_ngay}
                            onChange={(e) => handleFilterChange('den_ngay', e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Nhóm theo
                        </label>
                        <select
                            value={filters.group_by}
                            onChange={(e) => handleFilterChange('group_by', e.target.value as any)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="day">Theo ngày</option>
                            <option value="month">Theo tháng</option>
                            <option value="year">Theo năm</option>
                        </select>
                    </div>
                    <div className="flex items-end">
                        <button
                            onClick={handleApplyFilter}
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
                        >
                            {loading ? (
                                <RefreshCw className="w-4 h-4 animate-spin" />
                            ) : (
                                <Filter className="w-4 h-4" />
                            )}
                            Lọc
                        </button>
                    </div>
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-md p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                        <DollarSign className="w-10 h-10" />
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-medium mb-2">Tổng doanh thu</h3>
                    <p className="text-3xl font-bold">
                        {tongDoanhThu.toLocaleString('vi-VN')} ₫
                    </p>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                        <Calendar className="w-10 h-10" />
                        <BarChart3 className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-medium mb-2">Tổng lịch khám</h3>
                    <p className="text-3xl font-bold">{tongLichKham.toLocaleString()}</p>
                </div>

                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-md p-6 text-white">
                    <div className="flex items-center justify-between mb-4">
                        <TrendingUp className="w-10 h-10" />
                        <DollarSign className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-medium mb-2">Doanh thu trung bình</h3>
                    <p className="text-3xl font-bold">
                        {doanhThuTrungBinh.toLocaleString('vi-VN')} ₫
                    </p>
                </div>
            </div>

            {/* Charts */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                    Biểu đồ Doanh thu theo thời gian
                </h3>
                <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="colorDoanhthu" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="thoi_gian" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Area
                            type="monotone"
                            dataKey="Doanh thu (triệu)"
                            stroke="#10b981"
                            fillOpacity={1}
                            fill="url(#colorDoanhthu)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                    Biểu đồ kết hợp Doanh thu & Lịch khám
                </h3>
                <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="thoi_gian" />
                        <YAxis yAxisId="left" />
                        <YAxis yAxisId="right" orientation="right" />
                        <Tooltip />
                        <Legend />
                        <Bar yAxisId="left" dataKey="Doanh thu (triệu)" fill="#10b981" />
                        <Bar yAxisId="right" dataKey="Số lịch khám" fill="#3b82f6" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Data Table */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Chi tiết dữ liệu</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Thời gian
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Doanh thu
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Số lịch khám
                                </th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Doanh thu/Lịch
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {chartData.map((item, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {item.thoi_gian}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-green-600 font-semibold">
                                        {parseFloat(item['Doanh thu (triệu)']).toFixed(2)}M ₫
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-blue-600">
                                        {item['Số lịch khám']}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-600">
                                        {item['Số lịch khám'] > 0
                                            ? (parseFloat(item['Doanh thu (triệu)']) * 1000000 / item['Số lịch khám']).toLocaleString('vi-VN')
                                            : '0'
                                        } ₫
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DirectorReports;
