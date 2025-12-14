import { useState, useEffect } from 'react';
import {
    Stethoscope,
    Users,
    TrendingUp,
    Award,
    Activity,
    Building2,
    Star,
    Target
} from 'lucide-react';
import baoCaoApi from '@/api/baoCaoApi';
import { toast } from 'react-toastify';
import {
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
    ResponsiveContainer,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    Radar
} from 'recharts';

interface BacSiStats {
    bac_si_id: number;
    ho_ten: string;
    so_lich_kham: number;
    tong_doanh_thu: string;
    trung_binh_gia_kham: string;
}

interface ChuyenKhoaStats {
    chuyen_khoa_id: number;
    ten_chuyen_khoa: string;
    so_luong_kham: number; // API trả về so_luong_kham, không phải so_lich_kham
    tong_doanh_thu?: string;
}

interface DichVuStats {
    id: number;
    ten_dich_vu: string;
    gia_dich_vu: string;
    mo_ta: string | null;
    so_lan_su_dung: number; // API trả về so_lan_su_dung (tạm thời = 0)
}

const DirectorStatistics = () => {
    const [loading, setLoading] = useState(true);
    const [bacSiStats, setBacSiStats] = useState<BacSiStats[]>([]);
    const [chuyenKhoaStats, setChuyenKhoaStats] = useState<ChuyenKhoaStats[]>([]);
    const [dichVuStats, setDichVuStats] = useState<DichVuStats[]>([]);

    useEffect(() => {
        fetchStatistics();
    }, []);

    const fetchStatistics = async () => {
        try {
            setLoading(true);

            const [bacSiRes, chuyenKhoaRes, dichVuRes] = await Promise.all([
                baoCaoApi.baoCaoTheoBacSi({ limit: 10 }),
                baoCaoApi.baoCaoTheoChuyenKhoa({ limit: 10 }),
                baoCaoApi.baoCaoDichVuPhoBien({ limit: 10 })
            ]);

            console.log('📊 Statistics Response:', {
                bacSi: bacSiRes,
                chuyenKhoa: chuyenKhoaRes,
                dichVu: dichVuRes
            });

            // AxiosClient đã unwrap response.data, nên:
            // bacSiRes = { success: true, data: [...] }
            // Chúng ta cần truy cập bacSiRes.data KHÔNG phải bacSiRes.data.data
            setBacSiStats(bacSiRes.data || []);
            setChuyenKhoaStats(chuyenKhoaRes.data || []);
            setDichVuStats(dichVuRes.data || []);
        } catch (error: any) {
            console.error('Lỗi tải thống kê:', error);
            toast.error('Không thể tải thống kê');
        } finally {
            setLoading(false);
        }
    };

    // Prepare chart data
    const topBacSiChart = bacSiStats.slice(0, 5).map(item => ({
        ten: item.ho_ten || 'N/A',
        'Số ca khám': item.so_lich_kham || 0,
        'Doanh thu (M)': (parseFloat(item.tong_doanh_thu || '0') / 1000000).toFixed(2)
    }));

    const chuyenKhoaChart = chuyenKhoaStats.map(item => ({
        name: item.ten_chuyen_khoa || 'N/A',
        value: item.so_luong_kham || 0,
        doanhthu: parseFloat(item.tong_doanh_thu || '0')
    }));

    const dichVuChart = dichVuStats.slice(0, 5).map(item => ({
        ten: item.ten_dich_vu || 'N/A',
        'Lượt sử dụng': item.so_lan_su_dung || 0
    }));

    // Performance radar data (Top 5 bác sĩ)
    const radarData = bacSiStats.slice(0, 5).map(item => ({
        bacsi: item.ho_ten?.split(' ').pop() || 'BS',
        'Số ca': item.so_lich_kham || 0,
        'Doanh thu (M)': parseFloat(item.tong_doanh_thu || '0') / 1000000
    }));

    const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-600">Đang tải thống kê...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-[#6DD5ED] to-[#2193B0] rounded-lg shadow-lg p-6 text-white">
                <h1 className="text-3xl font-bold mb-2">Thống kê Hoạt động Chi tiết</h1>
                <p className="text-cyan-50">Phân tích hiệu suất bác sĩ, chuyên khoa và dịch vụ</p>
            </div>

            {/* Top Performers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Top Bác sĩ */}
                <div className="bg-gradient-to-br from-[#7DD3C0] to-[#00B199] rounded-lg shadow-md p-6 text-white">
                    <div className="flex items-center gap-3 mb-4">
                        <Award className="w-10 h-10" />
                        <div>
                            <h3 className="text-lg font-semibold">Bác sĩ xuất sắc nhất</h3>
                            <p className="text-sm text-cyan-50">Tháng này</p>
                        </div>
                    </div>
                    {bacSiStats[0] && (
                        <div>
                            <p className="text-2xl font-bold mb-2">{bacSiStats[0].ho_ten}</p>
                            <div className="space-y-1 text-sm">
                                <p>{bacSiStats[0].so_lich_kham} ca khám</p>
                                <p className="font-semibold">
                                    {parseFloat(bacSiStats[0].tong_doanh_thu).toLocaleString()} ₫
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Top Chuyên khoa */}
                <div className="bg-gradient-to-br from-[#4FC3F7] to-[#0288D1] rounded-lg shadow-md p-6 text-white">
                    <div className="flex items-center gap-3 mb-4">
                        <Building2 className="w-10 h-10" />
                        <div>
                            <h3 className="text-lg font-semibold">Chuyên khoa phổ biến</h3>
                            <p className="text-sm text-blue-50">Nhiều lượt khám nhất</p>
                        </div>
                    </div>
                    {chuyenKhoaStats[0] && (
                        <div>
                            <p className="text-2xl font-bold mb-2">{chuyenKhoaStats[0].ten_chuyen_khoa}</p>
                            <div className="space-y-1 text-sm">
                                <p>{chuyenKhoaStats[0].so_luong_kham} lượt khám</p>
                                <p className="font-semibold">
                                    {parseFloat(chuyenKhoaStats[0].tong_doanh_thu).toLocaleString()} ₫
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Top Dịch vụ */}
                <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-lg shadow-md p-6 text-white">
                    <div className="flex items-center gap-3 mb-4">
                        <Star className="w-10 h-10" />
                        <div>
                            <h3 className="text-lg font-semibold">Dịch vụ được ưa chuộng</h3>
                            <p className="text-sm text-orange-100">Nhiều lượt sử dụng</p>
                        </div>
                    </div>
                    {dichVuStats[0] && (
                        <div>
                            <p className="text-2xl font-bold mb-2">{dichVuStats[0].ten_dich_vu}</p>
                            <div className="space-y-1 text-sm">
                                <p>{dichVuStats[0].so_lan_su_dung} lượt sử dụng</p>
                                <p className="font-semibold">
                                    {parseFloat(dichVuStats[0].gia_dich_vu).toLocaleString()} ₫
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top 5 Bác sĩ - Bar Chart */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Stethoscope className="w-6 h-6 text-blue-600" />
                        <h3 className="text-lg font-bold text-gray-800">Top 5 Bác sĩ hiệu suất cao</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={topBacSiChart}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="ten" />
                            <YAxis yAxisId="left" />
                            <YAxis yAxisId="right" orientation="right" />
                            <Tooltip />
                            <Legend />
                            <Bar yAxisId="left" dataKey="Số ca khám" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                            <Bar yAxisId="right" dataKey="Doanh thu (M)" fill="#10b981" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Chuyên khoa - Pie Chart */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Building2 className="w-6 h-6 text-purple-600" />
                        <h3 className="text-lg font-bold text-gray-800">Phân bố theo Chuyên khoa</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={350}>
                        <PieChart>
                            <Pie
                                data={chuyenKhoaChart}
                                cx="50%"
                                cy="50%"
                                labelLine={true}
                                label={({ name, percent }) => {
                                    // Rút ngắn tên nếu quá dài
                                    const shortName = name.length > 15 ? name.substring(0, 12) + '...' : name;
                                    return `${shortName} ${(percent * 100).toFixed(0)}%`;
                                }}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {chuyenKhoaChart.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value: any) => `${value} lượt`} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Dịch vụ - Bar Chart */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Activity className="w-6 h-6 text-orange-600" />
                        <h3 className="text-lg font-bold text-gray-800">Dịch vụ phổ biến (Top 8)</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={dichVuChart} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis dataKey="ten" type="category" width={150} />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="Lượt sử dụng" fill="#f59e0b" radius={[0, 8, 8, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Performance Radar */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Target className="w-6 h-6 text-pink-600" />
                        <h3 className="text-lg font-bold text-gray-800">So sánh hiệu suất (Top 5 BS)</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={350}>
                        <RadarChart data={radarData}>
                            <PolarGrid />
                            <PolarAngleAxis dataKey="bacsi" />
                            <PolarRadiusAxis />
                            <Radar name="Số ca" dataKey="Số ca" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                            <Radar name="Doanh thu (M)" dataKey="Doanh thu (M)" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                            <Legend />
                            <Tooltip />
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Detailed Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Bảng Bác sĩ */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Chi tiết Bác sĩ (Top 10)</h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bác sĩ</th>
                                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Ca khám</th>
                                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Doanh thu</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {bacSiStats.map((item, index) => (
                                    <tr key={index} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 text-sm text-gray-900">
                                            <div className="flex items-center gap-2">
                                                {index < 3 && <Award className="w-4 h-4 text-yellow-500" />}
                                                {item.ho_ten}
                                            </div>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-right text-blue-600 font-semibold">
                                            {item.so_lich_kham}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-right text-green-600 font-semibold">
                                            {parseFloat(item.tong_doanh_thu).toLocaleString('vi-VN')} ₫
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Bảng Chuyên khoa */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Chi tiết Chuyên khoa</h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Chuyên khoa</th>
                                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Lượt khám</th>
                                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Doanh thu</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {chuyenKhoaStats.map((item, index) => (
                                    <tr key={index} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 text-sm text-gray-900">
                                            {item.ten_chuyen_khoa}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-right text-blue-600 font-semibold">
                                            {item.so_luong_kham}
                                        </td>
                                        <td className="px-4 py-3 text-sm text-right text-green-600 font-semibold">
                                            {item.tong_doanh_thu ? parseFloat(item.tong_doanh_thu).toLocaleString('vi-VN') + ' ₫' : 'N/A'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DirectorStatistics;
