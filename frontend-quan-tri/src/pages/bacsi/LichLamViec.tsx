import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, FileText, CheckCircle, XCircle, Eye, RefreshCw, Save, X } from 'lucide-react';
import { toast } from 'react-toastify';
import axiosClient from '@/api/axiosClient';
import bacSiApi from '@/api/bacSiApi';
import { useAuth } from '@/context/AuthContext';

interface LichKham {
    id: number;
    ma_dat_lich: string;
    ngay_kham: string;
    gio_kham: string;
    trang_thai: string;
    ly_do_kham: string;
    loai_lich_kham?: string; // Loại lịch khám
    kham_dinh_ky_id?: number;
    trieu_chung?: string;
    benh_nhan: {
        id?: number;
        ho_ten: string;
        so_dien_thoai: string;
        email?: string;
        ngay_sinh?: string;
        gioi_tinh?: string;
        dia_chi?: string;
        cccd?: string;
    };
}

const LichLamViec = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [lichKhamList, setLichKhamList] = useState<LichKham[]>([]);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [selectedLich, setSelectedLich] = useState<LichKham | null>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);

    // States cho modal tạo hồ sơ bệnh án
    const [showHoSoModal, setShowHoSoModal] = useState(false);
    const [lichToCreateHoSo, setLichToCreateHoSo] = useState<LichKham | null>(null);
    const [hoSoForm, setHoSoForm] = useState({
        trieu_chung: '',
        chan_doan: '',
        ket_luan: '',
        ghi_chu: ''
    });
    const [submittingHoSo, setSubmittingHoSo] = useState(false);

    useEffect(() => {
        fetchLichKham();
        // Auto refresh mỗi 30 giây để cập nhật lịch mới
        const interval = setInterval(() => {
            fetchLichKham();
        }, 30000);

        return () => clearInterval(interval);
    }, [selectedDate]);

    const fetchLichKham = async () => {
        try {
            setLoading(true);
            const response = await axiosClient.get('/bac-si/lich-kham', {
                params: { ngay_kham: selectedDate }
            });
            console.log('📥 Dữ liệu lịch khám từ API:', response.data);
            setLichKhamList(response.data || []);
        } catch (error: any) {
            console.error('Lỗi khi tải lịch khám:', error);
            // Không hiện toast error
            setLichKhamList([]);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (id: number, trangThai: string) => {
        try {
            console.log('🔄 Cập nhật trạng thái - ID:', id, 'Trạng thái mới:', trangThai);
            const response = await axiosClient.put(`/bac-si/lich-kham/${id}/trang-thai`, {
                trang_thai: trangThai
            });
            console.log('✅ Response:', response);
            toast.success('Cập nhật trạng thái thành công');

            // Chờ 500ms trước khi fetch lại để đảm bảo database đã cập nhật
            setTimeout(() => {
                fetchLichKham();
            }, 500);
        } catch (error: any) {
            console.error('❌ Lỗi cập nhật:', error);
            console.error('❌ Response data:', error.response?.data);
            toast.error(error.response?.data?.message || 'Không thể cập nhật trạng thái');
        }
    };

    const handleOpenHoSoModal = (lich: LichKham) => {
        setLichToCreateHoSo(lich);
        setHoSoForm({
            trieu_chung: lich.trieu_chung || lich.ly_do_kham || '', // Auto-fill từ lý do khám
            chan_doan: '',
            ket_luan: '',
            ghi_chu: ''
        });
        setShowHoSoModal(true);
    };

    const handleSubmitHoSo = async () => {
        if (!lichToCreateHoSo) return;

        // Validation
        if (!hoSoForm.trieu_chung.trim()) {
            toast.error('Vui lòng nhập triệu chứng');
            return;
        }
        if (!hoSoForm.chan_doan.trim()) {
            toast.error('Vui lòng nhập chẩn đoán');
            return;
        }
        if (!hoSoForm.ket_luan.trim()) {
            toast.error('Vui lòng nhập kết luận');
            return;
        }

        if (!lichToCreateHoSo.benh_nhan.id) {
            toast.error('Không tìm thấy ID bệnh nhân');
            return;
        }

        try {
            setSubmittingHoSo(true);
            await bacSiApi.taoHoSoBenhAn({
                dat_lich_id: lichToCreateHoSo.id,
                benh_nhan_id: lichToCreateHoSo.benh_nhan.id,
                trieu_chung: hoSoForm.trieu_chung,
                chan_doan: hoSoForm.chan_doan,
                ket_luan: hoSoForm.ket_luan,
                ghi_chu: hoSoForm.ghi_chu
            });

            toast.success('✅ Tạo hồ sơ bệnh án thành công');
            setShowHoSoModal(false);
            setLichToCreateHoSo(null);

            // Reset form
            setHoSoForm({
                trieu_chung: '',
                chan_doan: '',
                ket_luan: '',
                ghi_chu: ''
            });

            // Refresh lịch khám
            fetchLichKham();
        } catch (error: any) {
            console.error('❌ Lỗi tạo hồ sơ:', error);
            toast.error(error.response?.data?.message || 'Không thể tạo hồ sơ bệnh án');
        } finally {
            setSubmittingHoSo(false);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Chờ khám': return 'bg-yellow-100 text-yellow-800';
            case 'Chờ xác nhận': return 'bg-orange-100 text-orange-800';
            case 'Đã xác nhận': return 'bg-cyan-100 text-cyan-800';
            case 'Đang khám': return 'bg-blue-100 text-blue-800';
            case 'Hoàn thành': return 'bg-green-100 text-green-800';
            case 'Đã hủy': return 'bg-red-100 text-red-800';
            case 'Không đến': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const formatTime = (time: string) => time.substring(0, 5);

    const groupedByTime = lichKhamList.reduce((acc, lich) => {
        const time = lich.gio_kham;
        if (!acc[time]) acc[time] = [];
        acc[time].push(lich);
        return acc;
    }, {} as Record<string, LichKham[]>);

    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Quản lý lịch khám</h1>
                <p className="text-gray-600">Xem và quản lý các ca khám trong ngày</p>
            </div>

            {/* Date Selector & Stats */}
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            onClick={() => fetchLichKham()}
                            disabled={loading}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
                            title="Làm mới dữ liệu"
                        >
                            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                            Làm mới
                        </button>
                    </div>
                    <div className="flex gap-4">
                        <div className="text-center">
                            <p className="text-sm text-gray-600">Tổng ca</p>
                            <p className="text-2xl font-bold text-blue-600">{lichKhamList.length}</p>
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-gray-600">Chờ khám</p>
                            <p className="text-2xl font-bold text-yellow-600">
                                {lichKhamList.filter(l => l.trang_thai === 'Chờ khám').length}
                            </p>
                        </div>
                        <div className="text-center">
                            <p className="text-sm text-gray-600">Hoàn thành</p>
                            <p className="text-2xl font-bold text-green-600">
                                {lichKhamList.filter(l => l.trang_thai === 'Hoàn thành').length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Schedule Timeline */}
            <div className="bg-white rounded-lg shadow-sm p-6">
                {loading ? (
                    <div className="flex justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
                    </div>
                ) : Object.keys(groupedByTime).length === 0 ? (
                    <div className="text-center py-12">
                        <Calendar className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">Không có lịch khám</h3>
                        <p className="mt-1 text-sm text-gray-500">Không có ca khám nào trong ngày này</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {Object.entries(groupedByTime).sort().map(([time, lichs]) => (
                            <div key={time} className="border-l-4 border-blue-500 pl-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <Clock className="h-5 w-5 text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-900">{formatTime(time)}</h3>
                                </div>
                                <div className="space-y-3">
                                    {lichs.map((lich) => (
                                        <div
                                            key={lich.id}
                                            className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
                                        >
                                            <div className="flex items-start justify-between">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <span className="font-semibold text-gray-900">
                                                            {lich.benh_nhan?.ho_ten || 'N/A'}
                                                        </span>
                                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(lich.trang_thai)}`}>
                                                            {lich.trang_thai}
                                                        </span>
                                                        {/* Badge loại lịch khám */}
                                                        {lich.loai_lich_kham && lich.loai_lich_kham !== 'Khám thường' && (
                                                            <span className={`px-2 py-1 text-xs font-bold rounded-full ${lich.loai_lich_kham === 'Khám định kỳ' ? 'bg-purple-100 text-purple-700' :
                                                                lich.loai_lich_kham === 'Tái khám' ? 'bg-green-100 text-green-700' :
                                                                    lich.loai_lich_kham === 'Khám xin việc' ? 'bg-orange-100 text-orange-700' :
                                                                        'bg-blue-100 text-blue-700'
                                                                }`}>
                                                                {lich.loai_lich_kham === 'Khám định kỳ' && '📅 '}
                                                                {lich.loai_lich_kham === 'Tái khám' && '🔄 '}
                                                                {lich.loai_lich_kham === 'Khám xin việc' && '💼 '}
                                                                {lich.loai_lich_kham}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-4 text-sm text-gray-600">
                                                        <span className="flex items-center gap-1">
                                                            <Phone className="h-4 w-4" />
                                                            {lich.benh_nhan?.so_dien_thoai || 'N/A'}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <FileText className="h-4 w-4" />
                                                            {lich.ma_dat_lich}
                                                        </span>
                                                    </div>
                                                    <p className="mt-2 text-sm text-gray-700">
                                                        <strong>Lý do:</strong> {lich.ly_do_kham}
                                                    </p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => {
                                                            console.log('🔍 Click Xem chi tiết - Lịch:', lich);
                                                            setSelectedLich(lich);
                                                            setShowDetailModal(true);
                                                            console.log('✅ Modal được mở');
                                                        }}
                                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                                                        title="Xem chi tiết"
                                                    >
                                                        <Eye className="h-5 w-5" />
                                                    </button>

                                                    {/* Hiển thị nút dựa vào trạng thái */}
                                                    {lich.trang_thai === 'Hoàn thành' ? (
                                                        <div className="flex items-center gap-2 px-3 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium">
                                                            <CheckCircle className="h-5 w-5" />
                                                            <span>Hoàn thành</span>
                                                        </div>
                                                    ) : lich.trang_thai === 'Đang khám' ? (
                                                        <button
                                                            onClick={() => handleOpenHoSoModal(lich)}
                                                            className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                                                            title="Tạo hồ sơ & hoàn thành"
                                                        >
                                                            <FileText className="h-5 w-5" />
                                                            <span>Tạo hồ sơ</span>
                                                        </button>
                                                    ) : lich.trang_thai === 'Đã hủy' ? (
                                                        <div className="flex items-center gap-2 px-3 py-2 bg-red-50 text-red-700 rounded-lg text-sm font-medium">
                                                            <XCircle className="h-5 w-5" />
                                                            <span>Đã hủy</span>
                                                        </div>
                                                    ) : lich.trang_thai === 'Đã xác nhận' ? (
                                                        <button
                                                            onClick={() => handleUpdateStatus(lich.id, 'Đang khám')}
                                                            className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                                                            title="Bắt đầu khám"
                                                        >
                                                            <CheckCircle className="h-5 w-5" />
                                                            <span>Bắt đầu khám</span>
                                                        </button>
                                                    ) : (
                                                        <div className="flex items-center gap-2 px-3 py-2 bg-yellow-50 text-yellow-700 rounded-lg text-sm font-medium">
                                                            <Clock className="h-5 w-5" />
                                                            <span>Chờ xác nhận</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Detail Modal - ENHANCED */}
            {showDetailModal && selectedLich && (
                <div className="fixed inset-0 bg-black bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4">
                    <div className="relative bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                        {/* Header */}
                        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-lg">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="text-2xl font-bold flex items-center gap-2">
                                        <Calendar className="h-6 w-6" />
                                        Chi tiết lịch khám
                                    </h3>
                                    <p className="text-blue-100 mt-1">Mã: {selectedLich.ma_dat_lich}</p>
                                </div>
                                <button
                                    onClick={() => {
                                        setShowDetailModal(false);
                                        setSelectedLich(null);
                                    }}
                                    className="text-white hover:text-gray-200 transition-colors"
                                >
                                    <X className="h-6 w-6" />
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Trạng thái & Loại lịch */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <label className="text-xs font-medium text-gray-500 uppercase">Trạng thái</label>
                                    <span className={`mt-2 inline-block px-3 py-1.5 text-sm font-semibold rounded-full ${getStatusColor(selectedLich.trang_thai)}`}>
                                        {selectedLich.trang_thai}
                                    </span>
                                </div>
                                {selectedLich.loai_lich_kham && (
                                    <div className="bg-gray-50 rounded-lg p-4">
                                        <label className="text-xs font-medium text-gray-500 uppercase">Loại khám</label>
                                        <span className={`mt-2 inline-block px-3 py-1.5 text-sm font-semibold rounded-full ${selectedLich.loai_lich_kham === 'Khám định kỳ' ? 'bg-purple-100 text-purple-700' :
                                            selectedLich.loai_lich_kham === 'Tái khám' ? 'bg-green-100 text-green-700' :
                                                selectedLich.loai_lich_kham === 'Khám xin việc' ? 'bg-orange-100 text-orange-700' :
                                                    'bg-blue-100 text-blue-700'
                                            }`}>
                                            {selectedLich.loai_lich_kham === 'Khám định kỳ' && '📅 '}
                                            {selectedLich.loai_lich_kham === 'Tái khám' && '🔄 '}
                                            {selectedLich.loai_lich_kham === 'Khám xin việc' && '💼 '}
                                            {selectedLich.loai_lich_kham}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Thời gian khám - HIGHLIGHTED */}
                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-lg p-5">
                                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                    <Clock className="h-5 w-5 text-blue-600" />
                                    Thời gian khám
                                </h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="text-xs font-medium text-gray-500">Ngày khám</label>
                                        <p className="text-lg font-bold text-gray-900 mt-1">
                                            {new Date(selectedLich.ngay_kham).toLocaleDateString('vi-VN', {
                                                weekday: 'long',
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                    <div>
                                        <label className="text-xs font-medium text-gray-500">Giờ khám</label>
                                        <p className="text-lg font-bold text-gray-900 mt-1">{formatTime(selectedLich.gio_kham)}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Thông tin bệnh nhân */}
                            <div>
                                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                    <User className="h-5 w-5 text-green-600" />
                                    Thông tin bệnh nhân
                                </h4>
                                <div className="bg-green-50 rounded-lg p-4 space-y-3">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-medium text-gray-500">Họ và tên</label>
                                            <p className="text-sm font-semibold text-gray-900 mt-1">
                                                {selectedLich.benh_nhan?.ho_ten || 'Không có thông tin'}
                                            </p>
                                        </div>
                                        <div>
                                            <label className="text-xs font-medium text-gray-500">Số điện thoại</label>
                                            <p className="text-sm font-semibold text-gray-900 mt-1 flex items-center gap-2">
                                                <Phone className="h-4 w-4" />
                                                {selectedLich.benh_nhan?.so_dien_thoai || 'Không có'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Row 2 */}
                                    {(selectedLich.benh_nhan?.ngay_sinh || selectedLich.benh_nhan?.gioi_tinh) && (
                                        <div className="grid grid-cols-2 gap-4">
                                            {selectedLich.benh_nhan?.ngay_sinh && (
                                                <div>
                                                    <label className="text-xs font-medium text-gray-500">Ngày sinh</label>
                                                    <p className="text-sm font-semibold text-gray-900 mt-1">
                                                        {new Date(selectedLich.benh_nhan.ngay_sinh).toLocaleDateString('vi-VN')}
                                                    </p>
                                                </div>
                                            )}
                                            {selectedLich.benh_nhan?.gioi_tinh && (
                                                <div>
                                                    <label className="text-xs font-medium text-gray-500">Giới tính</label>
                                                    <p className="text-sm font-semibold text-gray-900 mt-1">
                                                        {selectedLich.benh_nhan.gioi_tinh}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Email */}
                                    {selectedLich.benh_nhan?.email && (
                                        <div>
                                            <label className="text-xs font-medium text-gray-500">Email</label>
                                            <p className="text-sm font-semibold text-gray-900 mt-1">{selectedLich.benh_nhan.email}</p>
                                        </div>
                                    )}

                                    {/* Địa chỉ */}
                                    {selectedLich.benh_nhan?.dia_chi && (
                                        <div>
                                            <label className="text-xs font-medium text-gray-500">Địa chỉ</label>
                                            <p className="text-sm font-semibold text-gray-900 mt-1">{selectedLich.benh_nhan.dia_chi}</p>
                                        </div>
                                    )}

                                    {/* CCCD */}
                                    {selectedLich.benh_nhan?.cccd && (
                                        <div>
                                            <label className="text-xs font-medium text-gray-500">CCCD/CMND</label>
                                            <p className="text-sm font-semibold text-gray-900 mt-1">{selectedLich.benh_nhan.cccd}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Lý do khám & Triệu chứng */}
                            <div>
                                <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-purple-600" />
                                    Thông tin khám bệnh
                                </h4>
                                <div className="space-y-3">
                                    <div className="bg-purple-50 rounded-lg p-4">
                                        <label className="text-xs font-medium text-gray-500 uppercase">Lý do khám</label>
                                        <p className="text-sm text-gray-900 mt-1">{selectedLich.ly_do_kham || 'Chưa có thông tin'}</p>
                                    </div>
                                    {selectedLich.trieu_chung && (
                                        <div className="bg-yellow-50 rounded-lg p-4">
                                            <label className="text-xs font-medium text-gray-500 uppercase">Triệu chứng</label>
                                            <p className="text-sm text-gray-900 mt-1">{selectedLich.trieu_chung}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="sticky bottom-0 bg-gray-50 px-6 py-4 border-t rounded-b-lg">
                            <button
                                onClick={() => {
                                    setShowDetailModal(false);
                                    setSelectedLich(null);
                                }}
                                className="w-full px-4 py-2.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Tạo Hồ Sơ Bệnh Án */}
            {showHoSoModal && lichToCreateHoSo && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                        <FileText className="text-blue-600" size={24} />
                                        Tạo hồ sơ bệnh án
                                    </h2>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Bệnh nhân: <strong>{lichToCreateHoSo.benh_nhan.ho_ten}</strong> - {lichToCreateHoSo.ma_dat_lich}
                                    </p>
                                </div>
                                <button
                                    onClick={() => {
                                        setShowHoSoModal(false);
                                        setLichToCreateHoSo(null);
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-5">
                            {/* Thông tin lịch khám */}
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <h3 className="font-semibold text-blue-900 mb-2">Thông tin lịch khám</h3>
                                <div className="grid grid-cols-2 gap-3 text-sm">
                                    <div>
                                        <span className="text-gray-600">Lý do khám:</span>
                                        <p className="font-medium">{lichToCreateHoSo.ly_do_kham}</p>
                                    </div>
                                    <div>
                                        <span className="text-gray-600">Số điện thoại:</span>
                                        <p className="font-medium">{lichToCreateHoSo.benh_nhan.so_dien_thoai}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Form */}
                            <div className="space-y-4">
                                {/* Triệu chứng */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Triệu chứng <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        value={hoSoForm.trieu_chung}
                                        onChange={(e) => setHoSoForm({ ...hoSoForm, trieu_chung: e.target.value })}
                                        rows={3}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Mô tả triệu chứng của bệnh nhân..."
                                    />
                                </div>

                                {/* Chẩn đoán */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Chẩn đoán <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={hoSoForm.chan_doan}
                                        onChange={(e) => setHoSoForm({ ...hoSoForm, chan_doan: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="VD: Viêm họng cấp, Sốt virus..."
                                    />
                                </div>

                                {/* Kết luận */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Kết luận & Hướng điều trị <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        value={hoSoForm.ket_luan}
                                        onChange={(e) => setHoSoForm({ ...hoSoForm, ket_luan: e.target.value })}
                                        rows={4}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Kết luận khám bệnh, phương án điều trị..."
                                    />
                                </div>

                                {/* Ghi chú */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Ghi chú
                                    </label>
                                    <textarea
                                        value={hoSoForm.ghi_chu}
                                        onChange={(e) => setHoSoForm({ ...hoSoForm, ghi_chu: e.target.value })}
                                        rows={2}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Lưu ý thêm (nếu có)..."
                                    />
                                </div>
                            </div>

                            {/* Info box */}
                            <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                                <p className="text-sm text-green-800">
                                    ✅ Sau khi tạo hồ sơ, trạng thái lịch khám sẽ tự động chuyển thành <strong>"Hoàn thành"</strong>
                                </p>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-3 pt-4 border-t">
                                <button
                                    onClick={() => {
                                        setShowHoSoModal(false);
                                        setLichToCreateHoSo(null);
                                    }}
                                    className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                    disabled={submittingHoSo}
                                >
                                    Hủy
                                </button>
                                <button
                                    onClick={handleSubmitHoSo}
                                    disabled={submittingHoSo}
                                    className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {submittingHoSo ? (
                                        <>
                                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                            Đang tạo...
                                        </>
                                    ) : (
                                        <>
                                            <Save size={18} />
                                            Tạo hồ sơ & Hoàn thành
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LichLamViec;
