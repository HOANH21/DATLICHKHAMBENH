import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import leTanApi from '@/api/leTanApi';
import truongKhoaApi from '@/api/truongKhoaApi';
import dashboardApi from '@/api/dashboardApi';
import {
    Calendar, CheckCircle, Clock, Users, FileText, CreditCard,
    BarChart3, Settings, Stethoscope, ClipboardList, Building2,
    UserPlus, CalendarCheck, DollarSign, TrendingUp, Activity,
    AlertCircle, XCircle
} from 'lucide-react';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [leTanStats, setLeTanStats] = useState<any>(null);
    const [truongKhoaStats, setTruongKhoaStats] = useState<any>(null);
    const [adminStats, setAdminStats] = useState<any>(null);
    const [recentActivities, setRecentActivities] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    // Auto-redirect về dashboard riêng của từng role
    useEffect(() => {
        if (!user) return;

        const role = user.vai_tro;

        // Redirect từng role về dashboard riêng của họ
        switch (role) {
            case 'Lễ tân':
                navigate('/le-tan/dashboard', { replace: true });
                return;
            case 'Bác sĩ':
                navigate('/bac-si/lich-lam-viec', { replace: true });
                return;
            case 'Phòng nhân sự':
                navigate('/nhan-su/dashboard', { replace: true });
                return;
            case 'Ban giám đốc':
                navigate('/giam-doc/dashboard', { replace: true });
                return;
            case 'Quản trị viên (Admin)':
            case 'Trưởng khoa':
                // Admin và Trưởng khoa ở lại dashboard này
                break;
            default:
                // Vai trò không xác định
                break;
        }
    }, [user, navigate]);

    // Fetch data theo vai trò
    useEffect(() => {
        const role = user?.vai_tro || '';

        // Admin và Trưởng khoa load dashboard này
        if (role === 'Quản trị viên (Admin)') {
            fetchAdminDashboard();
            fetchRecentActivities();
        } else if (role === 'Trưởng khoa') {
            fetchTruongKhoaDashboard();
        }
    }, [user]);

    const fetchLeTanDashboard = async () => {
        try {
            setLoading(true);
            const response = await leTanApi.getDashboard();
            setLeTanStats(response.data);
        } catch (error: any) {
            console.error('Lỗi khi tải dữ liệu:', error);
            toast.error('Không thể tải dữ liệu dashboard');
        } finally {
            setLoading(false);
        }
    };

    const fetchTruongKhoaDashboard = async () => {
        try {
            setLoading(true);
            const response = await truongKhoaApi.getDashboard();
            setTruongKhoaStats(response.data);
        } catch (error: any) {
            console.error('Lỗi khi tải dữ liệu:', error);
            toast.error('Không thể tải dữ liệu dashboard');
        } finally {
            setLoading(false);
        }
    };

    const fetchAdminDashboard = async () => {
        try {
            setLoading(true);
            const response = await dashboardApi.getThongKe();
            setAdminStats(response.data);
        } catch (error: any) {
            console.error('Lỗi khi tải dữ liệu:', error);
            toast.error('Không thể tải dữ liệu dashboard');
        } finally {
            setLoading(false);
        }
    };

    const fetchRecentActivities = async () => {
        try {
            const response: any = await dashboardApi.getHoatDongGanDay(5);
            console.log('Hoạt động gần đây response:', response);
            if (response && response.success && Array.isArray(response.data)) {
                setRecentActivities(response.data);
            } else {
                console.error('Invalid response format:', response);
                setRecentActivities([]);
            }
        } catch (error: any) {
            console.error('Lỗi khi tải hoạt động:', error);
            setRecentActivities([]);
            // Không hiện toast lỗi cho phần này, chỉ log
        }
    };

    // Stats theo vai trò
    const getStatsForRole = () => {
        const role = user?.vai_tro || '';

        // Lễ tân - Dữ liệu thật từ API
        if (role === 'Lễ tân' && leTanStats) {
            return [
                {
                    label: 'Lịch khám hôm nay',
                    value: leTanStats.thongKe.lichKhamHomNay.toString(),
                    icon: Calendar,
                    bgColor: 'bg-blue-100',
                    iconColor: 'text-blue-600'
                },
                {
                    label: 'Chờ xác nhận',
                    value: leTanStats.thongKe.lichChoXacNhan.toString(),
                    icon: Clock,
                    bgColor: 'bg-yellow-100',
                    iconColor: 'text-yellow-600'
                },
                {
                    label: 'Hóa đơn chưa thanh toán',
                    value: leTanStats.thongKe.hoaDonChuaThanhToan.toString(),
                    icon: CreditCard,
                    bgColor: 'bg-orange-100',
                    iconColor: 'text-orange-600'
                },
                {
                    label: 'Doanh thu hôm nay',
                    value: `${parseFloat(leTanStats.thongKe.doanhThuHomNay).toLocaleString('vi-VN')} ₫`,
                    icon: DollarSign,
                    bgColor: 'bg-purple-100',
                    iconColor: 'text-purple-600'
                }
            ];
        }

        // Trưởng khoa - Dữ liệu thật từ API
        if (role === 'Trưởng khoa' && truongKhoaStats) {
            return [
                {
                    label: 'Bác sĩ trong khoa',
                    value: `${truongKhoaStats.stats.activeDoctors}/${truongKhoaStats.stats.totalDoctors}`,
                    icon: Stethoscope,
                    bgColor: 'bg-blue-100',
                    iconColor: 'text-blue-600'
                },
                {
                    label: 'Lịch khám hôm nay',
                    value: truongKhoaStats.stats.todayAppointments.toString(),
                    icon: CalendarCheck,
                    bgColor: 'bg-green-100',
                    iconColor: 'text-green-600'
                },
                {
                    label: 'Phòng khám & Dịch vụ',
                    value: `${truongKhoaStats.stats.totalRooms} / ${truongKhoaStats.stats.totalServices}`,
                    icon: Building2,
                    bgColor: 'bg-orange-100',
                    iconColor: 'text-orange-600'
                },
                {
                    label: 'Hiệu suất',
                    value: `${truongKhoaStats.stats.efficiency}%`,
                    icon: TrendingUp,
                    bgColor: 'bg-purple-100',
                    iconColor: 'text-purple-600'
                }
            ];
        }

        // Admin, Giám đốc, Nhân sự - Dữ liệu thật từ API
        if (['Quản trị viên (Admin)', 'Ban giám đốc', 'Phòng nhân sự'].includes(role) && adminStats) {
            const { tongQuan } = adminStats;

            if (role === 'Quản trị viên (Admin)') {
                return [
                    {
                        label: 'Tổng người dùng',
                        value: tongQuan.tongNguoiDung.toString(),
                        icon: Users,
                        bgColor: 'bg-blue-100',
                        iconColor: 'text-blue-600'
                    },
                    {
                        label: 'Người dùng mới (7 ngày)',
                        value: tongQuan.nguoiDungMoi.toString(),
                        icon: UserPlus,
                        bgColor: 'bg-green-100',
                        iconColor: 'text-green-600'
                    },
                    {
                        label: 'Lịch khám hôm nay',
                        value: tongQuan.lichKhamHomNay.toString(),
                        icon: Calendar,
                        bgColor: 'bg-orange-100',
                        iconColor: 'text-orange-600'
                    },
                    {
                        label: 'Doanh thu hôm nay',
                        value: `${parseFloat(tongQuan.doanhThuHomNay).toLocaleString('vi-VN')} ₫`,
                        icon: DollarSign,
                        bgColor: 'bg-purple-100',
                        iconColor: 'text-purple-600'
                    }
                ];
            }

            if (role === 'Ban giám đốc') {
                return [
                    {
                        label: 'Doanh thu tháng',
                        value: `${(parseFloat(tongQuan.doanhThuThang) / 1000000).toFixed(1)}M ₫`,
                        icon: DollarSign,
                        bgColor: 'bg-blue-100',
                        iconColor: 'text-blue-600'
                    },
                    {
                        label: 'Bệnh nhân',
                        value: tongQuan.tongBenhNhan.toString(),
                        icon: Users,
                        bgColor: 'bg-green-100',
                        iconColor: 'text-green-600'
                    },
                    {
                        label: 'Lịch hoàn thành',
                        value: `${tongQuan.tongLichHoanThanh}/${tongQuan.tongLichKham}`,
                        icon: CheckCircle,
                        bgColor: 'bg-orange-100',
                        iconColor: 'text-orange-600'
                    },
                    {
                        label: 'Bác sĩ',
                        value: tongQuan.tongBacSi.toString(),
                        icon: Stethoscope,
                        bgColor: 'bg-purple-100',
                        iconColor: 'text-purple-600'
                    }
                ];
            }

            if (role === 'Phòng nhân sự') {
                return [
                    {
                        label: 'Tổng nhân viên',
                        value: tongQuan.tongNguoiDung.toString(),
                        icon: Users,
                        bgColor: 'bg-blue-100',
                        iconColor: 'text-blue-600'
                    },
                    {
                        label: 'Bác sĩ',
                        value: tongQuan.tongBacSi.toString(),
                        icon: Stethoscope,
                        bgColor: 'bg-green-100',
                        iconColor: 'text-green-600'
                    },
                    {
                        label: 'Nhân viên mới (7 ngày)',
                        value: tongQuan.nguoiDungMoi.toString(),
                        icon: UserPlus,
                        bgColor: 'bg-orange-100',
                        iconColor: 'text-orange-600'
                    },
                    {
                        label: 'Lịch làm việc hôm nay',
                        value: tongQuan.lichKhamHomNay.toString(),
                        icon: CalendarCheck,
                        bgColor: 'bg-purple-100',
                        iconColor: 'text-purple-600'
                    }
                ];
            }
        }

        // Loading state
        return [
            { label: 'Đang tải...', value: '...', icon: Clock, bgColor: 'bg-gray-100', iconColor: 'text-gray-600' },
            { label: 'Đang tải...', value: '...', icon: Clock, bgColor: 'bg-gray-100', iconColor: 'text-gray-600' },
            { label: 'Đang tải...', value: '...', icon: Clock, bgColor: 'bg-gray-100', iconColor: 'text-gray-600' },
            { label: 'Đang tải...', value: '...', icon: Clock, bgColor: 'bg-gray-100', iconColor: 'text-gray-600' }
        ];
    };

    // Quick actions theo vai trò
    const getActionsForRole = () => {
        const role = user?.vai_tro || '';

        const allActions = {
            'Bác sĩ': [
                { title: 'Lịch làm việc', desc: 'Xem và quản lý lịch làm việc', icon: Calendar, color: 'bg-blue-100 text-blue-600', path: '/bac-si/lich-lam-viec' },
                { title: 'Bệnh nhân', desc: 'Danh sách bệnh nhân hôm nay', icon: Users, color: 'bg-green-100 text-green-600', path: '/bac-si/benh-nhan' },
                { title: 'Kê đơn thuốc', desc: 'Tạo và quản lý đơn thuốc', icon: FileText, color: 'bg-purple-100 text-purple-600', path: '/bac-si/ke-don' }
            ],
            'Lễ tân': [
                { title: 'Lịch khám', desc: 'Quản lý lịch hẹn khám bệnh', icon: Calendar, color: 'bg-blue-100 text-blue-600', path: '/le-tan/lich-kham' },
                { title: 'Thanh toán', desc: 'Xử lý thanh toán và hóa đơn', icon: CreditCard, color: 'bg-yellow-100 text-yellow-600', path: '/le-tan/thanh-toan' },
                { title: 'Bệnh nhân mới', desc: 'Đăng ký bệnh nhân mới', icon: UserPlus, color: 'bg-green-100 text-green-600', path: '/le-tan/lich-kham' }
            ],
            'Quản trị viên (Admin)': [
                { title: 'Quản lý người dùng', desc: 'Thêm, sửa, xóa người dùng', icon: Users, color: 'bg-blue-100 text-blue-600', path: '/quan-tri/nguoi-dung' },
                { title: 'Phân quyền', desc: 'Quản lý vai trò và quyền hạn', icon: Settings, color: 'bg-purple-100 text-purple-600', path: '/quan-tri/phan-quyen' },
                { title: 'Cài đặt hệ thống', desc: 'Cấu hình hệ thống', icon: Settings, color: 'bg-red-100 text-red-600', path: '/quan-tri/cai-dat' }
            ],
            'Trưởng khoa': [
                { title: 'Quản lý bác sĩ', desc: 'Danh sách bác sĩ trong khoa', icon: Stethoscope, color: 'bg-blue-100 text-blue-600', path: '/truong-khoa/bac-si' },
                { title: 'Chuyên khoa', desc: 'Quản lý các chuyên khoa', icon: Building2, color: 'bg-green-100 text-green-600', path: '/truong-khoa/chuyen-khoa' },
                { title: 'Báo cáo', desc: 'Báo cáo hiệu suất khoa', icon: BarChart3, color: 'bg-purple-100 text-purple-600', path: '/truong-khoa/bac-si' }
            ],
            'Phòng nhân sự': [
                { title: 'Quản lý nhân viên', desc: 'Danh sách và hồ sơ nhân viên', icon: Users, color: 'bg-blue-100 text-blue-600', path: '/nhan-su/nhan-vien' },
                { title: 'Lịch làm việc', desc: 'Xếp lịch làm việc nhân viên', icon: CalendarCheck, color: 'bg-green-100 text-green-600', path: '/nhan-su/lich-lam-viec' },
                { title: 'Tuyển dụng', desc: 'Quản lý tuyển dụng', icon: UserPlus, color: 'bg-purple-100 text-purple-600', path: '/nhan-su/nhan-vien' }
            ],
            'Ban giám đốc': [
                { title: 'Báo cáo tổng hợp', desc: 'Báo cáo toàn hệ thống', icon: BarChart3, color: 'bg-blue-100 text-blue-600', path: '/giam-doc/bao-cao' },
                { title: 'Thống kê', desc: 'Thống kê chi tiết', icon: TrendingUp, color: 'bg-green-100 text-green-600', path: '/giam-doc/thong-ke' },
                { title: 'Dashboard', desc: 'Tổng quan hoạt động', icon: Activity, color: 'bg-purple-100 text-purple-600', path: '/giam-doc/bao-cao' }
            ]
        };

        return allActions[role] || allActions['Bác sĩ'];
    };

    // Get icon for activity type
    const getActivityIcon = (type: string) => {
        switch (type) {
            case 'new':
                return { icon: Calendar, color: 'bg-blue-100 text-blue-600' };
            case 'confirmed':
                return { icon: CheckCircle, color: 'bg-green-100 text-green-600' };
            case 'completed':
                return { icon: CheckCircle, color: 'bg-purple-100 text-purple-600' };
            case 'cancelled':
                return { icon: XCircle, color: 'bg-red-100 text-red-600' };
            default:
                return { icon: Calendar, color: 'bg-gray-100 text-gray-600' };
        }
    };

    const stats = getStatsForRole();
    const actions = getActionsForRole();

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl shadow-lg p-8 mb-6">
                <h2 className="text-3xl font-bold mb-2">Xin chào, {user?.ho_ten}!</h2>
                <p className="text-blue-100 text-lg">
                    Chào mừng bạn đến với hệ thống quản lý phòng khám. Hãy bắt đầu công việc của bạn hôm nay.
                </p>
                <p className="mt-2 text-sm bg-white/20 inline-block px-4 py-1 rounded-full">
                    Vai trò: <span className="font-semibold">{user?.vai_tro}</span>
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-16 h-16 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                                    <Icon className={`w-8 h-8 ${stat.iconColor}`} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
                                    <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Quick Actions */}
            <div className="mb-6">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Chức năng nhanh</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {actions.map((action, index) => {
                        const Icon = action.icon;
                        return (
                            <div
                                key={index}
                                onClick={() => navigate(action.path)}
                                className="bg-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-blue-500"
                            >
                                <div className={`w-16 h-16 ${action.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                                    <Icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-lg font-semibold text-gray-800 text-center mb-2">
                                    {action.title}
                                </h3>
                                <p className="text-sm text-gray-600 text-center">
                                    {action.desc}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Recent Activities */}
            <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Hoạt động gần đây</h2>
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    {recentActivities.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                            <p>Chưa có hoạt động nào gần đây</p>
                        </div>
                    ) : (
                        recentActivities.map((activity, index) => {
                            const { icon: Icon, color } = getActivityIcon(activity.type);
                            return (
                                <div
                                    key={activity.id}
                                    className={`flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors ${index !== recentActivities.length - 1 ? 'border-b border-gray-200' : ''
                                        }`}
                                >
                                    <div className={`w-12 h-12 ${color} rounded-full flex items-center justify-center flex-shrink-0`}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-gray-800 text-sm">
                                            {activity.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 truncate">
                                            {activity.desc}
                                        </p>
                                    </div>
                                    <div className="text-sm text-gray-500 flex-shrink-0">
                                        {activity.time}
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
