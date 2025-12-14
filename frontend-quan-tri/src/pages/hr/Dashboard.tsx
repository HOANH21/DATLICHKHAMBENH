import { useState, useEffect } from 'react';
import {
    UsersIcon,
    CalendarIcon,
    ClockIcon,
    ChartBarIcon,
    UserGroupIcon,
    BriefcaseIcon,
    ArrowTrendingUpIcon,
    CheckCircleIcon,
    SparklesIcon
} from '@heroicons/react/24/outline';
import nguoiDungApi from '../../api/nguoiDungApi';
import lichLamViecApi from '../../api/lichLamViecApi';
import { toast } from 'react-toastify';

interface ThongKe {
    tongNhanVien: number;
    nhanVienHoatDong: number;
    bacSi: number;
    leTan: number;
    lichLamViecThang: number;
    lichLamViecTuan: number;
}

const HRDashboard = () => {
    const [thongKe, setThongKe] = useState<ThongKe>({
        tongNhanVien: 0,
        nhanVienHoatDong: 0,
        bacSi: 0,
        leTan: 0,
        lichLamViecThang: 0,
        lichLamViecTuan: 0
    });
    const [loading, setLoading] = useState(true);
    const [recentActivities, setRecentActivities] = useState<any[]>([]);

    useEffect(() => {
        fetchThongKe();
    }, []);

    const fetchThongKe = async () => {
        try {
            setLoading(true);

            // Lấy tất cả nhân viên (trừ bệnh nhân)
            const [responseNV, responseLich] = await Promise.all([
                nguoiDungApi.layDanhSach({ limit: 1000 }),
                lichLamViecApi.layDanhSach({ limit: 1000 })
            ]);

            console.log('📊 Response Người dùng:', responseNV);
            console.log('📊 Response Lịch làm việc:', responseLich);

            // ⚠️ QUAN TRỌNG: axiosClient interceptor đã return response.data
            // Backend controller trả: { success: true, data: { nguoiDungs: [...] } }
            // Interceptor return: { success: true, data: { nguoiDungs: [...] } }
            // Nên ở đây truy cập: responseNV.data.nguoiDungs

            const allUsers = responseNV.data?.nguoiDungs || [];

            console.log('👥 All users:', allUsers);

            // Lọc nhân viên (không tính bệnh nhân - vai_tro_id = 1)
            const nhanVien = allUsers.filter((u: any) => u.vai_tro_id !== 1);
            const hoatDong = nhanVien.filter((u: any) => u.trang_thai === 'Hoạt động');
            const bacSi = nhanVien.filter((u: any) => u.vai_tro_id === 2);
            const leTan = nhanVien.filter((u: any) => u.vai_tro_id === 3);

            console.log('👥 Nhân viên:', {
                total: nhanVien.length,
                hoatDong: hoatDong.length,
                bacSi: bacSi.length,
                leTan: leTan.length
            });

            // ⚠️ Tương tự với lịch làm việc
            // Backend: { success: true, data: { lichlamviecs: [...] } }
            // Sau interceptor: responseNV = { success: true, data: { lichlamviecs: [...] } }
            // Truy cập: responseLich.data.lichlamviecs
            const lichAll = responseLich.data?.lichlamviecs || [];

            console.log('📅 Lịch làm việc:', lichAll);
            const now = new Date();
            const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
            const startOfWeek = new Date(now);
            startOfWeek.setDate(now.getDate() - now.getDay());

            const lichThang = lichAll.filter((l: any) =>
                new Date(l.ngay) >= startOfMonth && new Date(l.ngay) <= now
            );
            const lichTuan = lichAll.filter((l: any) =>
                new Date(l.ngay) >= startOfWeek && new Date(l.ngay) <= now
            );

            setThongKe({
                tongNhanVien: nhanVien.length,
                nhanVienHoatDong: hoatDong.length,
                bacSi: bacSi.length,
                leTan: leTan.length,
                lichLamViecThang: lichThang.length,
                lichLamViecTuan: lichTuan.length
            });

            // Mock recent activities
            setRecentActivities([
                {
                    id: 1,
                    action: 'Thêm nhân viên mới',
                    user: 'BS. Nguyễn Văn A',
                    time: '10 phút trước',
                    type: 'success'
                },
                {
                    id: 2,
                    action: 'Cập nhật lịch làm việc',
                    user: 'BS. Trần Thị B',
                    time: '1 giờ trước',
                    type: 'info'
                },
                {
                    id: 3,
                    action: 'Phân công ca mới',
                    user: 'Lễ tân C',
                    time: '2 giờ trước',
                    type: 'warning'
                }
            ]);

        } catch (error: any) {
            console.error('❌ Lỗi tải thống kê:', error);
            console.error('Response:', error.response?.data);
            console.error('Status:', error.response?.status);

            const errorMessage = error.response?.data?.message || error.message || 'Không thể tải thống kê';
            toast.error(`Lỗi: ${errorMessage}`);

            // Nếu lỗi 401 - chưa đăng nhập
            if (error.response?.status === 401) {
                toast.warning('Vui lòng đăng nhập lại');
            }
        } finally {
            setLoading(false);
        }
    };

    const stats = [
        {
            name: 'Tổng nhân viên',
            value: thongKe.tongNhanVien,
            icon: UserGroupIcon,
            gradient: 'from-blue-500 to-blue-600',
            bgGradient: 'from-blue-50 to-blue-100',
            iconColor: 'text-blue-600',
            trend: '+12%',
            trendUp: true
        },
        {
            name: 'Đang hoạt động',
            value: thongKe.nhanVienHoatDong,
            icon: CheckCircleIcon,
            gradient: 'from-green-500 to-green-600',
            bgGradient: 'from-green-50 to-green-100',
            iconColor: 'text-green-600',
            trend: '+8%',
            trendUp: true
        },
        {
            name: 'Bác sĩ',
            value: thongKe.bacSi,
            icon: BriefcaseIcon,
            gradient: 'from-purple-500 to-purple-600',
            bgGradient: 'from-purple-50 to-purple-100',
            iconColor: 'text-purple-600',
            trend: '+5%',
            trendUp: true
        },
        {
            name: 'Lễ tân',
            value: thongKe.leTan,
            icon: UsersIcon,
            gradient: 'from-orange-500 to-orange-600',
            bgGradient: 'from-orange-50 to-orange-100',
            iconColor: 'text-orange-600',
            trend: '+3%',
            trendUp: true
        },
        {
            name: 'Lịch tháng này',
            value: thongKe.lichLamViecThang,
            icon: CalendarIcon,
            gradient: 'from-indigo-500 to-indigo-600',
            bgGradient: 'from-indigo-50 to-indigo-100',
            iconColor: 'text-indigo-600',
            trend: '+15%',
            trendUp: true
        },
        {
            name: 'Lịch tuần này',
            value: thongKe.lichLamViecTuan,
            icon: ClockIcon,
            gradient: 'from-pink-500 to-pink-600',
            bgGradient: 'from-pink-50 to-pink-100',
            iconColor: 'text-pink-600',
            trend: '+10%',
            trendUp: true
        }
    ];

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-96">
                <div className="relative">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-pink-200"></div>
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-pink-600 absolute top-0"></div>
                </div>
                <p className="mt-4 text-gray-600 font-medium">Đang tải dữ liệu...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 py-6">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header */}
                <div className="bg-gradient-to-r from-pink-600 via-pink-500 to-purple-600 rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 opacity-10">
                        <ChartBarIcon className="h-64 w-64" />
                    </div>
                    <div className="relative z-10">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="flex items-center space-x-3 mb-2">
                                    <SparklesIcon className="h-8 w-8" />
                                    <h1 className="text-4xl font-bold">Dashboard Phòng Nhân sự</h1>
                                </div>
                                <p className="text-pink-100 text-lg mt-2">Tổng quan quản lý nhân viên và lịch làm việc</p>
                            </div>
                            <div className="hidden lg:block">
                                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                                    <div className="text-center">
                                        <p className="text-pink-100 text-sm">Hôm nay</p>
                                        <p className="text-3xl font-bold mt-1">{new Date().getDate()}</p>
                                        <p className="text-pink-100 text-sm mt-1">
                                            Tháng {new Date().getMonth() + 1}/{new Date().getFullYear()}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
                        >
                            <div className={`h-2 bg-gradient-to-r ${stat.gradient}`}></div>
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`bg-gradient-to-br ${stat.bgGradient} p-4 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                                        <stat.icon className={`h-8 w-8 ${stat.iconColor}`} />
                                    </div>
                                    <div className={`flex items-center space-x-1 text-sm font-semibold ${stat.trendUp ? 'text-green-600' : 'text-red-600'
                                        }`}>
                                        <ArrowTrendingUpIcon className={`h-4 w-4 ${stat.trendUp ? '' : 'rotate-180'}`} />
                                        <span>{stat.trend}</span>
                                    </div>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.name}</p>
                                    <p className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                                        {stat.value}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Recent Activities & Quick Stats */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Activities */}
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6">
                            <h2 className="text-xl font-bold text-white flex items-center space-x-2">
                                <ClockIcon className="h-6 w-6" />
                                <span>Hoạt động gần đây</span>
                            </h2>
                        </div>
                        <div className="p-6">
                            <div className="space-y-4">
                                {recentActivities.map((activity) => (
                                    <div
                                        key={activity.id}
                                        className="flex items-start space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100"
                                    >
                                        <div className={`w-3 h-3 mt-2 rounded-full flex-shrink-0 ${activity.type === 'success' ? 'bg-green-500 animate-pulse' :
                                            activity.type === 'info' ? 'bg-blue-500 animate-pulse' :
                                                'bg-orange-500 animate-pulse'
                                            }`}></div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-semibold text-gray-900">{activity.action}</p>
                                            <p className="text-sm text-gray-600 mt-1">{activity.user}</p>
                                            <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                        <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6">
                            <h2 className="text-xl font-bold text-white flex items-center space-x-2">
                                <ChartBarIcon className="h-6 w-6" />
                                <span>Thống kê nhanh</span>
                            </h2>
                        </div>
                        <div className="p-6">
                            <div className="space-y-6">
                                {/* Stat 1 */}
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm font-semibold text-gray-700">Tỷ lệ nhân viên hoạt động</span>
                                        <span className="text-lg font-bold bg-gradient-to-r from-green-600 to-green-500 bg-clip-text text-transparent">
                                            {thongKe.tongNhanVien > 0
                                                ? Math.round((thongKe.nhanVienHoatDong / thongKe.tongNhanVien) * 100)
                                                : 0}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                        <div
                                            className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-1000 shadow-lg"
                                            style={{
                                                width: `${thongKe.tongNhanVien > 0
                                                    ? (thongKe.nhanVienHoatDong / thongKe.tongNhanVien) * 100
                                                    : 0}%`
                                            }}
                                        ></div>
                                    </div>
                                </div>

                                {/* Stat 2 */}
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm font-semibold text-gray-700">Tỷ lệ bác sĩ/tổng NV</span>
                                        <span className="text-lg font-bold bg-gradient-to-r from-purple-600 to-purple-500 bg-clip-text text-transparent">
                                            {thongKe.tongNhanVien > 0
                                                ? Math.round((thongKe.bacSi / thongKe.tongNhanVien) * 100)
                                                : 0}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                        <div
                                            className="bg-gradient-to-r from-purple-500 to-purple-600 h-3 rounded-full transition-all duration-1000 shadow-lg"
                                            style={{
                                                width: `${thongKe.tongNhanVien > 0
                                                    ? (thongKe.bacSi / thongKe.tongNhanVien) * 100
                                                    : 0}%`
                                            }}
                                        ></div>
                                    </div>
                                </div>

                                {/* Stat 3 */}
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-sm font-semibold text-gray-700">Lịch tuần/tháng</span>
                                        <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 to-indigo-500 bg-clip-text text-transparent">
                                            {thongKe.lichLamViecThang > 0
                                                ? Math.round((thongKe.lichLamViecTuan / thongKe.lichLamViecThang) * 100)
                                                : 0}%
                                        </span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                                        <div
                                            className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-3 rounded-full transition-all duration-1000 shadow-lg"
                                            style={{
                                                width: `${thongKe.lichLamViecThang > 0
                                                    ? (thongKe.lichLamViecTuan / thongKe.lichLamViecThang) * 100
                                                    : 0}%`
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center space-x-2">
                        <SparklesIcon className="h-7 w-7 text-pink-600" />
                        <span>Thao tác nhanh</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <button
                            onClick={() => window.location.href = '/nhan-su/nhan-vien'}
                            className="group relative p-6 border-2 border-transparent bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl hover:border-pink-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="flex flex-col items-center space-y-3">
                                <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                                    <UsersIcon className="h-8 w-8 text-white" />
                                </div>
                                <p className="text-base font-bold text-gray-800">Quản lý nhân viên</p>
                                <p className="text-xs text-gray-600 text-center">Xem và quản lý thông tin nhân viên</p>
                            </div>
                        </button>
                        <button
                            onClick={() => window.location.href = '/nhan-su/lich-lam-viec'}
                            className="group relative p-6 border-2 border-transparent bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl hover:border-indigo-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="flex flex-col items-center space-y-3">
                                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                                    <CalendarIcon className="h-8 w-8 text-white" />
                                </div>
                                <p className="text-base font-bold text-gray-800">Phân công lịch</p>
                                <p className="text-xs text-gray-600 text-center">Sắp xếp lịch làm việc cho nhân viên</p>
                            </div>
                        </button>
                        <button
                            onClick={() => alert('Tính năng đang phát triển')}
                            className="group relative p-6 border-2 border-transparent bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl hover:border-blue-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                            <div className="flex flex-col items-center space-y-3">
                                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                                    <BriefcaseIcon className="h-8 w-8 text-white" />
                                </div>
                                <p className="text-base font-bold text-gray-800">Chấm công</p>
                                <p className="text-xs text-gray-600 text-center">Quản lý chấm công và nghỉ phép</p>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HRDashboard;
