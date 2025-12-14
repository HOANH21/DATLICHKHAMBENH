import { useState, useEffect } from 'react';
import { Calendar, Users, FileText, TrendingUp, BarChart3, Activity } from 'lucide-react';
import { toast } from 'react-toastify';
import axiosClient from '@/api/axiosClient';

interface ThongKe {
    tong_benh_nhan_kham: number;
    benh_nhan_moi: number;
    tong_lich_kham: number;
    lich_kham_hoan_thanh: number;
    lich_kham_huy: number;
    ty_le_hoan_thanh: number;
    danh_gia_trung_binh: number;
    tong_danh_gia: number;
}

interface ThongKeTheoThang {
    thang: string;
    so_luong: number;
}

const ThongKeBacSi = () => {
    const [loading, setLoading] = useState(false);
    const [thongKe, setThongKe] = useState<ThongKe>({
        tong_benh_nhan_kham: 0,
        benh_nhan_moi: 0,
        tong_lich_kham: 0,
        lich_kham_hoan_thanh: 0,
        lich_kham_huy: 0,
        ty_le_hoan_thanh: 0,
        danh_gia_trung_binh: 0,
        tong_danh_gia: 0
    });
    const [thongKeTheoThang, setThongKeTheoThang] = useState<ThongKeTheoThang[]>([]);
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

    useEffect(() => {
        fetchThongKe();
        fetchThongKeTheoThang();
    }, [selectedYear]);

    const fetchThongKe = async () => {
        try {
            setLoading(true);
            const response = await axiosClient.get(
                `/bac-si/thong-ke?nam=${selectedYear}`
            );

            // Backend trả về: { success: true, data: {...} }
            // axiosClient unwrap response.data thành: { success: true, data: {...} }
            if (response && response.success && response.data) {
                setThongKe(response.data);
            } else {
                console.log('Response không hợp lệ:', response);
                setThongKe({
                    tong_benh_nhan_kham: 0,
                    benh_nhan_moi: 0,
                    tong_lich_kham: 0,
                    lich_kham_hoan_thanh: 0,
                    lich_kham_huy: 0,
                    ty_le_hoan_thanh: 0,
                    danh_gia_trung_binh: 0,
                    tong_danh_gia: 0
                });
            }
        } catch (error: any) {
            console.error('Lỗi khi tải thống kê:', error);
            toast.error('Không thể tải thống kê');
            // Set default để tránh NaN
            setThongKe({
                tong_benh_nhan_kham: 0,
                benh_nhan_moi: 0,
                tong_lich_kham: 0,
                lich_kham_hoan_thanh: 0,
                lich_kham_huy: 0,
                ty_le_hoan_thanh: 0,
                danh_gia_trung_binh: 0,
                tong_danh_gia: 0
            });
        } finally {
            setLoading(false);
        }
    };

    const fetchThongKeTheoThang = async () => {
        try {
            const response = await axiosClient.get(
                `/bac-si/thong-ke/theo-thang?nam=${selectedYear}`
            );

            if (response && response.success && response.data) {
                setThongKeTheoThang(response.data);
            } else {
                console.log('Response monthly không hợp lệ:', response);
                setThongKeTheoThang([]);
            }
        } catch (error: any) {
            console.error('Lỗi khi tải thống kê theo tháng:', error);
            setThongKeTheoThang([]);
        }
    };

    const renderStars = (rating: number) => {
        const stars = [];
        for (let i = 1; i <= 5; i++) {
            stars.push(
                <span key={i} className={i <= rating ? 'text-yellow-400' : 'text-gray-300'}>
                    ★
                </span>
            );
        }
        return stars;
    };

    const getMaxValue = () => {
        return Math.max(...thongKeTheoThang.map(item => item.so_luong), 1);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Thống kê cá nhân</h1>
                    <p className="text-gray-600 mt-1">Xem báo cáo và thống kê hoạt động khám bệnh</p>
                </div>
                <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                    {[2024, 2025, 2026].map(year => (
                        <option key={year} value={year}>Năm {year}</option>
                    ))}
                </select>
            </div>

            {loading ? (
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="text-gray-600 mt-2">Đang tải thống kê...</p>
                </div>
            ) : (
                <>
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Tổng bệnh nhân */}
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-blue-100 text-sm">Tổng bệnh nhân</p>
                                    <p className="text-3xl font-bold mt-2">{thongKe.tong_benh_nhan_kham || 0}</p>
                                    <p className="text-blue-100 text-xs mt-1">
                                        {thongKe.benh_nhan_moi || 0} bệnh nhân mới
                                    </p>
                                </div>
                                <Users className="text-blue-200" size={40} />
                            </div>
                        </div>

                        {/* Tổng lịch khám */}
                        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-green-100 text-sm">Tổng lịch khám</p>
                                    <p className="text-3xl font-bold mt-2">{thongKe.tong_lich_kham || 0}</p>
                                    <p className="text-green-100 text-xs mt-1">
                                        {thongKe.lich_kham_hoan_thanh || 0} hoàn thành
                                    </p>
                                </div>
                                <Calendar className="text-green-200" size={40} />
                            </div>
                        </div>

                        {/* Tỷ lệ hoàn thành */}
                        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-purple-100 text-sm">Tỷ lệ hoàn thành</p>
                                    <p className="text-3xl font-bold mt-2">{(thongKe.ty_le_hoan_thanh || 0).toFixed(1)}%</p>
                                    <p className="text-purple-100 text-xs mt-1">
                                        {thongKe.lich_kham_huy || 0} lịch hủy
                                    </p>
                                </div>
                                <TrendingUp className="text-purple-200" size={40} />
                            </div>
                        </div>

                        {/* Đánh giá */}
                        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-lg p-6 text-white">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-orange-100 text-sm">Đánh giá trung bình</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <p className="text-3xl font-bold">{(thongKe.danh_gia_trung_binh || 0).toFixed(1)}</p>
                                        <div className="flex text-lg">
                                            {renderStars(Math.round(thongKe.danh_gia_trung_binh || 0))}
                                        </div>
                                    </div>
                                    <p className="text-orange-100 text-xs mt-1">
                                        {thongKe.tong_danh_gia || 0} đánh giá
                                    </p>
                                </div>
                                <Activity className="text-orange-200" size={40} />
                            </div>
                        </div>
                    </div>

                    {/* Biểu đồ theo tháng */}
                    <div className="bg-white rounded-lg shadow-sm p-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-6 flex items-center gap-2">
                            <BarChart3 size={20} />
                            Số lượng bệnh nhân theo tháng - Năm {selectedYear}
                        </h2>

                        {thongKeTheoThang.length === 0 ? (
                            <div className="text-center py-12">
                                <BarChart3 className="mx-auto text-gray-400 mb-3" size={48} />
                                <p className="text-gray-600">Chưa có dữ liệu thống kê</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {thongKeTheoThang.map((item, index) => {
                                    const maxValue = getMaxValue();
                                    const percentage = maxValue > 0 ? (item.so_luong / maxValue) * 100 : 0;

                                    return (
                                        <div key={index} className="space-y-2">
                                            <div className="flex justify-between items-center text-sm">
                                                <span className="text-gray-700 font-medium">Tháng {item.thang}</span>
                                                <span className="text-gray-900 font-semibold">{item.so_luong} bệnh nhân</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                                                <div
                                                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-8 rounded-full flex items-center justify-end px-3 transition-all duration-500"
                                                    style={{ width: `${percentage}%` }}
                                                >
                                                    {percentage > 10 && (
                                                        <span className="text-white text-xs font-semibold">
                                                            {item.so_luong}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Chi tiết thống kê */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Thống kê lịch khám */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <Calendar size={18} />
                                Thống kê lịch khám
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                                    <span className="text-gray-700">Đã hoàn thành</span>
                                    <span className="font-bold text-green-600">{thongKe.lich_kham_hoan_thanh}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                                    <span className="text-gray-700">Đã hủy</span>
                                    <span className="font-bold text-red-600">{thongKe.lich_kham_huy}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                                    <span className="text-gray-700">Tổng cộng</span>
                                    <span className="font-bold text-blue-600">{thongKe.tong_lich_kham}</span>
                                </div>
                            </div>
                        </div>

                        {/* Thống kê bệnh nhân */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <Users size={18} />
                                Thống kê bệnh nhân
                            </h3>
                            <div className="space-y-3">
                                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                                    <span className="text-gray-700">Tổng bệnh nhân</span>
                                    <span className="font-bold text-blue-600">{thongKe.tong_benh_nhan_kham}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                                    <span className="text-gray-700">Bệnh nhân mới</span>
                                    <span className="font-bold text-green-600">{thongKe.benh_nhan_moi}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                                    <span className="text-gray-700">Bệnh nhân tái khám</span>
                                    <span className="font-bold text-purple-600">
                                        {thongKe.tong_benh_nhan_kham - thongKe.benh_nhan_moi}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Hiệu suất làm việc */}
                    <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
                        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                            <TrendingUp size={20} />
                            Hiệu suất làm việc năm {selectedYear}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
                                <p className="text-indigo-100 text-sm">Trung bình bệnh nhân/tháng</p>
                                <p className="text-2xl font-bold mt-1">
                                    {thongKeTheoThang.length > 0
                                        ? Math.round(thongKeTheoThang.reduce((sum, item) => sum + item.so_luong, 0) / thongKeTheoThang.length)
                                        : 0}
                                </p>
                            </div>
                            <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
                                <p className="text-indigo-100 text-sm">Tỷ lệ thành công</p>
                                <p className="text-2xl font-bold mt-1">{thongKe.ty_le_hoan_thanh.toFixed(1)}%</p>
                            </div>
                            <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
                                <p className="text-indigo-100 text-sm">Đánh giá</p>
                                <p className="text-2xl font-bold mt-1 flex items-center gap-1">
                                    {thongKe.danh_gia_trung_binh.toFixed(1)} <span className="text-yellow-300">★</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default ThongKeBacSi;
