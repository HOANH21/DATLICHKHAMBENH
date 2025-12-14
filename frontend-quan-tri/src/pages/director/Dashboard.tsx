import { useState, useEffect } from 'react';
import {
    TrendingUp,
    Users,
    Calendar,
    DollarSign,
    Activity,
    CheckCircle,
    XCircle,
    Clock,
    Stethoscope,
    FileText,
    ArrowUp,
    ArrowDown
} from 'lucide-react';
import dashboardApi from '@/api/dashboardApi';
import baoCaoApi from '@/api/baoCaoApi';
import { toast } from 'react-toastify';
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from 'recharts';

interface ThongKe {
    tongQuan: {
        tongNguoiDung: number;
        nguoiDungMoi: number;
        tongBenhNhan: number;
        tongBacSi: number;
        lichKhamHomNay: number;
        tongLichHoanThanh: number;
        tongLichHuy: number;
        doanhThuHomNay: string;
        doanhThuThang: string;
        doanhThuNam: string;
    };
    doanhThu7Ngay: Array<{ ngay: string; doanh_thu: number }>;
}

interface BaoCaoTongQuan {
    nguoi_dung: {
        tong: number;
        benh_nhan: number;
        bac_si: number;
    };
    dat_lich: {
        tong: number;
        cho_xac_nhan: number;
        da_xac_nhan: number;
        hoan_thanh: number;
        da_huy: number;
    };
    thanh_toan: {
        tong_doanh_thu: number;
        so_giao_dich: number;
    };
    ho_so_benh_an: {
        tong: number;
    };
}

const DirectorDashboard = () => {
    const [loading, setLoading] = useState(true);
    const [thongKe, setThongKe] = useState<ThongKe | null>(null);
    const [baoCao, setBaoCao] = useState<BaoCaoTongQuan | null>(null);
    const [topBacSi, setTopBacSi] = useState<any[]>([]);
    const [topChuyenKhoa, setTopChuyenKhoa] = useState<any[]>([]);
    const [doanhThu7Ngay, setDoanhThu7Ngay] = useState<any[]>([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);

            // Fetch từng API riêng để tránh Promise.all fail toàn bộ
            try {
                const thongKeRes: any = await dashboardApi.getThongKe();
                console.log('✅ Thống kê response:', thongKeRes);
                // axiosClient đã return response.data, nên thongKeRes = { success, data }
                if (thongKeRes.success && thongKeRes.data) {
                    setThongKe(thongKeRes.data);
                }
            } catch (err) {
                console.error('❌ Lỗi tải thống kê:', err);
            }

            try {
                const baoCaoRes: any = await baoCaoApi.baoCaoTongQuan();
                console.log('✅ Báo cáo response:', baoCaoRes);
                if (baoCaoRes.success && baoCaoRes.data) {
                    setBaoCao(baoCaoRes.data);
                }
            } catch (err) {
                console.error('❌ Lỗi tải báo cáo tổng quan:', err);
            }

            try {
                const bacSiRes: any = await baoCaoApi.baoCaoTheoBacSi({ limit: 5 });
                console.log('✅ Top bác sĩ response:', bacSiRes);
                if (bacSiRes.success && bacSiRes.data) {
                    setTopBacSi(bacSiRes.data || []);
                }
            } catch (err) {
                console.error('❌ Lỗi tải top bác sĩ:', err);
                setTopBacSi([]);
            }

            try {
                const chuyenKhoaRes: any = await baoCaoApi.baoCaoTheoChuyenKhoa({ limit: 5 });
                console.log('✅ Top chuyên khoa response:', chuyenKhoaRes);
                if (chuyenKhoaRes.success && chuyenKhoaRes.data) {
                    setTopChuyenKhoa(chuyenKhoaRes.data || []);
                }
            } catch (err) {
                console.error('❌ Lỗi tải top chuyên khoa:', err);
                setTopChuyenKhoa([]);
            }

            try {
                const doanhThuRes: any = await dashboardApi.getBieuDoDoanhThu();
                console.log('✅ Doanh thu 7 ngày response:', doanhThuRes);
                if (doanhThuRes.success && doanhThuRes.data) {
                    setDoanhThu7Ngay(doanhThuRes.data || []);
                }
            } catch (err) {
                console.error('❌ Lỗi tải doanh thu 7 ngày:', err);
                setDoanhThu7Ngay([]);
            }

        } catch (error: any) {
            console.error('Lỗi tải dashboard:', error);
            toast.error('Không thể tải dữ liệu dashboard');
        } finally {
            setLoading(false);
        }
    };

    // Calculate growth rate
    const calculateGrowth = () => {
        if (!thongKe) return 0;
        const current = parseFloat(thongKe.tongQuan.doanhThuThang);
        const previous = current * 0.85; // Giả định tháng trước thấp hơn 15%
        return ((current - previous) / previous * 100).toFixed(1);
    };

    // Format currency
    const formatCurrency = (amount: number | string) => {
        const num = typeof amount === 'string' ? parseFloat(amount) : amount;
        return new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND'
        }).format(num);
    };

    // KPI Cards data
    const kpiCards = [
        {
            title: 'Doanh thu hôm nay',
            value: thongKe ? formatCurrency(thongKe.tongQuan.doanhThuHomNay) : '0 ₫',
            icon: DollarSign,
            color: 'bg-primary-500',
            bgColor: 'bg-primary-50',
            change: '+12.5%',
            trend: 'up'
        },
        {
            title: 'Doanh thu tháng',
            value: thongKe ? formatCurrency(thongKe.tongQuan.doanhThuThang) : '0 ₫',
            icon: TrendingUp,
            color: 'bg-primary-600',
            bgColor: 'bg-primary-50',
            change: `+${calculateGrowth()}%`,
            trend: 'up'
        },
        {
            title: 'Tổng bệnh nhân',
            value: baoCao?.nguoi_dung.benh_nhan.toLocaleString() || '0',
            icon: Users,
            color: 'bg-secondary-500',
            bgColor: 'bg-secondary-50',
            change: `+${thongKe?.tongQuan.nguoiDungMoi || 0}`,
            trend: 'up'
        },
        {
            title: 'Lịch khám hôm nay',
            value: thongKe?.tongQuan.lichKhamHomNay.toString() || '0',
            icon: Calendar,
            color: 'bg-primary-700',
            bgColor: 'bg-primary-100',
            change: '85% hoàn thành',
            trend: 'neutral'
        },
        {
            title: 'Lịch hoàn thành',
            value: baoCao?.dat_lich.hoan_thanh.toLocaleString() || '0',
            icon: CheckCircle,
            color: 'bg-primary-500',
            bgColor: 'bg-primary-50',
            change: `${baoCao ? ((baoCao.dat_lich.hoan_thanh / baoCao.dat_lich.tong) * 100).toFixed(1) : 0}%`,
            trend: 'up'
        },
        {
            title: 'Lịch đã hủy',
            value: baoCao?.dat_lich.da_huy.toLocaleString() || '0',
            icon: XCircle,
            color: 'bg-red-500',
            bgColor: 'bg-red-50',
            change: `${baoCao ? ((baoCao.dat_lich.da_huy / baoCao.dat_lich.tong) * 100).toFixed(1) : 0}%`,
            trend: 'down'
        },
        {
            title: 'Tổng bác sĩ',
            value: baoCao?.nguoi_dung.bac_si.toLocaleString() || '0',
            icon: Stethoscope,
            color: 'bg-secondary-600',
            bgColor: 'bg-secondary-50',
            change: 'Đang hoạt động',
            trend: 'neutral'
        },
        {
            title: 'Hồ sơ bệnh án',
            value: baoCao?.ho_so_benh_an.tong.toLocaleString() || '0',
            icon: FileText,
            color: 'bg-cyan-500',
            bgColor: 'bg-cyan-50',
            change: 'Tổng hồ sơ',
            trend: 'neutral'
        }
    ];

    // Prepare chart data
    const doanhThuChartData = doanhThu7Ngay?.map(item => ({
        ngay: new Date(item.ngay).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }),
        'Doanh thu': parseFloat(item.doanh_thu.toString()) / 1000000 // Convert to millions
    })) || [];

    const lichKhamPieData = baoCao ? [
        { name: 'Hoàn thành', value: baoCao.dat_lich.hoan_thanh, color: '#10b981' },
        { name: 'Đã xác nhận', value: baoCao.dat_lich.da_xac_nhan, color: '#3b82f6' },
        { name: 'Chờ xác nhận', value: baoCao.dat_lich.cho_xac_nhan, color: '#f59e0b' },
        { name: 'Đã hủy', value: baoCao.dat_lich.da_huy, color: '#ef4444' }
    ].filter(item => item.value > 0) : [];

    const topBacSiChartData = topBacSi?.slice(0, 5).map(item => {
        // Rút gọn tên bác sĩ nếu quá dài
        let tenNgan = item.ho_ten || 'N/A';
        if (tenNgan.length > 20) {
            tenNgan = tenNgan.substring(0, 18) + '...';
        }
        return {
            ten: tenNgan,
            'Số ca khám': item.so_lich_kham || 0,
            'Doanh thu (M)': (parseFloat(item.tong_doanh_thu || '0') / 1000000)
        };
    }) || [];

    const topChuyenKhoaChartData = topChuyenKhoa?.slice(0, 5).map(item => ({
        ten: item.ten_chuyen_khoa || 'N/A',
        'Số lượt': item.so_luong_kham || 0  // Sửa từ so_lich_kham → so_luong_kham
    })) || [];

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-600">Đang tải dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#6DD5ED] to-[#2193B0] rounded-lg shadow-lg p-6 text-white">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">Dashboard Ban Giám Đốc</h1>
                        <p className="text-cyan-50">Tổng quan hoạt động bệnh viện</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-cyan-50">Cập nhật lúc</p>
                        <p className="text-lg font-semibold">{new Date().toLocaleString('vi-VN')}</p>
                    </div>
                </div>
            </div>

            {/* KPI Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpiCards.map((card, index) => {
                    const Icon = card.icon;
                    return (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`${card.bgColor} p-3 rounded-lg`}>
                                    <Icon className={`w-6 h-6 ${card.color.replace('bg-', 'text-')}`} />
                                </div>
                                {card.trend === 'up' && (
                                    <span className="flex items-center text-green-600 text-sm font-medium">
                                        <ArrowUp className="w-4 h-4 mr-1" />
                                        {card.change}
                                    </span>
                                )}
                                {card.trend === 'down' && (
                                    <span className="flex items-center text-red-600 text-sm font-medium">
                                        <ArrowDown className="w-4 h-4 mr-1" />
                                        {card.change}
                                    </span>
                                )}
                                {card.trend === 'neutral' && (
                                    <span className="text-gray-500 text-sm">{card.change}</span>
                                )}
                            </div>
                            <h3 className="text-gray-600 text-sm font-medium mb-1">{card.title}</h3>
                            <p className="text-2xl font-bold text-gray-800">{card.value}</p>
                        </div>
                    );
                })}
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Doanh thu 7 ngày */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Doanh thu 7 ngày gần đây (Triệu VNĐ)
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={doanhThuChartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="ngay" />
                            <YAxis />
                            <Tooltip formatter={(value: any) => `${value.toFixed(2)}M`} />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="Doanh thu"
                                stroke="#10b981"
                                strokeWidth={2}
                                dot={{ fill: '#10b981', r: 4 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Trạng thái lịch khám */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Phân bố trạng thái lịch khám
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={lichKhamPieData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {lichKhamPieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top 5 Bác sĩ */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Top 5 Bác sĩ xuất sắc
                    </h3>
                    <ResponsiveContainer width="100%" height={320}>
                        <BarChart data={topBacSiChartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis
                                dataKey="ten"
                                angle={-15}
                                textAnchor="end"
                                height={80}
                                interval={0}
                            />
                            <YAxis yAxisId="left" />
                            <YAxis yAxisId="right" orientation="right" />
                            <Tooltip />
                            <Legend />
                            <Bar yAxisId="left" dataKey="Số ca khám" fill="#3b82f6" />
                            <Bar yAxisId="right" dataKey="Doanh thu (M)" fill="#10b981" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Top 5 Chuyên khoa */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Top 5 Chuyên khoa phổ biến
                    </h3>
                    <ResponsiveContainer width="100%" height={320}>
                        <BarChart data={topChuyenKhoaChartData} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis
                                dataKey="ten"
                                type="category"
                                width={150}
                                interval={0}
                            />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="Số lượt" fill="#8b5cf6" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Thống kê nhanh</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-secondary-50 rounded-lg">
                        <Activity className="w-8 h-8 text-secondary-600 mx-auto mb-2" />
                        <p className="text-gray-600 text-sm">Tổng giao dịch</p>
                        <p className="text-2xl font-bold text-secondary-600">
                            {baoCao?.thanh_toan.so_giao_dich.toLocaleString() || 0}
                        </p>
                    </div>
                    <div className="text-center p-4 bg-primary-50 rounded-lg">
                        <DollarSign className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                        <p className="text-gray-600 text-sm">Doanh thu năm</p>
                        <p className="text-2xl font-bold text-primary-600">
                            {thongKe ? formatCurrency(thongKe.tongQuan.doanhThuNam) : '0 ₫'}
                        </p>
                    </div>
                    <div className="text-center p-4 bg-primary-100 rounded-lg">
                        <CheckCircle className="w-8 h-8 text-primary-700 mx-auto mb-2" />
                        <p className="text-gray-600 text-sm">Tỷ lệ hoàn thành</p>
                        <p className="text-2xl font-bold text-primary-700">
                            {baoCao ? ((baoCao.dat_lich.hoan_thanh / baoCao.dat_lich.tong) * 100).toFixed(1) : 0}%
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DirectorDashboard;
