import React, { useState, useEffect } from 'react';
import { Users, Eye, Calendar, Clock, User, Stethoscope, FileText, XCircle, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import appointmentApi from '../api/appointmentApi';

const NguoiThanPage: React.FC = () => {
    const [appointments, setAppointments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // all, pending, confirmed, completed, cancelled
    const [selectedAppointment, setSelectedAppointment] = useState<any>(null); useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            setLoading(true);
            // Chỉ lấy lịch khám của người thân
            const response: any = await appointmentApi.layLichSuDatLich({ dat_cho_ai: 'nguoi-than' });

            if (response.success && response.data && response.data.dat_lich) {
                // Sắp xếp theo ngày mới nhất
                const sorted = response.data.dat_lich.sort((a: any, b: any) =>
                    new Date(b.ngay_kham).getTime() - new Date(a.ngay_kham).getTime()
                );
                setAppointments(sorted);
            } else if (response.success && response.data) {
                // Fallback nếu backend trả về trực tiếp
                const sorted = response.data.sort((a: any, b: any) =>
                    new Date(b.ngay_kham).getTime() - new Date(a.ngay_kham).getTime()
                );
                setAppointments(sorted);
            }
        } catch (error) {
            toast.error('Không thể tải lịch sử đặt lịch của người thân');
        } finally {
            setLoading(false);
        }
    };

    const handleCancelAppointment = async (id: number) => {
        if (!confirm('Bạn có chắc muốn hủy lịch hẹn này?')) return;

        try {
            const response: any = await appointmentApi.huyLich(id, 'Bệnh nhân hủy lịch');
            if (response.success) {
                toast.success('Đã hủy lịch hẹn thành công');
                fetchAppointments();
            }
        } catch (error: any) {
            toast.error(error.message || 'Không thể hủy lịch hẹn');
        }
    };

    const getStatusBadge = (status: string) => {
        const statusConfig: any = {
            'Chờ xác nhận': { bg: 'bg-[#FFB74D]', bgOpacity: 'bg-opacity-20', text: 'text-[#FFB74D]', icon: AlertCircle },
            'Đã xác nhận': { bg: 'bg-[#90CAF9]', bgOpacity: 'bg-opacity-20', text: 'text-[#90CAF9]', icon: CheckCircle },
            'Hoàn thành': { bg: 'bg-[#A5D6A7]', bgOpacity: 'bg-opacity-20', text: 'text-[#A5D6A7]', icon: CheckCircle },
            'Đã hủy': { bg: 'bg-[#EF9A9A]', bgOpacity: 'bg-opacity-20', text: 'text-[#EF9A9A]', icon: XCircle },
        };

        const config = statusConfig[status] || statusConfig['Chờ xác nhận'];
        const Icon = config.icon;

        return (
            <span className={`inline-flex items-center gap-1 px-4 py-2 rounded-2xl text-sm font-semibold ${config.bg} ${config.bgOpacity} ${config.text}`}>
                <Icon size={16} />
                {status}
            </span>
        );
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('vi-VN', {
            weekday: 'short',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    };

    const filteredAppointments = appointments.filter(apt => {
        if (filter === 'all') return true;
        if (filter === 'pending') return apt.trang_thai === 'Chờ xác nhận';
        if (filter === 'confirmed') return apt.trang_thai === 'Đã xác nhận';
        if (filter === 'completed') return apt.trang_thai === 'Hoàn thành';
        if (filter === 'cancelled') return apt.trang_thai === 'Đã hủy';
        return true;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#90CAF9]"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl md:text-4xl font-bold text-[#424242] mb-3 flex items-center gap-3">
                    <Users className="w-10 h-10 text-[#90CAF9]" />
                    Lịch Khám Của Người Thân
                </h1>
                <p className="text-[#757575] text-lg">Quản lý và theo dõi các lịch hẹn bạn đã đặt cho người thân</p>
            </div>

            {/* Filter Tabs */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6">
                <div className="flex flex-wrap gap-3">
                    {[
                        { key: 'all', label: 'Tất cả', count: appointments.length },
                        { key: 'pending', label: 'Chờ xác nhận', count: appointments.filter(a => a.trang_thai === 'Chờ xác nhận').length },
                        { key: 'confirmed', label: 'Đã xác nhận', count: appointments.filter(a => a.trang_thai === 'Đã xác nhận').length },
                        { key: 'completed', label: 'Hoàn thành', count: appointments.filter(a => a.trang_thai === 'Hoàn thành').length },
                        { key: 'cancelled', label: 'Đã hủy', count: appointments.filter(a => a.trang_thai === 'Đã hủy').length },
                    ].map(tab => (
                        <button
                            key={tab.key}
                            onClick={() => setFilter(tab.key)}
                            className={`px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${filter === tab.key
                                ? 'bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white shadow-[0_4px_15px_rgba(144,202,249,0.4)]'
                                : 'bg-[#F5F5F5] text-[#757575] hover:bg-[#90CAF9] hover:bg-opacity-20 hover:text-[#90CAF9]'
                                }`}
                        >
                            {tab.label} ({tab.count})
                        </button>
                    ))}
                </div>
            </div>

            {/* Appointments List */}
            {filteredAppointments.length === 0 ? (
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-16 text-center">
                    <Users className="mx-auto mb-6 text-[#90CAF9]" size={80} />
                    <h3 className="text-2xl font-bold text-[#424242] mb-3">
                        Không có lịch hẹn nào
                    </h3>
                    <p className="text-[#757575] text-lg">
                        {filter === 'all'
                            ? 'Bạn chưa đặt lịch khám cho người thân'
                            : `Không có lịch hẹn ${filter === 'pending' ? 'chờ xác nhận' : filter === 'confirmed' ? 'đã xác nhận' : filter === 'completed' ? 'hoàn thành' : 'đã hủy'}`
                        }
                    </p>
                </div>
            ) : (
                <div className="grid gap-5">
                    {filteredAppointments.map((appointment) => (
                        <div
                            key={appointment.id}
                            className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                                <div className="flex-1 space-y-4">
                                    {/* Thông tin người đăng ký */}
                                    {appointment.benhNhan?.nguoiDung && (
                                        <div className="flex items-center gap-4">
                                            <div className="bg-[#64B5F6] bg-opacity-20 p-3 rounded-2xl">
                                                <User className="text-[#64B5F6]" size={22} />
                                            </div>
                                            <div>
                                                <p className="text-sm text-[#757575] font-medium">Người đăng ký</p>
                                                <p className="font-bold text-[#424242] text-lg">
                                                    {appointment.benhNhan.nguoiDung.ho_ten}
                                                    {appointment.benhNhan.nguoiDung.so_dien_thoai && (
                                                        <span className="ml-2 text-sm text-[#757575]">
                                                            📱 {appointment.benhNhan.nguoiDung.so_dien_thoai}
                                                        </span>
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {/* Thông tin người khám */}
                                    {appointment.benh_nhan_ho_ten && (
                                        <div className="flex items-center gap-4">
                                            <div className="bg-[#CE93D8] bg-opacity-20 p-3 rounded-2xl">
                                                <Users className="text-[#CE93D8]" size={22} />
                                            </div>
                                            <div>
                                                <p className="text-sm text-[#757575] font-medium">Người khám</p>
                                                <p className="font-bold text-[#424242] text-lg">
                                                    {appointment.benh_nhan_ho_ten}
                                                    {appointment.nguoi_than_quan_he && (
                                                        <span className="ml-2 text-sm px-3 py-1 bg-[#CE93D8] bg-opacity-20 text-[#CE93D8] rounded-full">
                                                            {appointment.nguoi_than_quan_he}
                                                        </span>
                                                    )}
                                                </p>
                                                {appointment.benh_nhan_so_dien_thoai && (
                                                    <p className="text-sm text-[#757575] mt-1">
                                                        📱 {appointment.benh_nhan_so_dien_thoai}
                                                    </p>
                                                )}
                                                {appointment.benh_nhan_ngay_sinh && (
                                                    <p className="text-sm text-[#757575] mt-1">
                                                        🎂 {new Date(appointment.benh_nhan_ngay_sinh).toLocaleDateString('vi-VN')}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Bác sĩ */}
                                    <div className="flex items-center gap-4">
                                        <div className="bg-[#90CAF9] bg-opacity-20 p-3 rounded-2xl">
                                            <User className="text-[#90CAF9]" size={22} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-[#757575] font-medium">Bác sĩ</p>
                                            <p className="font-bold text-[#424242] text-lg">
                                                {appointment.bacSi?.nguoiDung?.ho_ten || 'Đang cập nhật'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Chuyên khoa */}
                                    <div className="flex items-center gap-4">
                                        <div className="bg-[#A5D6A7] bg-opacity-20 p-3 rounded-2xl">
                                            <Stethoscope className="text-[#A5D6A7]" size={22} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-[#757575] font-medium">Chuyên khoa</p>
                                            <p className="font-bold text-[#424242] text-lg">
                                                {appointment.chuyenKhoa?.ten_chuyen_khoa || 'Đang cập nhật'}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Ngày giờ */}
                                    <div className="flex items-center gap-4">
                                        <div className="bg-[#FFB74D] bg-opacity-20 p-3 rounded-2xl">
                                            <Calendar className="text-[#FFB74D]" size={22} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-[#757575] font-medium">Thời gian</p>
                                            <p className="font-bold text-[#424242] text-lg">
                                                {formatDate(appointment.ngay_kham)} - {appointment.gio_kham}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Lý do */}
                                    {appointment.ly_do_kham && (
                                        <div className="flex items-start gap-4">
                                            <div className="bg-[#F5F5F5] p-3 rounded-2xl">
                                                <FileText className="text-[#757575]" size={22} />
                                            </div>
                                            <div>
                                                <p className="text-sm text-[#757575] font-medium">Lý do khám</p>
                                                <p className="text-[#424242] leading-relaxed">{appointment.ly_do_kham}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Status & Actions */}
                                <div className="flex flex-col items-end gap-4">
                                    {getStatusBadge(appointment.trang_thai)}

                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => setSelectedAppointment(appointment)}
                                            className="px-5 py-3 bg-[#90CAF9] bg-opacity-20 text-[#90CAF9] rounded-2xl hover:bg-opacity-30 transition-all duration-300 flex items-center gap-2 font-semibold"
                                        >
                                            <Eye size={18} />
                                            Chi tiết
                                        </button>

                                        {(appointment.trang_thai === 'Chờ xác nhận' || appointment.trang_thai === 'Đã xác nhận') && (
                                            <button
                                                onClick={() => handleCancelAppointment(appointment.id)}
                                                className="px-5 py-3 bg-[#EF9A9A] bg-opacity-20 text-[#EF9A9A] rounded-2xl hover:bg-opacity-30 transition-all duration-300 flex items-center gap-2 font-semibold"
                                            >
                                                <XCircle size={18} />
                                                Hủy lịch
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Detail Modal */}
            {selectedAppointment && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto shadow-[0_20px_60px_rgba(0,0,0,0.3)]">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-3xl font-bold text-[#424242]">Chi tiết lịch hẹn</h2>
                            <button
                                onClick={() => setSelectedAppointment(null)}
                                className="text-[#757575] hover:text-[#EF9A9A] transition-colors duration-300"
                            >
                                <XCircle size={28} />
                            </button>
                        </div>

                        <div className="space-y-5">
                            <div className="bg-[#F5F5F5] p-5 rounded-2xl">
                                <p className="text-sm text-[#757575] font-medium mb-1">Mã lịch hẹn</p>
                                <p className="font-bold text-[#424242] text-xl">#{selectedAppointment.id}</p>
                            </div>

                            <div className="bg-[#F5F5F5] p-5 rounded-2xl">
                                <p className="text-sm text-[#757575] font-medium mb-2">Trạng thái</p>
                                {getStatusBadge(selectedAppointment.trang_thai)}
                            </div>

                            {/* Thông tin người đăng ký */}
                            {selectedAppointment.benhNhan?.nguoiDung && (
                                <div className="bg-[#64B5F6] bg-opacity-10 p-5 rounded-2xl border-2 border-[#64B5F6] border-opacity-20">
                                    <p className="text-sm text-[#757575] font-medium mb-1">Người đăng ký</p>
                                    <p className="font-bold text-[#424242] text-lg">
                                        {selectedAppointment.benhNhan.nguoiDung.ho_ten}
                                    </p>
                                    {selectedAppointment.benhNhan.nguoiDung.so_dien_thoai && (
                                        <p className="text-sm text-[#757575] mt-1">
                                            📱 {selectedAppointment.benhNhan.nguoiDung.so_dien_thoai}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* Thông tin người khám */}
                            {selectedAppointment.benh_nhan_ho_ten && (
                                <div className="bg-[#CE93D8] bg-opacity-10 p-5 rounded-2xl border-2 border-[#CE93D8] border-opacity-20">
                                    <p className="text-sm text-[#757575] font-medium mb-1">Người khám</p>
                                    <p className="font-bold text-[#424242] text-lg">
                                        {selectedAppointment.benh_nhan_ho_ten}
                                        {selectedAppointment.nguoi_than_quan_he && (
                                            <span className="ml-2 text-sm px-3 py-1 bg-[#CE93D8] bg-opacity-20 text-[#CE93D8] rounded-full">
                                                {selectedAppointment.nguoi_than_quan_he}
                                            </span>
                                        )}
                                    </p>
                                </div>
                            )}

                            <div className="bg-[#90CAF9] bg-opacity-10 p-5 rounded-2xl border-2 border-[#90CAF9] border-opacity-20">
                                <p className="text-sm text-[#757575] font-medium mb-1">Bác sĩ</p>
                                <p className="font-bold text-[#424242] text-lg">{selectedAppointment.bacSi?.nguoiDung?.ho_ten}</p>
                            </div>

                            <div className="bg-[#A5D6A7] bg-opacity-10 p-5 rounded-2xl border-2 border-[#A5D6A7] border-opacity-20">
                                <p className="text-sm text-[#757575] font-medium mb-1">Chuyên khoa</p>
                                <p className="font-bold text-[#424242] text-lg">{selectedAppointment.chuyenKhoa?.ten_chuyen_khoa}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-[#FFB74D] bg-opacity-10 p-5 rounded-2xl border-2 border-[#FFB74D] border-opacity-20">
                                    <p className="text-sm text-[#757575] font-medium mb-1">Ngày khám</p>
                                    <p className="font-bold text-[#424242]">{formatDate(selectedAppointment.ngay_kham)}</p>
                                </div>

                                <div className="bg-[#FFB74D] bg-opacity-10 p-5 rounded-2xl border-2 border-[#FFB74D] border-opacity-20">
                                    <p className="text-sm text-[#757575] font-medium mb-1">Giờ khám</p>
                                    <p className="font-bold text-[#424242] text-lg">{selectedAppointment.gio_kham}</p>
                                </div>
                            </div>

                            {selectedAppointment.ly_do_kham && (
                                <div className="bg-[#F5F5F5] p-5 rounded-2xl">
                                    <p className="text-sm text-[#757575] font-medium mb-2">Lý do khám</p>
                                    <p className="text-[#424242] leading-relaxed">{selectedAppointment.ly_do_kham}</p>
                                </div>
                            )}

                            {selectedAppointment.ghi_chu && (
                                <div className="bg-[#F5F5F5] p-5 rounded-2xl">
                                    <p className="text-sm text-[#757575] font-medium mb-2">Ghi chú</p>
                                    <p className="text-[#424242] leading-relaxed">{selectedAppointment.ghi_chu}</p>
                                </div>
                            )}

                            <div className="pt-6 border-t-2 border-[#F5F5F5]">
                                <button
                                    onClick={() => setSelectedAppointment(null)}
                                    className="w-full px-6 py-4 bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white rounded-2xl font-semibold hover:shadow-[0_8px_20px_rgba(144,202,249,0.4)] transition-all duration-300 hover:-translate-y-0.5"
                                >
                                    Đóng
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NguoiThanPage;
