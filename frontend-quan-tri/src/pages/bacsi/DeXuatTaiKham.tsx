import React, { useEffect, useState } from 'react';
import taiKhamApi from '../../api/taiKhamApi';
import { toast } from 'react-toastify';
import { RefreshCw, Calendar, User, AlertCircle, CheckCircle, Clock, Plus } from 'lucide-react';

interface DeXuatTaiKham {
    id: number;
    ho_so_benh_an_id: number;
    benh_nhan_id: number;
    ly_do_tai_kham: string;
    chan_doan: string;
    ghi_chu_bac_si?: string;
    thoi_gian_khuyen_nghi?: string;
    muc_do_khan: string;
    trang_thai: string;
    ngay_de_xuat: string;
    benhNhan?: {
        ho_ten: string;
        so_dien_thoai: string;
    };
    datLichTaiKham?: {
        ngay_kham: string;
        gio_kham: string;
        trang_thai: string;
    };
}

const DeXuatTaiKham: React.FC = () => {
    const [loading, setLoading] = useState(false);
    const [danhSach, setDanhSach] = useState<DeXuatTaiKham[]>([]);

    useEffect(() => {
        fetchDanhSach();
    }, []);

    const fetchDanhSach = async () => {
        try {
            setLoading(true);
            const response = await taiKhamApi.layDanhSachDeXuatCuaBacSi();
            setDanhSach(response.data || []);
        } catch (error: any) {
            console.error('Lỗi khi tải danh sách:', error);
            toast.error(error.response?.data?.message || 'Lỗi khi tải danh sách đề xuất tái khám');
        } finally {
            setLoading(false);
        }
    };

    const getMucDoKhanColor = (mucDo: string) => {
        switch (mucDo) {
            case 'Khẩn cấp':
                return 'bg-red-100 text-red-800 border-red-300';
            case 'Cao':
                return 'bg-orange-100 text-orange-800 border-orange-300';
            case 'Trung bình':
                return 'bg-yellow-100 text-yellow-800 border-yellow-300';
            default:
                return 'bg-blue-100 text-blue-800 border-blue-300';
        }
    };

    const getTrangThaiIcon = (trangThai: string) => {
        switch (trangThai) {
            case 'Đang chờ':
                return <Clock className="text-yellow-600" size={20} />;
            case 'Đã đặt lịch':
                return <Calendar className="text-blue-600" size={20} />;
            case 'Đã hoàn thành':
                return <CheckCircle className="text-green-600" size={20} />;
            default:
                return <AlertCircle className="text-gray-600" size={20} />;
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                            <RefreshCw className="text-blue-600" size={32} />
                            Đề xuất tái khám
                        </h1>
                        <p className="text-gray-600 mt-2">Quản lý các đề xuất tái khám đã tạo</p>
                    </div>
                    <button
                        onClick={() => window.location.href = '/bac-si/benh-nhan'}
                        className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        <Plus size={20} />
                        Tạo đề xuất mới
                    </button>
                </div>
            </div>

            {/* Thống kê nhanh */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-yellow-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Đang chờ</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {danhSach.filter(d => d.trang_thai === 'Đang chờ').length}
                            </p>
                        </div>
                        <Clock className="text-yellow-500" size={32} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-blue-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Đã đặt lịch</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {danhSach.filter(d => d.trang_thai === 'Đã đặt lịch').length}
                            </p>
                        </div>
                        <Calendar className="text-blue-500" size={32} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-green-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Đã hoàn thành</p>
                            <p className="text-2xl font-bold text-gray-900">
                                {danhSach.filter(d => d.trang_thai === 'Đã hoàn thành').length}
                            </p>
                        </div>
                        <CheckCircle className="text-green-500" size={32} />
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-gray-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Tổng đề xuất</p>
                            <p className="text-2xl font-bold text-gray-900">{danhSach.length}</p>
                        </div>
                        <RefreshCw className="text-gray-500" size={32} />
                    </div>
                </div>
            </div>

            {/* Danh sách đề xuất */}
            {loading ? (
                <div className="flex justify-center items-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            ) : danhSach.length === 0 ? (
                <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                    <AlertCircle className="mx-auto text-gray-400 mb-4" size={48} />
                    <p className="text-gray-600 mb-4">Chưa có đề xuất tái khám nào</p>
                    <button
                        onClick={() => window.location.href = '/bac-si/benh-nhan'}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Tạo đề xuất đầu tiên
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    {danhSach.map((deXuat) => (
                        <div
                            key={deXuat.id}
                            className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                                        <User className="text-blue-600" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-800">
                                            {deXuat.benhNhan?.ho_ten}
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            📞 {deXuat.benhNhan?.so_dien_thoai}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-semibold border ${getMucDoKhanColor(
                                            deXuat.muc_do_khan
                                        )}`}
                                    >
                                        {deXuat.muc_do_khan}
                                    </span>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">📅 Ngày đề xuất</p>
                                    <p className="font-semibold">{formatDate(deXuat.ngay_de_xuat)}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600 mb-1">⏰ Thời gian khuyến nghị</p>
                                    <p className="font-semibold">
                                        {deXuat.thoi_gian_khuyen_nghi || 'Chưa xác định'}
                                    </p>
                                </div>
                                <div className="md:col-span-2">
                                    <p className="text-sm text-gray-600 mb-1">🩺 Chẩn đoán</p>
                                    <p className="font-semibold">{deXuat.chan_doan}</p>
                                </div>
                                <div className="md:col-span-2">
                                    <p className="text-sm text-gray-600 mb-1">💊 Lý do tái khám</p>
                                    <p className="text-gray-700">{deXuat.ly_do_tai_kham}</p>
                                </div>
                                {deXuat.ghi_chu_bac_si && (
                                    <div className="md:col-span-2">
                                        <p className="text-sm text-gray-600 mb-1">📋 Ghi chú</p>
                                        <p className="text-gray-700">{deXuat.ghi_chu_bac_si}</p>
                                    </div>
                                )}
                            </div>

                            {/* Thông tin lịch đã đặt (nếu có) */}
                            {deXuat.datLichTaiKham && (
                                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                                    <p className="font-semibold text-green-800 mb-2">
                                        ✅ Bệnh nhân đã đặt lịch tái khám
                                    </p>
                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                        <p>
                                            <span className="text-gray-600">Ngày khám:</span>{' '}
                                            <span className="font-semibold">
                                                {formatDate(deXuat.datLichTaiKham.ngay_kham)}
                                            </span>
                                        </p>
                                        <p>
                                            <span className="text-gray-600">Giờ khám:</span>{' '}
                                            <span className="font-semibold">
                                                {deXuat.datLichTaiKham.gio_kham}
                                            </span>
                                        </p>
                                        <p className="col-span-2">
                                            <span className="text-gray-600">Trạng thái:</span>{' '}
                                            <span className="font-semibold text-blue-600">
                                                {deXuat.datLichTaiKham.trang_thai}
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Trạng thái */}
                            <div className="flex items-center justify-between pt-4 border-t">
                                <div className="flex items-center gap-2">
                                    {getTrangThaiIcon(deXuat.trang_thai)}
                                    <span className="font-semibold">{deXuat.trang_thai}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default DeXuatTaiKham;
