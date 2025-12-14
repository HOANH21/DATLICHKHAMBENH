import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Calendar, Clock, User, Stethoscope, FileText, XCircle, CheckCircle, AlertCircle, Eye, Briefcase, ChevronLeft, ChevronRight } from 'lucide-react';
import appointmentApi from '@/api/appointmentApi';
import khamXinViecApi from '@/api/khamXinViecApi';
import taiKhamApi from '@/api/taiKhamApi';

const LichSuDatLich = () => {
    const [appointments, setAppointments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // all, pending, confirmed, completed, cancelled
    const [loaiLichFilter, setLoaiLichFilter] = useState('all'); // all, xin-viec, dinh-ky, tai-kham, thuong
    const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
    const [showCancelConfirm, setShowCancelConfirm] = useState(false);
    const [appointmentToCancel, setAppointmentToCancel] = useState<number | null>(null);

    // ✅ Phân trang
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10); // Số lịch mỗi trang

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            setLoading(true);

            // ✅ LẤY CẢ 3 LOẠI LỊCH KHÁM
            const [lichKhamResponse, khamXinViecResponse, taiKhamResponse]: any = await Promise.all([
                appointmentApi.layLichSuDatLich({ dat_cho_ai: 'chinh-toi', limit: 1000 }),
                khamXinViecApi.layDanhSachKhamXinViec().catch(() => ({ success: true, data: [] })),
                taiKhamApi.layDanhSachLichTaiKham().catch(() => ({ success: true, data: [] }))
            ]);

            let allAppointments: any[] = [];
            const khamXinViecDatLichIds = new Set<string>(); // ✅ Lưu danh sách dat_lich_id của khám xin việc
            const taiKhamDatLichIds = new Set<string>(); // ✅ Lưu danh sách dat_lich_id của tái khám

            // 1. Lịch tái khám từ đề xuất (XỬ LÝ TRƯỚC)
            if (taiKhamResponse.success && taiKhamResponse.data) {
                const taiKhamList = taiKhamResponse.data.map((item: any) => {
                    const datLichId = item.dat_lich_id || item.datLich?.id;
                    if (datLichId) {
                        taiKhamDatLichIds.add(String(datLichId));
                    }

                    return {
                        id: datLichId || `tk-${item.id}`,
                        dat_lich_id: datLichId, // ✅ Lưu riêng dat_lich_id để kiểm tra
                        tai_kham_id: item.id,
                        ma_dat_lich: item.datLich?.ma_dat_lich || item.de_xuat?.datLichGoc?.ma_dat_lich || 'N/A',
                        ngay_kham: item.datLich?.ngay_kham || item.ngay_kham,
                        gio_kham: item.datLich?.gio_kham || item.gio_kham,
                        trang_thai: item.datLich?.trang_thai || item.trang_thai || 'Chờ xác nhận',
                        ly_do_kham: `Tái khám - ${item.de_xuat?.ly_do_tai_kham || 'Theo đề xuất bác sĩ'}`,
                        loai_lich: 'Tái khám',
                        loai_lich_key: 'tai-kham',
                        bacSi: item.datLich?.bacSi || item.de_xuat?.bacSi,
                        chuyenKhoa: item.datLich?.chuyenKhoa || { ten_chuyen_khoa: 'Tái khám' },
                        benhNhan: item.datLich?.benhNhan,
                        de_xuat: item.de_xuat
                    };
                });
                allAppointments = [...taiKhamList];
            }

            // 2. Lịch khám xin việc (XỬ LÝ TRƯỚC)
            if (khamXinViecResponse.success && khamXinViecResponse.data) {
                const khamXinViecList = khamXinViecResponse.data.map((item: any) => {
                    const datLichId = item.dat_lich_id || item.datLich?.id;
                    if (datLichId) {
                        khamXinViecDatLichIds.add(String(datLichId)); // ✅ Đánh dấu dat_lich_id này đã được xử lý
                    }

                    return {
                        id: datLichId || `kxv-${item.id}`, // ✅ Dùng dat_lich_id làm key chính, fallback về kxv-{id}
                        dat_lich_id: datLichId, // ✅ Lưu riêng dat_lich_id để kiểm tra
                        kham_xin_viec_id: item.id, // ✅ Lưu ID gốc của khám xin việc
                        ma_dat_lich: item.datLich?.ma_dat_lich || 'N/A',
                        ngay_kham: item.datLich?.ngay_kham || item.ngay_kham,
                        gio_kham: item.datLich?.gio_kham || item.gio_kham,
                        trang_thai: item.datLich?.trang_thai || item.trang_thai || 'Chờ xác nhận',
                        ly_do_kham: `Khám xin việc - ${item.cong_ty_tuyen_dung} - ${item.vi_tri_ung_tuyen}`,
                        loai_lich: 'Khám xin việc',
                        loai_lich_key: 'xin-viec', // ✅ Key để filter
                        loai_kham: item.loai_kham,
                        cong_ty: item.cong_ty_tuyen_dung,
                        vi_tri: item.vi_tri_ung_tuyen,
                        bacSi: item.datLich?.bacSi,
                        chuyenKhoa: item.datLich?.chuyenKhoa || { ten_chuyen_khoa: 'Khám sức khỏe tổng quát' },
                        benhNhan: item.datLich?.benhNhan
                    };
                });
                allAppointments = [...allAppointments, ...khamXinViecList];
            }

            // 3. Lịch khám thông thường (LỌC BỎ TRÙNG)
            if (lichKhamResponse.success && lichKhamResponse.data && lichKhamResponse.data.dat_lich) {
                const lichKhamList = lichKhamResponse.data.dat_lich
                    .filter((item: any) =>
                        !khamXinViecDatLichIds.has(String(item.id)) &&
                        !taiKhamDatLichIds.has(String(item.id))
                    ) // ✅ Chỉ lấy những lịch KHÔNG phải khám xin việc và KHÔNG phải tái khám từ đề xuất
                    .map((item: any) => {
                        // ✅ Xác định loại lịch dựa vào loai_lich_kham (ENUM string) hoặc ly_do_kham
                        let loaiLichKey = 'thuong';
                        let loaiLichLabel = 'Khám thông thường';

                        const lyDoLower = item.ly_do_kham?.toLowerCase() || '';

                        // Kiểm tra field loai_lich_kham (ENUM) từ DB
                        if (
                            item.loai_lich_kham === 'Tái khám' ||
                            lyDoLower.includes('tái khám') ||
                            lyDoLower.includes('tai kham')
                        ) {
                            loaiLichKey = 'tai-kham';
                            loaiLichLabel = 'Tái khám';
                        } else if (
                            item.loai_lich_kham === 'Khám định kỳ' ||
                            lyDoLower.includes('định kỳ') ||
                            lyDoLower.includes('dinh ky')
                        ) {
                            loaiLichKey = 'dinh-ky';
                            loaiLichLabel = 'Khám định kỳ';
                        } else if (
                            item.loai_lich_kham === 'Khám xin việc' ||
                            lyDoLower.includes('xin việc') ||
                            lyDoLower.includes('xin viec')
                        ) {
                            loaiLichKey = 'xin-viec';
                            loaiLichLabel = 'Khám xin việc';
                        }

                        return {
                            ...item,
                            loai_lich: loaiLichLabel,
                            loai_lich_key: loaiLichKey
                        };
                    });
                allAppointments = [...allAppointments, ...lichKhamList];
            } else if (lichKhamResponse.success && lichKhamResponse.data) {
                const lichKhamList = lichKhamResponse.data
                    .filter((item: any) => !khamXinViecDatLichIds.has(String(item.id))) // ✅ Chỉ lấy những lịch KHÔNG phải khám xin việc
                    .map((item: any) => {
                        // ✅ Xác định loại lịch dựa vào loai_lich_kham (ENUM string)
                        let loaiLichKey = 'thuong';
                        let loaiLichLabel = 'Khám thông thường';

                        const lyDoLower = item.ly_do_kham?.toLowerCase() || '';

                        // Kiểm tra field loai_lich_kham (ENUM) từ DB
                        if (
                            item.loai_lich_kham === 'Tái khám' ||
                            lyDoLower.includes('tái khám') ||
                            lyDoLower.includes('tai kham')
                        ) {
                            loaiLichKey = 'tai-kham';
                            loaiLichLabel = 'Tái khám';
                        } else if (
                            item.loai_lich_kham === 'Khám định kỳ' ||
                            lyDoLower.includes('định kỳ') ||
                            lyDoLower.includes('dinh ky')
                        ) {
                            loaiLichKey = 'dinh-ky';
                            loaiLichLabel = 'Khám định kỳ';
                        } else if (
                            item.loai_lich_kham === 'Khám xin việc' ||
                            lyDoLower.includes('xin việc') ||
                            lyDoLower.includes('xin viec')
                        ) {
                            loaiLichKey = 'xin-viec';
                            loaiLichLabel = 'Khám xin việc';
                        }

                        return {
                            ...item,
                            loai_lich: loaiLichLabel,
                            loai_lich_key: loaiLichKey
                        };
                    });
                allAppointments = [...allAppointments, ...lichKhamList];
            }

            // Sắp xếp theo ngày mới nhất
            const sorted = allAppointments.sort((a: any, b: any) => {
                const dateA = a.ngay_kham ? new Date(a.ngay_kham).getTime() : 0;
                const dateB = b.ngay_kham ? new Date(b.ngay_kham).getTime() : 0;
                return dateB - dateA;
            });

            console.log('📋 Tổng số lịch:', sorted.length, '- Khám xin việc:', khamXinViecDatLichIds.size);
            console.log('🔍 Chi tiết các lịch:', sorted.map((item: any) => ({
                id: item.id,
                ma_dat_lich: item.ma_dat_lich,
                loai_lich_key: item.loai_lich_key,
                loai_lich_kham: item.loai_lich_kham,
                ly_do_kham: item.ly_do_kham
            })));
            setAppointments(sorted);
        } catch (error) {
            console.error('Lỗi tải lịch sử:', error);
            toast.error('Không thể tải lịch sử đặt lịch');
        } finally {
            setLoading(false);
        }
    };

    const handleCancelAppointment = async (id: number | string, appointment?: any) => {
        // ✅ Kiểm tra ID hợp lệ
        if (typeof id === 'string' && id.startsWith('tk-')) {
            toast.error('Lịch tái khám này chưa được đặt. Không thể hủy!');
            return;
        }
        if (typeof id === 'string' && id.startsWith('kxv-')) {
            toast.error('Lịch khám xin việc này chưa được đặt. Không thể hủy!');
            return;
        }

        setAppointmentToCancel(Number(id));
        setShowCancelConfirm(true);
    };

    const confirmCancelAppointment = async () => {
        if (!appointmentToCancel) return;

        try {
            const response: any = await appointmentApi.huyLich(appointmentToCancel, 'Bệnh nhân hủy lịch');
            if (response.success) {
                toast.success('Đã hủy lịch hẹn thành công');
                fetchAppointments();
            }
        } catch (error: any) {
            toast.error(error.message || 'Không thể hủy lịch hẹn');
        } finally {
            setShowCancelConfirm(false);
            setAppointmentToCancel(null);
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
        // Filter theo trạng thái
        let passStatusFilter = true;
        if (filter === 'pending') passStatusFilter = apt.trang_thai === 'Chờ xác nhận';
        else if (filter === 'confirmed') passStatusFilter = apt.trang_thai === 'Đã xác nhận';
        else if (filter === 'completed') passStatusFilter = apt.trang_thai === 'Hoàn thành';
        else if (filter === 'cancelled') passStatusFilter = apt.trang_thai === 'Đã hủy';

        // Filter theo loại lịch
        let passLoaiLichFilter = true;
        if (loaiLichFilter !== 'all') {
            passLoaiLichFilter = apt.loai_lich_key === loaiLichFilter;
        }

        return passStatusFilter && passLoaiLichFilter;
    });

    // ✅ Phân trang
    const totalPages = Math.ceil(filteredAppointments.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentAppointments = filteredAppointments.slice(indexOfFirstItem, indexOfLastItem);

    // Reset về trang 1 khi thay đổi filter
    useEffect(() => {
        setCurrentPage(1);
    }, [filter, loaiLichFilter]);

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const getPageNumbers = () => {
        const pages = [];
        const maxPagesToShow = 5;

        if (totalPages <= maxPagesToShow) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 4; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
            } else {
                pages.push(1);
                pages.push('...');
                pages.push(currentPage - 1);
                pages.push(currentPage);
                pages.push(currentPage + 1);
                pages.push('...');
                pages.push(totalPages);
            }
        }

        return pages;
    };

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
                <h1 className="text-3xl md:text-4xl font-bold text-[#424242] mb-3">Lịch Sử Đặt Lịch</h1>
                <p className="text-[#757575] text-lg">Quản lý và theo dõi các lịch hẹn của bạn</p>
            </div>

            {/* Filter Tabs */}
            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 space-y-6">
                {/* Bộ lọc theo loại lịch khám */}
                <div>
                    <h3 className="text-sm font-semibold text-[#757575] mb-3">Loại lịch khám</h3>
                    <div className="flex flex-wrap gap-3">
                        {[
                            { key: 'all', label: '📋 Tất cả', count: appointments.length },
                            { key: 'xin-viec', label: '💼 Khám xin việc', count: appointments.filter(a => a.loai_lich_key === 'xin-viec').length },
                            { key: 'dinh-ky', label: '🔄 Khám định kỳ', count: appointments.filter(a => a.loai_lich_key === 'dinh-ky').length },
                            { key: 'tai-kham', label: '🔁 Tái khám', count: appointments.filter(a => a.loai_lich_key === 'tai-kham').length },
                            { key: 'thuong', label: '🏥 Khám thường', count: appointments.filter(a => a.loai_lich_key === 'thuong').length },
                        ].map(tab => (
                            <button
                                key={tab.key}
                                onClick={() => setLoaiLichFilter(tab.key)}
                                className={`px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${loaiLichFilter === tab.key
                                    ? 'bg-gradient-to-r from-[#A5D6A7] to-[#81C784] text-white shadow-[0_4px_15px_rgba(165,214,167,0.4)]'
                                    : 'bg-[#F5F5F5] text-[#757575] hover:bg-[#A5D6A7] hover:bg-opacity-20 hover:text-[#A5D6A7]'
                                    }`}
                            >
                                {tab.label} ({tab.count})
                            </button>
                        ))}
                    </div>
                </div>

                {/* Bộ lọc theo trạng thái */}
                <div>
                    <h3 className="text-sm font-semibold text-[#757575] mb-3">Trạng thái</h3>
                    <div className="flex flex-wrap gap-3">
                        {[
                            { key: 'all', label: 'Tất cả', count: loaiLichFilter === 'all' ? appointments.length : appointments.filter(a => a.loai_lich_key === loaiLichFilter).length },
                            { key: 'pending', label: 'Chờ xác nhận', count: (loaiLichFilter === 'all' ? appointments : appointments.filter(a => a.loai_lich_key === loaiLichFilter)).filter(a => a.trang_thai === 'Chờ xác nhận').length },
                            { key: 'confirmed', label: 'Đã xác nhận', count: (loaiLichFilter === 'all' ? appointments : appointments.filter(a => a.loai_lich_key === loaiLichFilter)).filter(a => a.trang_thai === 'Đã xác nhận').length },
                            { key: 'completed', label: 'Hoàn thành', count: (loaiLichFilter === 'all' ? appointments : appointments.filter(a => a.loai_lich_key === loaiLichFilter)).filter(a => a.trang_thai === 'Hoàn thành').length },
                            { key: 'cancelled', label: 'Đã hủy', count: (loaiLichFilter === 'all' ? appointments : appointments.filter(a => a.loai_lich_key === loaiLichFilter)).filter(a => a.trang_thai === 'Đã hủy').length },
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
            </div>

            {/* Appointments List */}
            {filteredAppointments.length === 0 ? (
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-16 text-center">
                    <Calendar className="mx-auto mb-6 text-[#90CAF9]" size={80} />
                    <h3 className="text-2xl font-bold text-[#424242] mb-3">
                        Không có lịch hẹn nào
                    </h3>
                    <p className="text-[#757575] text-lg">
                        {filter === 'all'
                            ? 'Bạn chưa đặt lịch khám nào'
                            : `Không có lịch hẹn ${filter === 'pending' ? 'chờ xác nhận' : filter === 'confirmed' ? 'đã xác nhận' : filter === 'completed' ? 'hoàn thành' : 'đã hủy'}`
                        }
                    </p>
                </div>
            ) : (
                <>
                    {/* Thông tin phân trang */}
                    <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] px-6 py-4">
                        <p className="text-[#757575] text-center">
                            Hiển thị <span className="font-semibold text-[#424242]">{indexOfFirstItem + 1}</span> - <span className="font-semibold text-[#424242]">{Math.min(indexOfLastItem, filteredAppointments.length)}</span> trong tổng số <span className="font-semibold text-[#424242]">{filteredAppointments.length}</span> lịch hẹn
                        </p>
                    </div>

                    <div className="grid gap-5">
                        {currentAppointments.map((appointment) => (
                            <div
                                key={appointment.id}
                                className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                                    <div className="flex-1 space-y-4">
                                        {/* Badge loại lịch */}
                                        <div className="flex items-center gap-2">
                                            {appointment.loai_lich_key === 'xin-viec' && (
                                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFB74D] bg-opacity-20 text-[#FFB74D] rounded-full text-sm font-semibold">
                                                    <Briefcase size={16} />
                                                    Khám xin việc
                                                </div>
                                            )}
                                            {appointment.loai_lich_key === 'dinh-ky' && (
                                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#9C27B0] bg-opacity-20 text-[#9C27B0] rounded-full text-sm font-semibold">
                                                    🔄 Khám định kỳ
                                                </div>
                                            )}
                                            {appointment.loai_lich_key === 'tai-kham' && (
                                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF9800] bg-opacity-20 text-[#FF9800] rounded-full text-sm font-semibold">
                                                    🔁 Tái khám
                                                </div>
                                            )}
                                            {appointment.loai_lich_key === 'thuong' && (
                                                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2196F3] bg-opacity-20 text-[#2196F3] rounded-full text-sm font-semibold">
                                                    🏥 Khám thường
                                                </div>
                                            )}
                                        </div>

                                        {/* Bác sĩ */}
                                        <div className="flex items-center gap-4">
                                            <div className="bg-[#90CAF9] bg-opacity-20 p-3 rounded-2xl overflow-hidden">
                                                {appointment.bacSi?.anh_dai_dien ? (
                                                    <img
                                                        src={`http://localhost:5000${appointment.bacSi.anh_dai_dien}`}
                                                        alt={appointment.bacSi?.nguoiDung?.ho_ten}
                                                        className="w-12 h-12 rounded-xl object-cover"
                                                    />
                                                ) : (
                                                    <User className="text-[#90CAF9]" size={22} />
                                                )}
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
                                                    {appointment.chuyenKhoa?.ten_chuyen_khoa || 'Khám sức khỏe tổng quát'}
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
                                                    {appointment.ngay_kham ? formatDate(appointment.ngay_kham) : 'Chưa có ngày khám'} - {appointment.gio_kham || 'Chưa có giờ'}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Thông tin khám xin việc */}
                                        {appointment.loai_lich === 'Khám xin việc' && appointment.cong_ty && (
                                            <div className="flex items-start gap-4">
                                                <div className="bg-[#F5F5F5] p-3 rounded-2xl">
                                                    <Briefcase className="text-[#757575]" size={22} />
                                                </div>
                                                <div>
                                                    <p className="text-sm text-[#757575] font-medium">Công ty & Vị trí</p>
                                                    <p className="font-bold text-[#424242]">{appointment.cong_ty}</p>
                                                    <p className="text-[#757575]">{appointment.vi_tri}</p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Lý do */}
                                        {appointment.ly_do_kham && appointment.loai_lich !== 'Khám xin việc' && (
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

                                            {/* ✅ Hiển thị nút hủy: Chỉ ẩn khi ID là string "tk-" hoặc "kxv-" */}
                                            {(appointment.trang_thai === 'Chờ xác nhận' || appointment.trang_thai === 'Đã xác nhận') &&
                                                !(typeof appointment.id === 'string' && (appointment.id.startsWith('tk-') || appointment.id.startsWith('kxv-'))) && (
                                                    <button
                                                        onClick={() => handleCancelAppointment(appointment.id, appointment)}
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
                </>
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

                            {/* Thông tin người khám */}
                            {selectedAppointment.benhNhan && (
                                <div className="bg-[#81C784] bg-opacity-10 p-5 rounded-2xl border-2 border-[#81C784] border-opacity-20">
                                    <p className="text-sm text-[#757575] font-medium mb-1">Người khám</p>
                                    <p className="font-bold text-[#424242] text-lg">
                                        {selectedAppointment.benhNhan.nguoiDung?.ho_ten || 'Đang cập nhật'}
                                    </p>
                                    {selectedAppointment.benhNhan.nguoiDung?.so_dien_thoai && (
                                        <p className="text-[#757575] text-sm mt-1">
                                            📱 {selectedAppointment.benhNhan.nguoiDung.so_dien_thoai}
                                        </p>
                                    )}
                                </div>
                            )}

                            {/* Thông tin người thân liên hệ (nếu có) */}
                            {(selectedAppointment.benh_nhan_nguoi_lien_he || selectedAppointment.benh_nhan_sdt_lien_he) && (
                                <div className="bg-[#CE93D8] bg-opacity-10 p-5 rounded-2xl border-2 border-[#CE93D8] border-opacity-20">
                                    <p className="text-sm text-[#757575] font-medium mb-1">Người thân liên hệ</p>
                                    {selectedAppointment.benh_nhan_nguoi_lien_he && (
                                        <p className="font-bold text-[#424242] text-lg">
                                            {selectedAppointment.benh_nhan_nguoi_lien_he}
                                        </p>
                                    )}
                                    {selectedAppointment.benh_nhan_sdt_lien_he && (
                                        <p className="text-[#757575] text-sm mt-1">
                                            📱 {selectedAppointment.benh_nhan_sdt_lien_he}
                                        </p>
                                    )}
                                    {selectedAppointment.benh_nhan_quan_he_lien_he && (
                                        <p className="text-[#CE93D8] text-sm mt-1">
                                            Quan hệ: {selectedAppointment.benh_nhan_quan_he_lien_he}
                                        </p>
                                    )}
                                </div>
                            )}

                            <div className="bg-[#90CAF9] bg-opacity-10 p-5 rounded-2xl border-2 border-[#90CAF9] border-opacity-20">
                                <p className="text-sm text-[#757575] font-medium mb-1">Bác sĩ</p>
                                <div className="flex items-center gap-3 mt-2">
                                    <div className="w-12 h-12 bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] rounded-xl flex items-center justify-center overflow-hidden">
                                        {selectedAppointment.bacSi?.anh_dai_dien ? (
                                            <img
                                                src={`http://localhost:5000${selectedAppointment.bacSi.anh_dai_dien}`}
                                                alt={selectedAppointment.bacSi?.nguoiDung?.ho_ten}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <User className="text-white" size={20} />
                                        )}
                                    </div>
                                    <p className="font-bold text-[#424242] text-lg">{selectedAppointment.bacSi?.nguoiDung?.ho_ten}</p>
                                </div>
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

            {/* Phân trang */}
            {filteredAppointments.length > 0 && totalPages > 1 && (
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6">
                    <div className="flex items-center justify-between flex-wrap gap-4">
                        {/* Nút Previous */}
                        <button
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${currentPage === 1
                                ? 'bg-[#F5F5F5] text-[#BDBDBD] cursor-not-allowed'
                                : 'bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white hover:shadow-[0_4px_15px_rgba(144,202,249,0.4)] hover:-translate-y-0.5'
                                }`}
                        >
                            <ChevronLeft size={20} />
                            Trước
                        </button>

                        {/* Số trang */}
                        <div className="flex items-center gap-2">
                            {getPageNumbers().map((page, index) => (
                                page === '...' ? (
                                    <span key={`ellipsis-${index}`} className="px-3 py-2 text-[#757575]">...</span>
                                ) : (
                                    <button
                                        key={page}
                                        onClick={() => handlePageChange(page as number)}
                                        className={`w-12 h-12 rounded-2xl font-semibold transition-all duration-300 ${currentPage === page
                                            ? 'bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white shadow-[0_4px_15px_rgba(144,202,249,0.4)]'
                                            : 'bg-[#F5F5F5] text-[#757575] hover:bg-[#90CAF9] hover:bg-opacity-20 hover:text-[#90CAF9]'
                                            }`}
                                    >
                                        {page}
                                    </button>
                                )
                            ))}
                        </div>

                        {/* Nút Next */}
                        <button
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-semibold transition-all duration-300 ${currentPage === totalPages
                                ? 'bg-[#F5F5F5] text-[#BDBDBD] cursor-not-allowed'
                                : 'bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white hover:shadow-[0_4px_15px_rgba(144,202,249,0.4)] hover:-translate-y-0.5'
                                }`}
                        >
                            Sau
                            <ChevronRight size={20} />
                        </button>
                    </div>

                    {/* Thông tin trang hiện tại */}
                    <p className="text-center text-[#757575] text-sm mt-4">
                        Trang {currentPage} / {totalPages}
                    </p>
                </div>
            )}

            {/* ✅ Confirm Modal */}
            {showCancelConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                                <AlertCircle className="text-red-600" size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-800">Xác nhận hủy lịch</h3>
                        </div>
                        <p className="text-gray-600 mb-6">
                            Bạn có chắc chắn muốn hủy lịch hẹn này không?
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    setShowCancelConfirm(false);
                                    setAppointmentToCancel(null);
                                }}
                                className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                            >
                                Không
                            </button>
                            <button
                                onClick={confirmCancelAppointment}
                                className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                            >
                                Có, hủy lịch
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LichSuDatLich;
