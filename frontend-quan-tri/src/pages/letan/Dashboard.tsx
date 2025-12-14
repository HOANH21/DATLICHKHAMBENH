import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import leTanApi, { DashboardData } from '../../api/leTanApi';
import { toast } from 'react-toastify';
import {
    CalendarIcon,
    ClockIcon,
    DocumentTextIcon,
    CurrencyDollarIcon,
    CheckCircleIcon,
    ExclamationCircleIcon,
    ArrowPathIcon,
    SparklesIcon,
} from '@heroicons/react/24/outline';

const DashboardLeTan: React.FC = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<DashboardData | null>(null);

    useEffect(() => {
        console.log('🔵 Dashboard mounted');
        fetchDashboard();
        // Auto refresh every 30 seconds
        const interval = setInterval(fetchDashboard, 30000);
        return () => {
            console.log('🔴 Dashboard unmounted');
            clearInterval(interval);
        };
    }, []);

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            const response = await leTanApi.getDashboard();
            console.log('Dashboard response:', response);
            console.log('Dashboard data:', response.data);
            setData(response.data);
        } catch (error: any) {
            console.error('Dashboard error:', error);
            toast.error(error.response?.data?.message || error.message || 'Lỗi khi tải dữ liệu dashboard');
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Chờ xác nhận':
                return 'bg-yellow-100 text-yellow-800';
            case 'Đã xác nhận':
                return 'bg-green-100 text-green-800';
            case 'Hoàn thành':
                return 'bg-blue-100 text-blue-800';
            case 'Đã hủy':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
                <div className="relative">
                    <div className="animate-spin rounded-full h-20 w-20 border-4 border-blue-200"></div>
                    <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-blue-600 absolute top-0 left-0"></div>
                </div>
                <p className="mt-4 text-gray-600 font-medium">Đang tải dữ liệu...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header with gradient */}
                <div className="mb-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-2xl p-8 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <SparklesIcon className="h-8 w-8" />
                                <h1 className="text-4xl font-bold">Dashboard Lễ Tân</h1>
                            </div>
                            <p className="text-blue-100 text-lg">Tổng quan hoạt động hôm nay - {new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                        <button
                            onClick={fetchDashboard}
                            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 border border-white/30"
                        >
                            <ArrowPathIcon className="h-5 w-5" />
                            <span className="font-medium">Làm mới</span>
                        </button>
                    </div>
                </div>

                {/* Thống kê với gradient cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                    <div className="group bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg hover:shadow-2xl p-6 text-white transform hover:scale-105 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                                <CalendarIcon className="h-8 w-8" />
                            </div>
                            <div className="text-right">
                                <p className="text-blue-100 text-sm font-medium">Lịch khám</p>
                                <p className="text-xs text-blue-200">Hôm nay</p>
                            </div>
                        </div>
                        <p className="text-5xl font-bold mb-2">
                            {data?.thongKe.lichKhamHomNay || 0}
                        </p>
                        <div className="flex items-center gap-2 text-blue-100 text-sm">
                            <div className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden">
                                <div className="h-full bg-white/80 rounded-full" style={{ width: '75%' }}></div>
                            </div>
                            <span>75%</span>
                        </div>
                    </div>

                    <div className="group bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl shadow-lg hover:shadow-2xl p-6 text-white transform hover:scale-105 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                                <ExclamationCircleIcon className="h-8 w-8" />
                            </div>
                            <div className="text-right">
                                <p className="text-orange-100 text-sm font-medium">Chờ xác nhận</p>
                                <p className="text-xs text-orange-200">Cần xử lý</p>
                            </div>
                        </div>
                        <p className="text-5xl font-bold mb-2">
                            {data?.thongKe.lichChoXacNhan || 0}
                        </p>
                        <button
                            onClick={() => navigate('/le-tan/lich-kham?trang_thai=Chờ xác nhận')}
                            className="text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-all duration-200 w-full mt-2 font-medium"
                        >
                            Xem ngay →
                        </button>
                    </div>

                    <div className="group bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg hover:shadow-2xl p-6 text-white transform hover:scale-105 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                                <CheckCircleIcon className="h-8 w-8" />
                            </div>
                            <div className="text-right">
                                <p className="text-green-100 text-sm font-medium">Đã xác nhận</p>
                                <p className="text-xs text-green-200">Hôm nay</p>
                            </div>
                        </div>
                        <p className="text-5xl font-bold mb-2">
                            {data?.thongKe.lichDaXacNhanHomNay || 0}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                            <CheckCircleIcon className="h-5 w-5 text-green-200" />
                            <span className="text-sm text-green-100">Hoàn thành tốt</span>
                        </div>
                    </div>

                    <div className="group bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl shadow-lg hover:shadow-2xl p-6 text-white transform hover:scale-105 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                                <DocumentTextIcon className="h-8 w-8" />
                            </div>
                            <div className="text-right">
                                <p className="text-pink-100 text-sm font-medium">Chưa thanh toán</p>
                                <p className="text-xs text-pink-200">Hóa đơn</p>
                            </div>
                        </div>
                        <p className="text-5xl font-bold mb-2">
                            {data?.thongKe.hoaDonChuaThanhToan || 0}
                        </p>
                        <button
                            onClick={() => navigate('/le-tan/hoa-don?trang_thai=Chưa thanh toán')}
                            className="text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-all duration-200 w-full mt-2 font-medium"
                        >
                            Xem chi tiết →
                        </button>
                    </div>

                    <div className="group bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl shadow-lg hover:shadow-2xl p-6 text-white transform hover:scale-105 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl">
                                <CurrencyDollarIcon className="h-8 w-8" />
                            </div>
                            <div className="text-right">
                                <p className="text-purple-100 text-sm font-medium">Doanh thu</p>
                                <p className="text-xs text-purple-200">Hôm nay</p>
                            </div>
                        </div>
                        <p className="text-3xl font-bold mb-2">
                            {parseFloat(data?.thongKe.doanhThuHomNay || '0').toLocaleString('vi-VN')} ₫
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center gap-1 text-purple-100 text-sm">
                                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                                </svg>
                                <span>Tăng trưởng</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Danh sách lịch khám với design mới */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
                    <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 border-b border-gray-200">
                        <div className="flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                                        <CalendarIcon className="h-6 w-6 text-white" />
                                    </div>
                                    Danh sách lịch khám
                                </h2>
                                <p className="text-gray-600 mt-1 text-sm">
                                    {data?.danhSachLichKham && data.danhSachLichKham.length > 0
                                        ? `Hiển thị ${Math.min(10, data.danhSachLichKham.length)} / ${data.danhSachLichKham.length} lịch khám`
                                        : 'Chưa có lịch khám nào'}
                                </p>
                            </div>
                            <button
                                onClick={() => navigate('/le-tan/lich-kham')}
                                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl flex items-center gap-2"
                            >
                                <span>Xem tất cả</span>
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Mã đặt lịch
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Bệnh nhân
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Bác sĩ
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Ngày khám
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Giờ khám
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Trạng thái
                                    </th>
                                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {data?.danhSachLichKham && data.danhSachLichKham.length > 0 ? (
                                    data.danhSachLichKham.slice(0, 10).map((lich, index) => (
                                        <tr
                                            key={lich.id}
                                            className={`hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-200 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                                }`}
                                        >
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2">
                                                    <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                                                    <span className="text-sm font-bold text-gray-900">{lich.ma_dat_lich}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                                                        {(lich.benhNhan?.nguoiDung?.ho_ten || lich.benh_nhan_ho_ten || 'N')?.[0]?.toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-bold text-gray-900">
                                                            {lich.benhNhan?.nguoiDung?.ho_ten || lich.benh_nhan_ho_ten || 'N/A'}
                                                        </div>
                                                        <div className="text-sm text-gray-500 flex items-center gap-1">
                                                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                            </svg>
                                                            {lich.benhNhan?.nguoiDung?.so_dien_thoai || lich.benh_nhan_so_dien_thoai || 'N/A'}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {lich.bacSi?.nguoiDung?.ho_ten || 'N/A'}
                                                </div>
                                                <div className="text-sm text-gray-500 flex items-center gap-1">
                                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                                    </svg>
                                                    {lich.chuyenKhoa?.ten_chuyen_khoa || 'N/A'}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
                                                    <CalendarIcon className="h-5 w-5 text-blue-600" />
                                                    <span className="text-sm font-medium text-blue-900">
                                                        {new Date(lich.ngay_kham).toLocaleDateString('vi-VN')}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center gap-2 bg-purple-50 px-3 py-2 rounded-lg">
                                                    <ClockIcon className="h-5 w-5 text-purple-600" />
                                                    <span className="text-sm font-medium text-purple-900">
                                                        {lich.gio_kham}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-4 py-2 inline-flex text-xs leading-5 font-bold rounded-xl shadow-sm ${getStatusColor(lich.trang_thai)}`}>
                                                    {lich.trang_thai}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <button
                                                    onClick={() => navigate(`/le-tan/lich-kham?id=${lich.id}`)}
                                                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:scale-105 shadow-md hover:shadow-lg"
                                                >
                                                    Chi tiết
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={7} className="px-6 py-12 text-center">
                                            <div className="flex flex-col items-center gap-4">
                                                <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-6 rounded-full">
                                                    <CalendarIcon className="h-16 w-16 text-gray-400" />
                                                </div>
                                                <div>
                                                    <p className="text-lg font-semibold text-gray-600">Không có lịch khám nào</p>
                                                    <p className="text-sm text-gray-500 mt-1">Hiện tại chưa có lịch khám nào trong hệ thống</p>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardLeTan;
