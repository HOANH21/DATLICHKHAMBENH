import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Link } from 'react-router-dom';
import { Calendar, FileText, Clock, CheckCircle, XCircle, AlertCircle, Users, Activity } from 'lucide-react';
import appointmentApi from '@/api/appointmentApi';

interface AppointmentStats {
    total: number;
    pending: number;
    confirmed: number;
    completed: number;
    cancelled: number;
}

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState<AppointmentStats>({
        total: 0,
        pending: 0,
        confirmed: 0,
        completed: 0,
        cancelled: 0
    });
    const [upcomingAppointments, setUpcomingAppointments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            // Lấy danh sách lịch hẹn
            const response: any = await appointmentApi.layLichSuDatLich();

            if (response.success && response.data) {
                const appointments = response.data.dat_lich || response.data;

                // Tính toán thống kê
                const statsData = {
                    total: appointments.length,
                    pending: appointments.filter((a: any) => a.trang_thai === 'Chờ xác nhận').length,
                    confirmed: appointments.filter((a: any) => a.trang_thai === 'Đã xác nhận').length,
                    completed: appointments.filter((a: any) => a.trang_thai === 'Hoàn thành').length,
                    cancelled: appointments.filter((a: any) => a.trang_thai === 'Đã hủy').length,
                };

                setStats(statsData);

                // Lấy 5 lịch hẹn sắp tới
                const upcoming = appointments
                    .filter((a: any) => a.trang_thai !== 'Đã hủy' && a.trang_thai !== 'Hoàn thành')
                    .sort((a: any, b: any) => new Date(a.ngay_kham).getTime() - new Date(b.ngay_kham).getTime())
                    .slice(0, 5);

                setUpcomingAppointments(upcoming);
            }
        } catch (error) {
            console.error('Lỗi tải dữ liệu dashboard:', error);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        { title: 'Tổng lịch hẹn', value: stats.total, icon: Calendar, color: 'bg-primary-teal', textColor: 'text-primary-teal' },
        { title: 'Chờ xác nhận', value: stats.pending, icon: Clock, color: 'bg-[#FFB74D]', textColor: 'text-[#FFB74D]' },
        { title: 'Đã xác nhận', value: stats.confirmed, icon: CheckCircle, color: 'bg-primary-400', textColor: 'text-primary-500' },
        { title: 'Đã hủy', value: stats.cancelled, icon: XCircle, color: 'bg-[#EF9A9A]', textColor: 'text-[#EF9A9A]' },
    ];

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('vi-VN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-teal"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <div className="bg-gradient-to-br from-primary-cyan to-primary-teal rounded-3xl p-8 text-white shadow-[0_8px_30px_rgba(125,211,192,0.3)]">
                <h1 className="text-2xl md:text-3xl font-bold mb-2">
                    Xin chào, {user?.ho_ten}! 👋
                </h1>
                <p className="text-white text-opacity-90">
                    Chào mừng bạn đến với hệ thống đặt lịch khám bệnh
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card, index) => (
                    <div key={index} className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-[#757575] text-sm font-medium">{card.title}</p>
                                <p className={`text-3xl font-bold ${card.textColor} mt-2`}>
                                    {card.value}
                                </p>
                            </div>
                            <div className={`${card.color} p-3 rounded-2xl shadow-lg`}>
                                <card.icon className="text-white" size={24} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Link
                    to="/dat-lich"
                    className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 border-2 border-transparent hover:border-primary-teal"
                >
                    <div className="flex items-center gap-4">
                        <div className="bg-primary-teal bg-opacity-20 p-3 rounded-2xl">
                            <Calendar className="text-primary-teal" size={24} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-[#424242]">Đặt lịch khám mới</h3>
                            <p className="text-sm text-[#757575]">Đặt lịch hẹn với bác sĩ</p>
                        </div>
                    </div>
                </Link>

                <Link
                    to="/ho-so-benh-an"
                    className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 border-2 border-transparent hover:border-primary-400"
                >
                    <div className="flex items-center gap-4">
                        <div className="bg-primary-400 bg-opacity-20 p-3 rounded-2xl">
                            <FileText className="text-primary-500" size={24} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-[#424242]">Hồ sơ bệnh án</h3>
                            <p className="text-sm text-[#757575]">Xem lịch sử khám bệnh</p>
                        </div>
                    </div>
                </Link>

                <Link
                    to="/thanh-toan"
                    className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 border-2 border-transparent hover:border-secondary-400"
                >
                    <div className="flex items-center gap-4">
                        <div className="bg-secondary-400 bg-opacity-20 p-3 rounded-2xl">
                            <Activity className="text-secondary-500" size={24} />
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-800">Thanh toán</h3>
                            <p className="text-sm text-gray-500">Xem và thanh toán hóa đơn</p>
                        </div>
                    </div>
                </Link>
            </div>

            {/* Upcoming Appointments */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-[#424242]">Lịch hẹn sắp tới</h2>
                    <Link to="/lich-su-dat-lich" className="text-primary-teal hover:text-primary-dark text-sm font-semibold transition-colors duration-300">
                        Xem tất cả →
                    </Link>
                </div>

                {upcomingAppointments.length === 0 ? (
                    <div className="text-center py-12 text-[#757575]">
                        <Calendar className="mx-auto mb-4 text-primary-teal" size={56} />
                        <p className="text-lg mb-3">Bạn chưa có lịch hẹn nào</p>
                        <Link to="/dat-lich" className="inline-block bg-gradient-to-r from-primary-cyan to-primary-teal text-white px-6 py-2.5 rounded-full font-medium hover:shadow-[0_8px_20px_rgba(125,211,192,0.4)] transition-all duration-300 hover:-translate-y-0.5">
                            Đặt lịch ngay
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {upcomingAppointments.map((appointment) => (
                            <div
                                key={appointment.id}
                                className="flex items-center justify-between p-5 border-2 border-[#F5F5F5] rounded-2xl hover:border-primary-teal hover:shadow-[0_8px_20px_rgba(125,211,192,0.15)] transition-all duration-300"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="bg-primary-teal bg-opacity-20 p-3 rounded-2xl">
                                        <Users className="text-primary-teal" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-[#424242] text-lg">
                                            {appointment.bacSi?.nguoiDung?.ho_ten || 'Đang cập nhật'}
                                        </h3>
                                        <p className="text-sm text-[#757575] mt-1">
                                            {formatDate(appointment.ngay_kham)} - {appointment.gio_kham}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <span className={`px-4 py-2 rounded-full text-xs font-semibold ${appointment.trang_thai === 'Đã xác nhận'
                                        ? 'bg-[#A5D6A7] bg-opacity-20 text-[#A5D6A7]'
                                        : 'bg-[#FFB74D] bg-opacity-20 text-[#FFB74D]'
                                        }`}>
                                        {appointment.trang_thai}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
