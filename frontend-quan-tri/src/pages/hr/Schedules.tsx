import { useState, useEffect } from 'react';
import {
    CalendarIcon,
    PlusIcon,
    MagnifyingGlassIcon,
    PencilIcon,
    TrashIcon,
    XMarkIcon,
    ClockIcon,
    UserIcon,
    BuildingOfficeIcon
} from '@heroicons/react/24/outline';
import lichLamViecApi, { LichLamViec } from '../../api/lichLamViecApi';
import phongKhamApi, { PhongKham } from '../../api/phongKhamApi';
import { toast } from 'react-toastify';
import axiosClient from '../../api/axiosClient';

// Interface cho Bác sĩ
interface BacSi {
    id: number;
    nguoi_dung_id: number;
    ma_bac_si: string;
    ho_ten: string;
    hoc_vi: string;
    chuyen_khoa_id: number;
    kinh_nghiem: number;
    gia_kham: number;
    mo_ta?: string;
    trang_thai: string;
    avatar?: string;
    chuyenKhoa?: {
        id: number;
        ten_chuyen_khoa: string;
    };
    nguoiDung?: {
        email: string;
        so_dien_thoai: string;
    };
}

const HRSchedules = () => {
    const [schedules, setSchedules] = useState<LichLamViec[]>([]);
    const [allDoctors, setAllDoctors] = useState<any[]>([]); // Lưu tất cả bác sĩ
    const [doctors, setDoctors] = useState<any[]>([]); // Danh sách bác sĩ đã filter
    const [rooms, setRooms] = useState<any[]>([]);
    const [specialties, setSpecialties] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [itemsPerPage] = useState(20);

    // Filters
    const [selectedDoctor, setSelectedDoctor] = useState('');
    const [selectedRoom, setSelectedRoom] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState('');
    const [selectedDay, setSelectedDay] = useState('');
    const [selectedDate, setSelectedDate] = useState('');

    // Modals
    const [showAddModal, setShowAddModal] = useState(false);
    const [showBulkModal, setShowBulkModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedSchedule, setSelectedSchedule] = useState<LichLamViec | null>(null);

    // Form data
    const [formData, setFormData] = useState({
        bac_si_id: 0,
        phong_kham_id: 0,
        ngay: '',
        thu: 1, // Thứ 2 = 1 trong JavaScript getDay()
        gio_bat_dau: '08:00',
        gio_ket_thuc: '17:00',
        ghi_chu: ''
    });

    // Bulk form
    const [bulkData, setBulkData] = useState({
        bac_si_id: 0,
        phong_kham_id: 0,
        tu_ngay: '',
        den_ngay: '',
        cac_thu: [1, 2, 3, 4, 5], // Thứ 2-6
        gio_bat_dau: '08:00',
        gio_ket_thuc: '17:00',
        ghi_chu: ''
    });

    useEffect(() => {
        fetchSchedules();
        fetchDoctors();
        fetchRooms();
        fetchSpecialties();
    }, [selectedDoctor, selectedRoom, selectedSpecialty, selectedDay, selectedDate, currentPage]);

    // Filter bác sĩ theo chuyên khoa
    useEffect(() => {
        if (selectedSpecialty) {
            const filtered = allDoctors.filter(d => d.chuyen_khoa_id === parseInt(selectedSpecialty));
            setDoctors(filtered);
            // Reset selected doctor nếu không thuộc khoa đã chọn
            if (selectedDoctor && !filtered.find(d => d.id === parseInt(selectedDoctor))) {
                setSelectedDoctor('');
            }
        } else {
            setDoctors(allDoctors);
        }
    }, [selectedSpecialty, allDoctors]);

    const fetchSchedules = async () => {
        try {
            setLoading(true);
            const response = await lichLamViecApi.layDanhSach({
                bac_si_id: selectedDoctor ? parseInt(selectedDoctor) : undefined,
                phong_kham_id: selectedRoom ? parseInt(selectedRoom) : undefined,
                chuyen_khoa_id: selectedSpecialty ? parseInt(selectedSpecialty) : undefined,
                thu: selectedDay ? parseInt(selectedDay) : undefined,
                ngay: selectedDate || undefined,
                page: currentPage,
                limit: itemsPerPage
            });

            console.log('📊 Schedules response:', response);
            // ⚠️ axiosClient interceptor đã return response.data
            // Backend: { success: true, data: { lichlamviecs: [...], pagination: {...} } }
            // Sau interceptor: response = { success: true, data: { lichlamviecs: [...], pagination: {...} } }
            const schedulesList = response.data?.lichlamviecs || [];
            const pagination = response.data?.pagination || {};
            console.log('📊 Schedules list:', schedulesList);
            console.log('📊 Pagination:', pagination);

            setSchedules(schedulesList);
            setTotalPages(pagination.total_pages || 1);
            setTotalItems(pagination.total_items || 0);
        } catch (error: any) {
            console.error('❌ Lỗi tải lịch làm việc:', error);
            console.error('❌ Error response:', error.response?.data);
            toast.error('Không thể tải lịch làm việc');
        } finally {
            setLoading(false);
        }
    };

    const fetchDoctors = async () => {
        try {
            const response = await axiosClient.get('/bac-si', { params: { limit: 200 } });
            console.log('📊 Doctors response:', response);
            console.log('📊 Doctors response.data:', response.data);
            console.log('📊 Type of response.data:', Array.isArray(response.data));
            // Backend trả về { success: true, data: [...] } 
            // Sau interceptor: response = { success: true, data: [...] }
            // Vậy doctors nằm ở response.data (là array trực tiếp)
            const doctorsList = Array.isArray(response.data) ? response.data : (response.data?.bacsis || []);
            console.log('📊 Doctors list:', doctorsList);
            setAllDoctors(doctorsList);
            setDoctors(doctorsList); // Ban đầu hiển thị tất cả
        } catch (error) {
            console.error('Lỗi tải danh sách bác sĩ:', error);
        }
    };

    const fetchRooms = async () => {
        try {
            const response = await phongKhamApi.layDanhSach({ limit: 100 });
            console.log('📊 Rooms response:', response);
            // ⚠️ Xử lý response từ interceptor
            const roomsList = response.data?.phongkhams || [];
            console.log('📊 Rooms list:', roomsList);
            setRooms(roomsList);
        } catch (error) {
            console.error('Lỗi tải danh sách phòng khám:', error);
        }
    };

    const fetchSpecialties = async () => {
        try {
            const response = await axiosClient.get('/chuyen-khoa', { params: { limit: 100 } });
            console.log('📊 Specialties response:', response);
            console.log('📊 Specialties response.data:', response.data);
            // Tương tự doctors
            const specialtiesList = Array.isArray(response.data) ? response.data : (response.data?.chuyenkhoas || []);
            console.log('📊 Specialties list:', specialtiesList);
            setSpecialties(specialtiesList);
        } catch (error) {
            console.error('Lỗi tải danh sách chuyên khoa:', error);
        }
    };

    const handleAdd = async () => {
        try {
            if (!formData.bac_si_id || !formData.phong_kham_id || !formData.ngay) {
                toast.error('Vui lòng điền đầy đủ thông tin');
                return;
            }

            await lichLamViecApi.taoMoi(formData);
            toast.success('Thêm lịch làm việc thành công');
            setShowAddModal(false);
            resetForm();
            setCurrentPage(1);
            fetchSchedules();
        } catch (error: any) {
            console.error('Lỗi thêm lịch:', error);
            toast.error(error.response?.data?.message || 'Không thể thêm lịch làm việc');
        }
    };

    const handleBulkAdd = async () => {
        try {
            if (!bulkData.bac_si_id || !bulkData.phong_kham_id || !bulkData.tu_ngay || !bulkData.den_ngay) {
                toast.error('Vui lòng điền đầy đủ thông tin');
                return;
            }

            await lichLamViecApi.taoHangLoat(bulkData);
            toast.success('Tạo lịch hàng loạt thành công');
            setShowBulkModal(false);
            resetBulkForm();
            setCurrentPage(1);
            fetchSchedules();
        } catch (error: any) {
            console.error('Lỗi tạo lịch hàng loạt:', error);
            toast.error(error.response?.data?.message || 'Không thể tạo lịch hàng loạt');
        }
    };

    const handleEdit = async () => {
        try {
            if (!selectedSchedule) return;

            await lichLamViecApi.capNhat(selectedSchedule.id, formData);
            toast.success('Cập nhật lịch làm việc thành công');
            setShowEditModal(false);
            resetForm();
            fetchSchedules();
        } catch (error: any) {
            console.error('Lỗi cập nhật:', error);
            toast.error(error.response?.data?.message || 'Không thể cập nhật lịch làm việc');
        }
    };

    const handleDelete = async () => {
        try {
            if (!selectedSchedule) return;

            await lichLamViecApi.xoa(selectedSchedule.id);
            toast.success('Xóa lịch làm việc thành công');
            setShowDeleteModal(false);
            setSelectedSchedule(null);
            fetchSchedules();
        } catch (error: any) {
            console.error('Lỗi xóa:', error);
            toast.error(error.response?.data?.message || 'Không thể xóa lịch làm việc');
        }
    };

    const openEditModal = (schedule: LichLamViec) => {
        setSelectedSchedule(schedule);
        const ngayFormatted = schedule.ngay_lam_viec ? schedule.ngay_lam_viec.split('T')[0] : '';
        const thu = schedule.ngay_lam_viec ? new Date(schedule.ngay_lam_viec).getDay() : 2;
        setFormData({
            bac_si_id: schedule.bac_si_id,
            phong_kham_id: schedule.phong_kham_id,
            ngay: ngayFormatted,
            thu: thu,
            gio_bat_dau: schedule.gio_bat_dau,
            gio_ket_thuc: schedule.gio_ket_thuc,
            ghi_chu: schedule.ghi_chu || ''
        });
        setShowEditModal(true);
    };

    const resetForm = () => {
        setFormData({
            bac_si_id: 0,
            phong_kham_id: 0,
            ngay: '',
            thu: 1, // Thứ 2
            gio_bat_dau: '08:00',
            gio_ket_thuc: '17:00',
            ghi_chu: ''
        });
        setSelectedSchedule(null);
    };

    const resetBulkForm = () => {
        setBulkData({
            bac_si_id: 0,
            phong_kham_id: 0,
            tu_ngay: '',
            den_ngay: '',
            cac_thu: [1, 2, 3, 4, 5], // Thứ 2-6
            gio_bat_dau: '08:00',
            gio_ket_thuc: '17:00',
            ghi_chu: ''
        });
    };

    const resetFilters = () => {
        setSelectedDoctor('');
        setSelectedRoom('');
        setSelectedSpecialty('');
        setSelectedDay('');
        setSelectedDate('');
        setCurrentPage(1);
    };

    const getDayName = (thu: number) => {
        // JavaScript getDay() trả về: 0=Chủ nhật, 1=Thứ 2, 2=Thứ 3, ..., 6=Thứ 7
        const days = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
        return days[thu] || '';
    };

    const toggleDay = (day: number) => {
        if (bulkData.cac_thu.includes(day)) {
            setBulkData({ ...bulkData, cac_thu: bulkData.cac_thu.filter(d => d !== day) });
        } else {
            setBulkData({ ...bulkData, cac_thu: [...bulkData.cac_thu, day].sort() });
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Phân công Lịch làm việc</h1>
                        <p className="text-gray-600 mt-1">Quản lý lịch làm việc của bác sĩ</p>
                    </div>
                    <div className="flex space-x-3">
                        <button
                            onClick={() => setShowBulkModal(true)}
                            className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            <CalendarIcon className="h-5 w-5 mr-2" />
                            Tạo hàng loạt
                        </button>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="flex items-center px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
                        >
                            <PlusIcon className="h-5 w-5 mr-2" />
                            Thêm lịch
                        </button>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                        <label className="block text-xs text-gray-600 mb-2 font-medium">Bác sĩ</label>
                        <select
                            value={selectedDoctor}
                            onChange={(e) => { setSelectedDoctor(e.target.value); setCurrentPage(1); }}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                        >
                            <option value="">Tất cả bác sĩ</option>
                            {doctors.map((doctor) => (
                                <option key={doctor.id} value={doctor.id}>
                                    {doctor.nguoiDung?.ho_ten || doctor.ho_ten || 'N/A'}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs text-gray-600 mb-2 font-medium">Chuyên khoa</label>
                        <select
                            value={selectedSpecialty}
                            onChange={(e) => { setSelectedSpecialty(e.target.value); setCurrentPage(1); }}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                        >
                            <option value="">Tất cả chuyên khoa</option>
                            {specialties.map((specialty) => (
                                <option key={specialty.id} value={specialty.id}>
                                    {specialty.ten_chuyen_khoa}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs text-gray-600 mb-2 font-medium">Phòng khám</label>
                        <select
                            value={selectedRoom}
                            onChange={(e) => { setSelectedRoom(e.target.value); setCurrentPage(1); }}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                        >
                            <option value="">Tất cả phòng khám</option>
                            {rooms.map((room) => (
                                <option key={room.id} value={room.id}>
                                    {room.ten_phong}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs text-gray-600 mb-2 font-medium">Ngày làm việc</label>
                        <input
                            type="date"
                            value={selectedDate}
                            onChange={(e) => { setSelectedDate(e.target.value); setCurrentPage(1); }}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                            placeholder="Chọn ngày cụ thể"
                        />
                    </div>
                </div>
                <div className="mt-4 flex justify-end">
                    <button
                        onClick={resetFilters}
                        className="flex items-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                        <XMarkIcon className="h-5 w-5 mr-2" />
                        Đặt lại bộ lọc
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Tổng lịch</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{totalItems}</p>
                        </div>
                        <CalendarIcon className="h-10 w-10 text-pink-600" />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Bác sĩ</p>
                            <p className="text-2xl font-bold text-purple-600 mt-1">{doctors.length}</p>
                        </div>
                        <UserIcon className="h-10 w-10 text-purple-600" />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Phòng khám</p>
                            <p className="text-2xl font-bold text-indigo-600 mt-1">{rooms.length}</p>
                        </div>
                        <BuildingOfficeIcon className="h-10 w-10 text-indigo-600" />
                    </div>
                </div>
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Tuần này</p>
                            <p className="text-2xl font-bold text-green-600 mt-1">
                                {schedules.filter(s => {
                                    const date = new Date(s.ngay_lam_viec);
                                    const now = new Date();
                                    const weekStart = new Date(now);
                                    weekStart.setDate(now.getDate() - now.getDay());
                                    return date >= weekStart;
                                }).length}
                            </p>
                        </div>
                        <ClockIcon className="h-10 w-10 text-green-600" />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600"></div>
                    </div>
                ) : schedules.length === 0 ? (
                    <div className="text-center py-12">
                        <CalendarIcon className="mx-auto h-12 w-12 text-gray-400" />
                        <h3 className="mt-2 text-sm font-medium text-gray-900">Chưa có lịch làm việc</h3>
                        <p className="mt-1 text-sm text-gray-500">Bắt đầu bằng cách thêm lịch mới.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Bác sĩ
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Phòng khám
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Ngày
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thứ
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Giờ làm việc
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {schedules.map((schedule) => (
                                    <tr key={schedule.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 flex-shrink-0">
                                                    <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                                                        <UserIcon className="h-6 w-6 text-purple-600" />
                                                    </div>
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {schedule.bacSi?.nguoiDung?.ho_ten || 'N/A'}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        {schedule.bacSi?.chuyenKhoa?.ten_chuyen_khoa || 'N/A'}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">
                                                {schedule.phongKham?.ten_phong || schedule.phong_kham || 'N/A'}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {schedule.phongKham?.vi_tri || schedule.phongKham?.tang ? `Tầng ${schedule.phongKham.tang}` : ''}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">
                                                {schedule.ngay_lam_viec ? new Date(schedule.ngay_lam_viec).toLocaleDateString('vi-VN') : 'N/A'}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                                {schedule.ngay_lam_viec ? getDayName(new Date(schedule.ngay_lam_viec).getDay()) : 'N/A'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center text-sm text-gray-900">
                                                <ClockIcon className="h-4 w-4 mr-1 text-gray-400" />
                                                {schedule.gio_bat_dau} - {schedule.gio_ket_thuc}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <div className="flex items-center space-x-2">
                                                <button
                                                    onClick={() => openEditModal(schedule)}
                                                    className="text-indigo-600 hover:text-indigo-900"
                                                    title="Sửa"
                                                >
                                                    <PencilIcon className="h-5 w-5" />
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        setSelectedSchedule(schedule);
                                                        setShowDeleteModal(true);
                                                    }}
                                                    className="text-red-600 hover:text-red-900"
                                                    title="Xóa"
                                                >
                                                    <TrashIcon className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {!loading && totalPages > 1 && (
                    <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4">
                        <div className="text-sm text-gray-700">
                            Hiển thị <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span> đến{' '}
                            <span className="font-medium">
                                {Math.min(currentPage * itemsPerPage, totalItems)}
                            </span>{' '}
                            trong tổng số <span className="font-medium">{totalItems}</span> kết quả
                        </div>
                        <div className="flex items-center space-x-2">
                            <button
                                onClick={() => setCurrentPage(1)}
                                disabled={currentPage === 1}
                                className="px-3 py-1 rounded border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Đầu
                            </button>
                            <button
                                onClick={() => setCurrentPage(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="px-3 py-1 rounded border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Trước
                            </button>

                            {/* Page numbers */}
                            <div className="flex space-x-1">
                                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                    let pageNum;
                                    if (totalPages <= 5) {
                                        pageNum = i + 1;
                                    } else if (currentPage <= 3) {
                                        pageNum = i + 1;
                                    } else if (currentPage >= totalPages - 2) {
                                        pageNum = totalPages - 4 + i;
                                    } else {
                                        pageNum = currentPage - 2 + i;
                                    }
                                    return (
                                        <button
                                            key={pageNum}
                                            onClick={() => setCurrentPage(pageNum)}
                                            className={`px-3 py-1 rounded border ${currentPage === pageNum
                                                ? 'bg-pink-600 text-white border-pink-600'
                                                : 'border-gray-300 hover:bg-gray-50'
                                                }`}
                                        >
                                            {pageNum}
                                        </button>
                                    );
                                })}
                            </div>

                            <button
                                onClick={() => setCurrentPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="px-3 py-1 rounded border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Sau
                            </button>
                            <button
                                onClick={() => setCurrentPage(totalPages)}
                                disabled={currentPage === totalPages}
                                className="px-3 py-1 rounded border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Cuối
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Add Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Thêm lịch làm việc</h2>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Bác sĩ <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={formData.bac_si_id}
                                        onChange={(e) => setFormData({ ...formData, bac_si_id: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    >
                                        <option value={0}>Chọn bác sĩ</option>
                                        {doctors.map((doctor) => (
                                            <option key={doctor.id} value={doctor.id}>
                                                {doctor.nguoiDung?.ho_ten || doctor.ho_ten || 'N/A'}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Phòng khám <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={formData.phong_kham_id}
                                        onChange={(e) => setFormData({ ...formData, phong_kham_id: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    >
                                        <option value={0}>Chọn phòng khám</option>
                                        {rooms.map((room) => (
                                            <option key={room.id} value={room.id}>{room.ten_phong}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Ngày <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.ngay}
                                        onChange={(e) => setFormData({ ...formData, ngay: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Thứ
                                    </label>
                                    <select
                                        value={formData.thu}
                                        onChange={(e) => setFormData({ ...formData, thu: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    >
                                        <option value={1}>Thứ 2</option>
                                        <option value={2}>Thứ 3</option>
                                        <option value={3}>Thứ 4</option>
                                        <option value={4}>Thứ 5</option>
                                        <option value={5}>Thứ 6</option>
                                        <option value={6}>Thứ 7</option>
                                        <option value={0}>Chủ nhật</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Giờ bắt đầu</label>
                                    <input
                                        type="time"
                                        value={formData.gio_bat_dau}
                                        onChange={(e) => setFormData({ ...formData, gio_bat_dau: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Giờ kết thúc</label>
                                    <input
                                        type="time"
                                        value={formData.gio_ket_thuc}
                                        onChange={(e) => setFormData({ ...formData, gio_ket_thuc: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Ghi chú</label>
                                    <textarea
                                        value={formData.ghi_chu}
                                        onChange={(e) => setFormData({ ...formData, ghi_chu: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                        rows={2}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowAddModal(false);
                                    resetForm();
                                }}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleAdd}
                                className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
                            >
                                Thêm lịch
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Bulk Add Modal */}
            {showBulkModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Tạo lịch hàng loạt</h2>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Bác sĩ</label>
                                    <select
                                        value={bulkData.bac_si_id}
                                        onChange={(e) => setBulkData({ ...bulkData, bac_si_id: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    >
                                        <option value={0}>Chọn bác sĩ</option>
                                        {doctors.map((doctor) => (
                                            <option key={doctor.id} value={doctor.id}>
                                                {doctor.nguoiDung?.ho_ten || doctor.ho_ten || 'N/A'}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phòng khám</label>
                                    <select
                                        value={bulkData.phong_kham_id}
                                        onChange={(e) => setBulkData({ ...bulkData, phong_kham_id: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    >
                                        <option value={0}>Chọn phòng khám</option>
                                        {rooms.map((room) => (
                                            <option key={room.id} value={room.id}>{room.ten_phong}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Từ ngày</label>
                                    <input
                                        type="date"
                                        value={bulkData.tu_ngay}
                                        onChange={(e) => setBulkData({ ...bulkData, tu_ngay: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Đến ngày</label>
                                    <input
                                        type="date"
                                        value={bulkData.den_ngay}
                                        onChange={(e) => setBulkData({ ...bulkData, den_ngay: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Giờ bắt đầu</label>
                                    <input
                                        type="time"
                                        value={bulkData.gio_bat_dau}
                                        onChange={(e) => setBulkData({ ...bulkData, gio_bat_dau: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Giờ kết thúc</label>
                                    <input
                                        type="time"
                                        value={bulkData.gio_ket_thuc}
                                        onChange={(e) => setBulkData({ ...bulkData, gio_ket_thuc: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Chọn các ngày trong tuần</label>
                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            { value: 1, label: 'T2' },
                                            { value: 2, label: 'T3' },
                                            { value: 3, label: 'T4' },
                                            { value: 4, label: 'T5' },
                                            { value: 5, label: 'T6' },
                                            { value: 6, label: 'T7' },
                                            { value: 0, label: 'CN' }
                                        ].map((day) => (
                                            <button
                                                key={day.value}
                                                type="button"
                                                onClick={() => toggleDay(day.value)}
                                                className={`px-4 py-2 rounded-lg border transition-colors ${bulkData.cac_thu.includes(day.value)
                                                    ? 'bg-pink-600 text-white border-pink-600'
                                                    : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                                    }`}
                                            >
                                                {day.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Ghi chú</label>
                                    <textarea
                                        value={bulkData.ghi_chu}
                                        onChange={(e) => setBulkData({ ...bulkData, ghi_chu: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                        rows={2}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowBulkModal(false);
                                    resetBulkForm();
                                }}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleBulkAdd}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                            >
                                Tạo lịch
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Modal - Similar structure */}
            {showEditModal && selectedSchedule && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full">
                        <div className="p-6 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800">Cập nhật lịch làm việc</h2>
                        </div>
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Bác sĩ</label>
                                    <select
                                        value={formData.bac_si_id}
                                        onChange={(e) => setFormData({ ...formData, bac_si_id: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    >
                                        {doctors.map((doctor) => (
                                            <option key={doctor.id} value={doctor.id}>
                                                {doctor.nguoiDung?.ho_ten || doctor.ho_ten || 'N/A'}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phòng khám</label>
                                    <select
                                        value={formData.phong_kham_id}
                                        onChange={(e) => setFormData({ ...formData, phong_kham_id: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    >
                                        {rooms.map((room) => (
                                            <option key={room.id} value={room.id}>{room.ten_phong}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Ngày</label>
                                    <input
                                        type="date"
                                        value={formData.ngay}
                                        onChange={(e) => setFormData({ ...formData, ngay: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Thứ</label>
                                    <select
                                        value={formData.thu}
                                        onChange={(e) => setFormData({ ...formData, thu: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    >
                                        <option value={1}>Thứ 2</option>
                                        <option value={2}>Thứ 3</option>
                                        <option value={3}>Thứ 4</option>
                                        <option value={4}>Thứ 5</option>
                                        <option value={5}>Thứ 6</option>
                                        <option value={6}>Thứ 7</option>
                                        <option value={0}>Chủ nhật</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Giờ bắt đầu</label>
                                    <input
                                        type="time"
                                        value={formData.gio_bat_dau}
                                        onChange={(e) => setFormData({ ...formData, gio_bat_dau: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Giờ kết thúc</label>
                                    <input
                                        type="time"
                                        value={formData.gio_ket_thuc}
                                        onChange={(e) => setFormData({ ...formData, gio_ket_thuc: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Ghi chú</label>
                                    <textarea
                                        value={formData.ghi_chu}
                                        onChange={(e) => setFormData({ ...formData, ghi_chu: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500"
                                        rows={2}
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowEditModal(false);
                                    resetForm();
                                }}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleEdit}
                                className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
                            >
                                Cập nhật
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Modal */}
            {showDeleteModal && selectedSchedule && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-md w-full">
                        <div className="p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Xác nhận xóa</h3>
                            <p className="text-gray-600">
                                Bạn có chắc muốn xóa lịch làm việc này? Hành động này không thể hoàn tác.
                            </p>
                        </div>
                        <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
                            <button
                                onClick={() => {
                                    setShowDeleteModal(false);
                                    setSelectedSchedule(null);
                                }}
                                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleDelete}
                                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                            >
                                Xóa
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HRSchedules;
