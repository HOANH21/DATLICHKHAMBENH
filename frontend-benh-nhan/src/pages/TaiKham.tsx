import { useState, useEffect } from 'react';
import { RefreshCw, Calendar, AlertCircle, CheckCircle, Clock, XCircle, User, FileText, Stethoscope, ArrowRight, Eye, X } from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import taiKhamApi, { DeXuatTaiKham, DatLichTaiKham } from '@/api/taiKhamApi';

const TaiKham = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'de-xuat' | 'lich-da-dat'>('de-xuat');
    const [deXuatList, setDeXuatList] = useState<DeXuatTaiKham[]>([]);
    const [lichDaDatList, setLichDaDatList] = useState<DatLichTaiKham[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedDeXuat, setSelectedDeXuat] = useState<DeXuatTaiKham | null>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    useEffect(() => {
        loadData();
    }, [activeTab]);

    const loadData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'de-xuat') {
                const response = await taiKhamApi.layDanhSachDeXuat();
                setDeXuatList(response.data);
            } else {
                const response = await taiKhamApi.layDanhSachLichTaiKham();
                setLichDaDatList(response.data);
            }
        } catch (error) {
            console.error('Lỗi khi tải dữ liệu:', error);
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
            case 'Đã hủy':
                return <XCircle className="text-red-600" size={20} />;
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
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            <div className="max-w-7xl mx-auto p-6 space-y-6">
                {/* Header */}
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 backdrop-blur-sm animate-fadeIn">
                    <div className="flex items-center gap-4 mb-3">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                            <RefreshCw className="text-white" size={32} />
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Tái Khám
                            </h1>
                            <p className="text-gray-600 mt-1 flex items-center gap-2">
                                <FileText size={16} className="text-blue-500" />
                                Quản lý lịch tái khám được bác sĩ đề xuất
                            </p>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                        <div className="bg-gradient-to-br from-red-50 to-rose-50 p-4 rounded-2xl border-2 border-red-200">
                            <p className="text-sm text-red-600 font-medium mb-1">Đang chờ</p>
                            <p className="text-2xl font-bold text-red-700">
                                {deXuatList.filter(d => d.trang_thai === 'Đang chờ').length}
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-2xl border-2 border-blue-200">
                            <p className="text-sm text-blue-600 font-medium mb-1">Đã đặt lịch</p>
                            <p className="text-2xl font-bold text-blue-700">
                                {deXuatList.filter(d => d.trang_thai === 'Đã đặt lịch').length}
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-2xl border-2 border-green-200">
                            <p className="text-sm text-green-600 font-medium mb-1">Hoàn thành</p>
                            <p className="text-2xl font-bold text-green-700">
                                {deXuatList.filter(d => d.trang_thai === 'Đã hoàn thành').length}
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-2xl border-2 border-purple-200">
                            <p className="text-sm text-purple-600 font-medium mb-1">Tổng đề xuất</p>
                            <p className="text-2xl font-bold text-purple-700">
                                {deXuatList.length}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden backdrop-blur-sm">
                    <div className="flex">
                        <button
                            onClick={() => setActiveTab('de-xuat')}
                            className={`group flex-1 px-6 py-5 text-center font-bold transition-all duration-300 relative ${activeTab === 'de-xuat'
                                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                                : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <span className="flex items-center justify-center gap-2">
                                <Stethoscope size={20} />
                                Đề xuất của bác sĩ
                                {deXuatList.filter(d => d.trang_thai === 'Đang chờ').length > 0 && (
                                    <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${activeTab === 'de-xuat'
                                        ? 'bg-white text-blue-600'
                                        : 'bg-red-500 text-white'
                                        } shadow-lg animate-pulse`}>
                                        {deXuatList.filter(d => d.trang_thai === 'Đang chờ').length}
                                    </span>
                                )}
                            </span>
                        </button>
                        <button
                            onClick={() => setActiveTab('lich-da-dat')}
                            className={`group flex-1 px-6 py-5 text-center font-bold transition-all duration-300 relative ${activeTab === 'lich-da-dat'
                                ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                                : 'text-gray-600 hover:bg-gray-50'
                                }`}
                        >
                            <span className="flex items-center justify-center gap-2">
                                <Calendar size={20} />
                                Lịch tái khám đã đặt
                            </span>
                        </button>
                    </div>
                </div>

                {/* Content */}
                {loading ? (
                    <div className="flex flex-col justify-center items-center py-20">
                        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mb-4"></div>
                        <p className="text-gray-600 font-medium">Đang tải dữ liệu...</p>
                    </div>
                ) : (
                    <>
                        {/* Tab Đề xuất */}
                        {activeTab === 'de-xuat' && (
                            <div className="space-y-5">
                                {deXuatList.length === 0 ? (
                                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-16 text-center animate-fadeIn">
                                        <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <AlertCircle className="text-gray-400" size={48} />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">Chưa có đề xuất tái khám</h3>
                                        <p className="text-gray-600">Khi bác sĩ đề xuất tái khám, thông tin sẽ hiển thị tại đây</p>
                                    </div>
                                ) : (
                                    deXuatList.map((deXuat, index) => (
                                        <div
                                            key={deXuat.id}
                                            className="group bg-white rounded-3xl shadow-xl border border-gray-100 p-7 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 animate-slideInUp backdrop-blur-sm"
                                            style={{ animationDelay: `${index * 100}ms` }}
                                        >
                                            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-5">
                                                <div className="flex items-start gap-4 flex-1">
                                                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                                                        {deXuat.bacSi?.anh_dai_dien ? (
                                                            <img
                                                                src={`http://localhost:5000${deXuat.bacSi.anh_dai_dien}`}
                                                                alt={deXuat.bacSi.ho_ten}
                                                                className="w-full h-full object-cover rounded-2xl"
                                                            />
                                                        ) : (
                                                            <User className="text-white" size={32} />
                                                        )}
                                                    </div>
                                                    <div className="flex-1">
                                                        <h3 className="font-bold text-xl text-gray-800 mb-1 flex items-center gap-2">
                                                            BS. {deXuat.bacSi?.ho_ten}
                                                            <CheckCircle size={18} className="text-blue-500" />
                                                        </h3>
                                                        <p className="text-sm text-gray-600 flex items-center gap-2">
                                                            <Stethoscope size={14} />
                                                            {deXuat.chuyenKhoa?.ten_chuyen_khoa}
                                                        </p>
                                                        <p className="text-xs text-gray-500 mt-1">
                                                            <Clock size={12} className="inline mr-1" />
                                                            Đề xuất ngày {formatDate(deXuat.ngay_de_xuat)}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col gap-2 items-end">
                                                    <span
                                                        className={`px-4 py-2 rounded-2xl text-sm font-bold border-2 shadow-sm ${getMucDoKhanColor(
                                                            deXuat.muc_do_khan
                                                        )}`}
                                                    >
                                                        {deXuat.muc_do_khan}
                                                    </span>
                                                    <div className="flex items-center gap-2">
                                                        {getTrangThaiIcon(deXuat.trang_thai)}
                                                        <span className="text-sm font-semibold text-gray-700">{deXuat.trang_thai}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-4 mb-5">
                                                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-2xl border border-blue-100">
                                                    <p className="text-xs text-blue-600 font-medium mb-2 flex items-center gap-1">
                                                        <Calendar size={14} />
                                                        Khám gốc
                                                    </p>
                                                    <p className="font-bold text-gray-800 text-lg">
                                                        {formatDate(deXuat.datLichGoc?.ngay_kham || '')}
                                                    </p>
                                                    <p className="text-sm text-gray-600">{deXuat.datLichGoc?.gio_kham}</p>
                                                </div>
                                                {deXuat.thoi_gian_khuyen_nghi && (
                                                    <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-4 rounded-2xl border border-orange-100">
                                                        <p className="text-xs text-orange-600 font-medium mb-2 flex items-center gap-1">
                                                            <Clock size={14} />
                                                            Khuyến nghị
                                                        </p>
                                                        <p className="font-bold text-gray-800">{deXuat.thoi_gian_khuyen_nghi}</p>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-2xl border-2 border-purple-100 mb-5">
                                                <p className="text-sm text-purple-600 font-bold mb-2 flex items-center gap-2">
                                                    <FileText size={16} />
                                                    Lý do tái khám
                                                </p>
                                                <p className="text-gray-800 leading-relaxed font-medium">{deXuat.ly_do_tai_kham}</p>

                                                {deXuat.chan_doan && (
                                                    <div className="mt-3 pt-3 border-t border-purple-200">
                                                        <p className="text-xs text-purple-600 font-medium mb-1">Chẩn đoán:</p>
                                                        <p className="text-gray-700">{deXuat.chan_doan}</p>
                                                    </div>
                                                )}
                                            </div>

                                            {deXuat.ghi_chu_bac_si && (
                                                <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-5 rounded-2xl border-2 border-yellow-200 mb-5">
                                                    <p className="text-sm text-amber-700 font-bold mb-2 flex items-center gap-2">
                                                        <AlertCircle size={16} />
                                                        Ghi chú quan trọng từ bác sĩ
                                                    </p>
                                                    <p className="text-gray-700 leading-relaxed">{deXuat.ghi_chu_bac_si}</p>
                                                </div>
                                            )}

                                            <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t-2 border-gray-100">
                                                <button
                                                    className="group flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-2xl hover:from-gray-200 hover:to-gray-300 transition-all duration-300 font-semibold border-2 border-gray-300"
                                                    onClick={() => {
                                                        setSelectedDeXuat(deXuat);
                                                        setShowDetailModal(true);
                                                    }}
                                                >
                                                    <Eye size={20} />
                                                    Xem chi tiết
                                                </button>
                                                {deXuat.trang_thai === 'Đang chờ' && (
                                                    <button
                                                        className="group flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl hover:from-blue-600 hover:to-indigo-700 hover:shadow-[0_12px_30px_rgba(79,70,229,0.4)] transition-all duration-300 font-bold transform hover:-translate-y-1"
                                                        onClick={() => navigate(`/tai-kham/dat-lich/${deXuat.id}`)}
                                                    >
                                                        Đặt lịch ngay
                                                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}

                        {/* Tab Lịch đã đặt */}
                        {activeTab === 'lich-da-dat' && (
                            <div className="space-y-5">
                                {lichDaDatList.length === 0 ? (
                                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-16 text-center animate-fadeIn">
                                        <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                                            <Calendar className="text-gray-400" size={48} />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">Chưa có lịch tái khám</h3>
                                        <p className="text-gray-600">Sau khi đặt lịch, thông tin sẽ hiển thị tại đây</p>
                                    </div>
                                ) : (
                                    lichDaDatList.map((lich, index) => (
                                        <div
                                            key={lich.id}
                                            className="group bg-white rounded-3xl shadow-xl border border-gray-100 p-7 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 animate-slideInUp backdrop-blur-sm"
                                            style={{ animationDelay: `${index * 100}ms` }}
                                        >
                                            <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-5">
                                                <div className="flex items-start gap-4 flex-1">
                                                    <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                                                        <Calendar className="text-white" size={32} />
                                                    </div>
                                                    <div className="flex-1">
                                                        <h3 className="font-bold text-xl text-gray-800 mb-1">
                                                            Lịch Tái Khám
                                                        </h3>
                                                        <p className="text-lg text-gray-700 font-semibold">
                                                            {formatDate(lich.ngay_kham)} - <span className="text-blue-600">{lich.gio_kham}</span>
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    {getTrangThaiIcon(lich.trang_thai)}
                                                    <span className="font-semibold text-gray-700">{lich.trang_thai}</span>
                                                </div>
                                            </div>

                                            <div className="grid md:grid-cols-2 gap-4 mb-5">
                                                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-2xl border border-blue-100">
                                                    <p className="text-xs text-blue-600 font-medium mb-2 flex items-center gap-1">
                                                        <User size={14} />
                                                        Bác sĩ khám
                                                    </p>
                                                    <p className="font-bold text-gray-800 text-lg">{lich.bacSi?.ho_ten}</p>
                                                    <p className="text-sm text-gray-600 mt-1">
                                                        <Stethoscope size={12} className="inline mr-1" />
                                                        {lich.chuyenKhoa?.ten_chuyen_khoa}
                                                    </p>
                                                </div>
                                                {lich.ly_do_kham && (
                                                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-2xl border border-purple-100">
                                                        <p className="text-xs text-purple-600 font-medium mb-2 flex items-center gap-1">
                                                            <FileText size={14} />
                                                            Lý do khám
                                                        </p>
                                                        <p className="font-semibold text-gray-800 line-clamp-2">{lich.ly_do_kham}</p>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex flex-col sm:flex-row gap-3 pt-5 border-t-2 border-gray-100">
                                                <button
                                                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-2xl hover:from-gray-200 hover:to-gray-300 transition-all duration-300 font-semibold border-2 border-gray-300"
                                                >
                                                    <Eye size={20} />
                                                    Xem chi tiết
                                                </button>
                                                {lich.trang_thai === 'Đang chờ' && (
                                                    <button
                                                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-2xl hover:from-red-600 hover:to-rose-700 hover:shadow-[0_12px_30px_rgba(239,68,68,0.4)] transition-all duration-300 font-bold"
                                                        onClick={() => {
                                                            if (window.confirm('Bạn có chắc chắn muốn hủy lịch khám này?')) {
                                                                toast.info('Chức năng hủy lịch đang được phát triển');
                                                            }
                                                        }}
                                                    >
                                                        <XCircle size={20} />
                                                        Hủy lịch
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        )}
                    </>
                )}

                {/* Modal Chi Tiết */}
                {showDetailModal && selectedDeXuat && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
                        <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto animate-slideInUp">
                            {/* Modal Header */}
                            <div className="sticky top-0 bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 rounded-t-3xl flex justify-between items-start z-10">
                                <div>
                                    <h2 className="text-2xl font-bold mb-2">Chi Tiết Đề Xuất Tái Khám</h2>
                                    <p className="text-blue-100">Từ BS. {selectedDeXuat.bacSi?.ho_ten}</p>
                                </div>
                                <button
                                    onClick={() => setShowDetailModal(false)}
                                    className="w-10 h-10 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full flex items-center justify-center transition-all duration-300"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Modal Body */}
                            <div className="p-6 space-y-5">
                                {/* Thông tin bác sĩ */}
                                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border-2 border-blue-200">
                                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                                        <User size={20} className="text-blue-600" />
                                        Thông Tin Bác Sĩ
                                    </h3>
                                    <div className="flex items-center gap-4">
                                        <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                                            {selectedDeXuat.bacSi?.anh_dai_dien ? (
                                                <img
                                                    src={`http://localhost:5000${selectedDeXuat.bacSi.anh_dai_dien}`}
                                                    alt={selectedDeXuat.bacSi.ho_ten}
                                                    className="w-full h-full object-cover rounded-2xl"
                                                />
                                            ) : (
                                                <User className="text-white" size={36} />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-xl text-gray-800">{selectedDeXuat.bacSi?.ho_ten}</p>
                                            <p className="text-gray-600">
                                                <Stethoscope size={14} className="inline mr-1" />
                                                {selectedDeXuat.chuyenKhoa?.ten_chuyen_khoa}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Thông tin lịch khám gốc */}
                                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border-2 border-green-200">
                                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                                        <Calendar size={20} className="text-green-600" />
                                        Lịch Khám Gốc
                                    </h3>
                                    <p className="text-gray-700">
                                        <strong>Ngày:</strong> {formatDate(selectedDeXuat.datLichGoc?.ngay_kham || '')}
                                    </p>
                                    <p className="text-gray-700">
                                        <strong>Giờ:</strong> {selectedDeXuat.datLichGoc?.gio_kham}
                                    </p>
                                </div>

                                {/* Thông tin đề xuất */}
                                <div className="space-y-4">
                                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border-2 border-purple-200">
                                        <h3 className="font-bold text-gray-800 mb-3">Lý Do Tái Khám</h3>
                                        <p className="text-gray-700 leading-relaxed">{selectedDeXuat.ly_do_tai_kham}</p>
                                    </div>

                                    {selectedDeXuat.chan_doan && (
                                        <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-2xl border-2 border-orange-200">
                                            <h3 className="font-bold text-gray-800 mb-3">Chẩn Đoán</h3>
                                            <p className="text-gray-700 leading-relaxed">{selectedDeXuat.chan_doan}</p>
                                        </div>
                                    )}

                                    {selectedDeXuat.thoi_gian_khuyen_nghi && (
                                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border-2 border-blue-200">
                                            <h3 className="font-bold text-gray-800 mb-3">Thời Gian Khuyến Nghị</h3>
                                            <p className="text-gray-700 font-semibold text-lg">{selectedDeXuat.thoi_gian_khuyen_nghi}</p>
                                        </div>
                                    )}

                                    {selectedDeXuat.ghi_chu_bac_si && (
                                        <div className="bg-gradient-to-br from-yellow-50 to-amber-50 p-6 rounded-2xl border-2 border-yellow-300">
                                            <h3 className="font-bold text-amber-900 mb-3 flex items-center gap-2">
                                                <AlertCircle size={20} />
                                                Ghi Chú Quan Trọng Từ Bác Sĩ
                                            </h3>
                                            <p className="text-gray-700 leading-relaxed">{selectedDeXuat.ghi_chu_bac_si}</p>
                                        </div>
                                    )}
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-3 pt-4">
                                    <button
                                        onClick={() => setShowDetailModal(false)}
                                        className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-2xl hover:bg-gray-300 transition-all duration-300 font-semibold"
                                    >
                                        Đóng
                                    </button>
                                    {selectedDeXuat.trang_thai === 'Đang chờ' && (
                                        <button
                                            onClick={() => {
                                                setShowDetailModal(false);
                                                navigate(`/tai-kham/dat-lich/${selectedDeXuat.id}`);
                                            }}
                                            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 font-bold shadow-lg"
                                        >
                                            Đặt Lịch Ngay
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TaiKham;
