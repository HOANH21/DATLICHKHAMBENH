import { useState, useEffect } from 'react';
import { truongKhoaApi } from '@/api/truongKhoaApi';
import {
    ChartBarIcon,
    UserGroupIcon,
    CurrencyDollarIcon,
    CalendarIcon
} from '@heroicons/react/24/outline';

const BaoCao = () => {
    const [loading, setLoading] = useState(true);
    const [dateRange, setDateRange] = useState({
        start_date: new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0],
        end_date: new Date().toISOString().split('T')[0]
    });
    const [overview, setOverview] = useState<any>(null);
    const [doctorPerformance, setDoctorPerformance] = useState<any[]>([]);
    const [revenue, setRevenue] = useState<any[]>([]);

    useEffect(() => {
        loadReports();
    }, [dateRange]);

    const loadReports = async () => {
        try {
            setLoading(true);
            const [overviewRes, performanceRes, revenueRes] = await Promise.all([
                truongKhoaApi.getOverviewReport(dateRange),
                truongKhoaApi.getDoctorPerformanceReport(dateRange),
                truongKhoaApi.getRevenueReport({ ...dateRange, group_by: 'day' })
            ]);

            console.log('📊 Overview Response:', overviewRes.data);
            console.log('👨‍⚕️ Performance Response:', performanceRes.data);
            console.log('💰 Revenue Response:', revenueRes.data);

            // Backend trả về {success, data}, axios wrap thêm .data
            setOverview(overviewRes.data.data || overviewRes.data);
            setDoctorPerformance(performanceRes.data.data || performanceRes.data);
            setRevenue(revenueRes.data.data || revenueRes.data);
        } catch (error: any) {
            console.error('❌ Error loading reports:', error);
            alert(error.response?.data?.message || 'Không thể tải báo cáo');
        } finally {
            setLoading(false);
        }
    };

    const getTotalRevenue = () => {
        return revenue.reduce((sum, item) => sum + parseFloat(item.total_revenue || 0), 0);
    };

    const getTotalAppointments = () => {
        return revenue.reduce((sum, item) => sum + parseInt(item.total_appointments || 0), 0);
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
                    <h1 className="text-3xl font-bold text-gray-900">Báo cáo thống kê</h1>
                    <p className="text-gray-600 mt-1">Xem số lượng bệnh nhân, doanh thu, hiệu quả khám</p>
                </div>
            </div>

            {/* Date Range Filter */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center space-x-4">
                    <CalendarIcon className="h-6 w-6 text-gray-400" />
                    <div className="flex items-center space-x-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Từ ngày
                            </label>
                            <input
                                type="date"
                                value={dateRange.start_date}
                                onChange={(e) => setDateRange({ ...dateRange, start_date: e.target.value })}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Đến ngày
                            </label>
                            <input
                                type="date"
                                value={dateRange.end_date}
                                onChange={(e) => setDateRange({ ...dateRange, end_date: e.target.value })}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Overview Statistics */}
            {overview && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-blue-100 text-sm">Bác sĩ</p>
                                <p className="text-3xl font-bold mt-2">{overview.doctors}</p>
                            </div>
                            <UserGroupIcon className="h-12 w-12 text-blue-200" />
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-green-100 text-sm">Phòng khám</p>
                                <p className="text-3xl font-bold mt-2">{overview.rooms}</p>
                            </div>
                            <ChartBarIcon className="h-12 w-12 text-green-200" />
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-purple-100 text-sm">Bệnh nhân</p>
                                <p className="text-3xl font-bold mt-2">{overview.patients}</p>
                            </div>
                            <UserGroupIcon className="h-12 w-12 text-purple-200" />
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg shadow-lg p-6 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-yellow-100 text-sm">Dịch vụ</p>
                                <p className="text-3xl font-bold mt-2">{overview.services}</p>
                            </div>
                            <ChartBarIcon className="h-12 w-12 text-yellow-200" />
                        </div>
                    </div>
                </div>
            )}

            {/* Revenue Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">Tổng doanh thu</h3>
                        <CurrencyDollarIcon className="h-8 w-8 text-green-500" />
                    </div>
                    <p className="text-3xl font-bold text-green-600">
                        {new Intl.NumberFormat('vi-VN', {
                            style: 'currency',
                            currency: 'VND'
                        }).format(getTotalRevenue())}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                        Từ {dateRange.start_date} đến {dateRange.end_date}
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">Tổng lượt khám</h3>
                        <ChartBarIcon className="h-8 w-8 text-blue-500" />
                    </div>
                    <p className="text-3xl font-bold text-blue-600">
                        {getTotalAppointments()}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                        Lượt khám hoàn thành
                    </p>
                </div>
            </div>

            {/* Doctor Performance */}
            <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold mb-4">Hiệu quả khám theo bác sĩ</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Bác sĩ
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Mã BS
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Tổng lượt
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Hoàn thành
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Tỷ lệ
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                    Đánh giá
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {doctorPerformance.map((doctor: any, index) => {
                                const total = parseInt(doctor.total_appointments) || 0;
                                const completed = parseInt(doctor.completed_appointments) || 0;
                                const rate = total > 0 ? ((completed / total) * 100).toFixed(1) : 0;

                                return (
                                    <tr key={index} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">
                                                {doctor.nguoiDung?.ho_ten}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {doctor.ma_bac_si}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {total}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {completed}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 py-1 text-sm font-semibold rounded-full bg-green-100 text-green-800">
                                                {rate}%
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <div className="flex items-center">
                                                <span className="text-yellow-400">★</span>
                                                <span className="ml-1 font-medium">
                                                    {parseFloat(doctor.danh_gia_trung_binh || 0).toFixed(1)}
                                                </span>
                                                <span className="ml-1 text-gray-500">
                                                    ({doctor.so_luot_danh_gia || 0})
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default BaoCao;
