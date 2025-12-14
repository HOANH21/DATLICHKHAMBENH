import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import {
    Users, Activity, TrendingUp, DollarSign, Calendar,
    BarChart3, PieChart, Download, Filter
} from 'lucide-react';
import truongKhoaApi from '@/api/truongKhoaApi';

interface ReportStats {
    totalPatients: number;
    totalAppointments: number;
    completedAppointments: number;
    totalRevenue: number;
    avgRevenue: number;
    topDoctors: Array<{
        doctor_name: string;
        total_appointments: number;
        completed_appointments: number;
        completion_rate: number;
    }>;
}

const BaoCaoPage = () => {
    const [stats, setStats] = useState<ReportStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [dateRange, setDateRange] = useState({
        start: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
        end: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        fetchReports();
    }, [dateRange]);

    const fetchReports = async () => {
        try {
            setLoading(true);
            const response: any = await truongKhoaApi.getReports({
                start_date: dateRange.start,
                end_date: dateRange.end
            });
            if (response.success) {
                setStats(response.data);
            }
        } catch (error: any) {
            toast.error('Không thể tải báo cáo thống kê');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
    };

    const exportReport = () => {
        toast.info('Chức năng xuất báo cáo đang được phát triển');
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">Báo cáo & Thống kê</h1>
                <p className="text-gray-600">Theo dõi hiệu quả hoạt động của chuyên khoa</p>
            </div>

            {/* Date Filter */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                <div className="flex flex-col md:flex-row gap-4 items-end">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Từ ngày
                            </label>
                            <input
                                type="date"
                                value={dateRange.start}
                                onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Đến ngày
                            </label>
                            <input
                                type="date"
                                value={dateRange.end}
                                onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>
                    <button
                        onClick={exportReport}
                        className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                    >
                        <Download size={20} />
                        Xuất báo cáo
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="text-gray-500 mt-4">Đang tải báo cáo...</p>
                </div>
            ) : stats ? (
                <>
                    {/* Overview Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between mb-4">
                                <Users className="opacity-80" size={32} />
                                <TrendingUp className="opacity-60" size={20} />
                            </div>
                            <p className="text-blue-100 text-sm mb-1">Tổng bệnh nhân</p>
                            <p className="text-3xl font-bold">{stats.totalPatients || 0}</p>
                        </div>

                        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between mb-4">
                                <Calendar className="opacity-80" size={32} />
                                <TrendingUp className="opacity-60" size={20} />
                            </div>
                            <p className="text-purple-100 text-sm mb-1">Lịch khám</p>
                            <p className="text-3xl font-bold">{stats.totalAppointments || 0}</p>
                        </div>

                        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between mb-4">
                                <Activity className="opacity-80" size={32} />
                                <span className="text-green-100 text-sm">
                                    {stats.totalAppointments > 0
                                        ? `${Math.round((stats.completedAppointments / stats.totalAppointments) * 100)}%`
                                        : '0%'
                                    }
                                </span>
                            </div>
                            <p className="text-green-100 text-sm mb-1">Hoàn thành</p>
                            <p className="text-3xl font-bold">{stats.completedAppointments || 0}</p>
                        </div>

                        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between mb-4">
                                <DollarSign className="opacity-80" size={32} />
                                <TrendingUp className="opacity-60" size={20} />
                            </div>
                            <p className="text-orange-100 text-sm mb-1">Doanh thu</p>
                            <p className="text-2xl font-bold">{formatCurrency(stats.totalRevenue || 0)}</p>
                        </div>
                    </div>

                    {/* Revenue Analysis */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                    <BarChart3 className="text-blue-600" size={24} />
                                </div>
                                <h2 className="text-xl font-bold text-gray-800">Phân tích doanh thu</h2>
                            </div>

                            <div className="space-y-4">
                                <div className="p-4 bg-blue-50 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">Tổng doanh thu</p>
                                    <p className="text-2xl font-bold text-blue-600">
                                        {formatCurrency(stats.totalRevenue || 0)}
                                    </p>
                                </div>
                                <div className="p-4 bg-green-50 rounded-lg">
                                    <p className="text-sm text-gray-600 mb-1">Doanh thu trung bình/lịch</p>
                                    <p className="text-2xl font-bold text-green-600">
                                        {formatCurrency(stats.avgRevenue || 0)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-xl shadow-sm p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                    <PieChart className="text-purple-600" size={24} />
                                </div>
                                <h2 className="text-xl font-bold text-gray-800">Tỷ lệ hoàn thành</h2>
                            </div>

                            <div className="flex items-center justify-center py-8">
                                <div className="relative">
                                    <svg className="w-40 h-40">
                                        <circle
                                            cx="80"
                                            cy="80"
                                            r="70"
                                            fill="none"
                                            stroke="#E5E7EB"
                                            strokeWidth="12"
                                        />
                                        <circle
                                            cx="80"
                                            cy="80"
                                            r="70"
                                            fill="none"
                                            stroke="#10B981"
                                            strokeWidth="12"
                                            strokeDasharray={`${(stats.totalAppointments > 0 ? (stats.completedAppointments / stats.totalAppointments) : 0) * 440} 440`}
                                            strokeLinecap="round"
                                            transform="rotate(-90 80 80)"
                                        />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center">
                                            <p className="text-3xl font-bold text-gray-800">
                                                {stats.totalAppointments > 0
                                                    ? Math.round((stats.completedAppointments / stats.totalAppointments) * 100)
                                                    : 0
                                                }%
                                            </p>
                                            <p className="text-sm text-gray-600">Hoàn thành</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-4">
                                <div className="text-center p-3 bg-green-50 rounded-lg">
                                    <p className="text-sm text-gray-600">Hoàn thành</p>
                                    <p className="text-xl font-bold text-green-600">{stats.completedAppointments}</p>
                                </div>
                                <div className="text-center p-3 bg-gray-100 rounded-lg">
                                    <p className="text-sm text-gray-600">Tổng số</p>
                                    <p className="text-xl font-bold text-gray-600">{stats.totalAppointments}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Top Doctors */}
                    <div className="bg-white rounded-xl shadow-sm p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                <Users className="text-orange-600" size={24} />
                            </div>
                            <h2 className="text-xl font-bold text-gray-800">Bác sĩ hiệu quả cao nhất</h2>
                        </div>

                        {stats.topDoctors && stats.topDoctors.length > 0 ? (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-gray-200">
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                                                STT
                                            </th>
                                            <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                                                Bác sĩ
                                            </th>
                                            <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
                                                Tổng lịch
                                            </th>
                                            <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
                                                Hoàn thành
                                            </th>
                                            <th className="text-center py-3 px-4 text-sm font-semibold text-gray-700">
                                                Tỷ lệ
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.topDoctors.map((doctor, index) => (
                                            <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                                                <td className="py-4 px-4">
                                                    <span className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-semibold text-sm">
                                                        {index + 1}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4">
                                                    <p className="font-semibold text-gray-800">{doctor.doctor_name}</p>
                                                </td>
                                                <td className="py-4 px-4 text-center">
                                                    <span className="font-semibold text-gray-700">
                                                        {doctor.total_appointments}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4 text-center">
                                                    <span className="font-semibold text-green-600">
                                                        {doctor.completed_appointments}
                                                    </span>
                                                </td>
                                                <td className="py-4 px-4 text-center">
                                                    <span className="inline-block px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-semibold">
                                                        {Math.round(doctor.completion_rate)}%
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500">
                                Chưa có dữ liệu
                            </div>
                        )}
                    </div>
                </>
            ) : (
                <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                    <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">Không có dữ liệu báo cáo</p>
                </div>
            )}
        </div>
    );
};

export default BaoCaoPage;
