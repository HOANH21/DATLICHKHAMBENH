import { useState, useEffect } from 'react';
import { truongKhoaApi } from '@/api/truongKhoaApi';
import axiosClient from '@/api/axiosClient';
import { useAuth } from '@/context/AuthContext';
import {
    UserGroupIcon,
    MagnifyingGlassIcon,
    PencilSquareIcon,
    StarIcon,
    CheckCircleIcon,
    XCircleIcon,
    LockClosedIcon,
    ChevronLeftIcon,
    ChevronRightIcon
} from '@heroicons/react/24/outline';

interface Doctor {
    id: number;
    ma_bac_si: string;
    hoc_vi: string;
    kinh_nghiem: number;
    gia_kham: number | string;
    mo_ta: string;
    danh_gia_trung_binh: number | string;
    so_luot_danh_gia: number;
    trang_thai: string;
    chuyen_khoa_id: number;
    nguoiDung: {
        id: number;
        ho_ten: string;
        email: string;
        so_dien_thoai: string;
        gioi_tinh: string;
        trang_thai: string;
    };
    chuyenKhoa: {
        id: number;
        ten_chuyen_khoa: string;
    };
}

interface ChuyenKhoa {
    id: number;
    ten_chuyen_khoa: string;
    mo_ta: string;
}

const QuanLyBacSi = () => {
    const { user } = useAuth();
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [chuyenKhoas, setChuyenKhoas] = useState<ChuyenKhoa[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(6);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const [statistics, setStatistics] = useState<any>(null);
    const [filterChuyenKhoa, setFilterChuyenKhoa] = useState<number | 'all'>('all');    // Form state
    const [formData, setFormData] = useState({
        hoc_vi: '',
        kinh_nghiem: 0,
        gia_kham: 0,
        mo_ta: '',
        trang_thai: 'Đang làm việc',
        chuyen_khoa_id: 0
    });

    // Load data
    useEffect(() => {
        loadDoctors();
        loadStatistics();
        loadChuyenKhoas();
    }, []);

    const loadDoctors = async () => {
        try {
            setLoading(true);
            // Lấy bác sĩ trong khoa của Trưởng khoa
            const response: any = await axiosClient.get('/truong-khoa/bac-si');
            console.log('📊 API Response:', response); // Debug
            if (response.success) {
                setDoctors(response.data);
            } else {
                console.error('❌ Response không thành công:', response);
            }
        } catch (error: any) {
            console.error('❌ Lỗi khi tải danh sách bác sĩ:', error);
            alert(error.response?.data?.message || 'Không thể tải danh sách bác sĩ');
        } finally {
            setLoading(false);
        }
    };

    const loadChuyenKhoas = async () => {
        try {
            const response: any = await axiosClient.get('/chuyen-khoa');
            if (response.success) {
                setChuyenKhoas(response.data);
            }
        } catch (error) {
            console.error('Error loading chuyen khoa:', error);
        }
    };

    const loadStatistics = async () => {
        try {
            const response: any = await truongKhoaApi.getDoctorStatistics();
            console.log('📈 Statistics Response:', response); // Debug
            if (response.success) {
                setStatistics(response.data);
            }
        } catch (error) {
            console.error('Error loading statistics:', error);
        }
    };

    const handleEdit = (doctor: Doctor) => {
        setSelectedDoctor(doctor);
        setFormData({
            hoc_vi: doctor.hoc_vi || '',
            kinh_nghiem: doctor.kinh_nghiem || 0,
            gia_kham: typeof doctor.gia_kham === 'string' ? parseFloat(doctor.gia_kham) : (doctor.gia_kham || 0),
            mo_ta: doctor.mo_ta || '',
            trang_thai: doctor.trang_thai,
            chuyen_khoa_id: doctor.chuyen_khoa_id || doctor.chuyenKhoa?.id || 0
        });
        setShowEditModal(true);
    }; const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedDoctor) return;

        try {
            const updateData = {
                ...formData,
                gia_kham: parseFloat(formData.gia_kham.toString()),
                kinh_nghiem: parseInt(formData.kinh_nghiem.toString())
            };

            const response: any = await axiosClient.put(`/truong-khoa/bac-si/${selectedDoctor.id}`, updateData);

            if (response.success) {
                // Check if there's a warning about existing appointments
                if (response.warning && response.warning.so_lich_hen > 0) {
                    const warningMsg = `⚠️ ${response.warning.message}\n\nDanh sách lịch hẹn bị ảnh hưởng:\n\n` +
                        response.warning.lich_hen.map((lh: any, idx: number) =>
                            `${idx + 1}. Mã đặt lịch: ${lh.ma_dat_lich}\n` +
                            `   Bệnh nhân: ${lh.benh_nhan}\n` +
                            `   Ngày khám: ${new Date(lh.ngay_kham).toLocaleDateString('vi-VN')}\n` +
                            `   Giờ khám: ${lh.gio_kham}\n` +
                            `   SĐT: ${lh.so_dien_thoai}`
                        ).join('\n\n');

                    alert(warningMsg + '\n\n⚠️ Vui lòng liên hệ các bệnh nhân này để sắp xếp lại lịch khám!');
                } else {
                    alert('✅ Cập nhật thông tin bác sĩ thành công!');
                }

                setShowEditModal(false);
                loadDoctors();
                loadStatistics();
            }
        } catch (error: any) {
            console.error('Error updating doctor:', error);
            alert(error.response?.data?.message || 'Không thể cập nhật thông tin bác sĩ');
        }
    };    // Filter doctors
    const filteredDoctors = doctors.filter(doctor => {
        const matchSearch = doctor.nguoiDung.ho_ten.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.ma_bac_si.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.nguoiDung.email.toLowerCase().includes(searchTerm.toLowerCase());

        return matchSearch;
    });

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Quản lý Bác sĩ trong khoa</h1>
                    <p className="text-gray-600 mt-1">Quản lý bác sĩ trong chuyên khoa của bạn</p>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-100 text-sm font-medium">Tổng bác sĩ</p>
                            <p className="text-3xl font-bold mt-2">{doctors.length}</p>
                        </div>
                        <UserGroupIcon className="h-12 w-12 text-blue-200 opacity-80" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-green-100 text-sm font-medium">Đang làm việc</p>
                            <p className="text-3xl font-bold mt-2">
                                {doctors.filter(d => d.trang_thai === 'Đang làm việc').length}
                            </p>
                        </div>
                        <CheckCircleIcon className="h-12 w-12 text-green-200 opacity-80" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-yellow-100 text-sm font-medium">Đánh giá TB</p>
                            <div className="text-3xl font-bold mt-2 flex items-center gap-1">
                                <StarIcon className="h-6 w-6 fill-current" />
                                {doctors.length > 0
                                    ? (doctors.reduce((sum, d) => {
                                        const rating = typeof d.danh_gia_trung_binh === 'string' ? parseFloat(d.danh_gia_trung_binh) : d.danh_gia_trung_binh;
                                        return sum + rating;
                                    }, 0) / doctors.filter(d => {
                                        const rating = typeof d.danh_gia_trung_binh === 'string' ? parseFloat(d.danh_gia_trung_binh) : d.danh_gia_trung_binh;
                                        return rating > 0;
                                    }).length).toFixed(1)
                                    : '0.0'}
                            </div>
                        </div>
                        <StarIcon className="h-12 w-12 text-yellow-200 opacity-80" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-purple-100 text-sm font-medium">Chuyên khoa</p>
                            <p className="text-3xl font-bold mt-2">{chuyenKhoas.length}</p>
                        </div>
                        <StarIcon className="h-12 w-12 text-purple-200 opacity-80" />
                    </div>
                </div>
            </div>

            {/* Search Bar */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="relative">
                    <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Tìm kiếm theo tên, mã bác sĩ, email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <p className="text-sm text-gray-600 mt-4">
                    Tìm thấy <strong>{filteredDoctors.length}</strong> bác sĩ
                </p>
            </div>

            {/* Doctors Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Bác sĩ
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Mã BS
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Chuyên khoa
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Học vị
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Kinh nghiệm
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Giá khám
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Đánh giá
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Trạng thái
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Thao tác
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredDoctors
                                .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
                                .map((doctor) => (
                                    <tr key={doctor.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div>
                                                <div className="text-sm font-medium text-gray-900">
                                                    {doctor.nguoiDung.ho_ten}
                                                </div>
                                                <div className="text-sm text-gray-500">{doctor.nguoiDung.email}</div>
                                                <div className="text-sm text-gray-500">{doctor.nguoiDung.so_dien_thoai}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {doctor.ma_bac_si}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                                {doctor.chuyenKhoa?.ten_chuyen_khoa}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {doctor.hoc_vi || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {doctor.kinh_nghiem} năm
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {new Intl.NumberFormat('vi-VN', {
                                                style: 'currency',
                                                currency: 'VND'
                                            }).format(typeof doctor.gia_kham === 'string' ? parseFloat(doctor.gia_kham) : doctor.gia_kham)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <StarIcon className="h-5 w-5 text-yellow-400 fill-current" />
                                                <span className="ml-1 text-sm font-medium text-gray-900">
                                                    {(typeof doctor.danh_gia_trung_binh === 'string'
                                                        ? parseFloat(doctor.danh_gia_trung_binh || '0')
                                                        : (doctor.danh_gia_trung_binh || 0)
                                                    ).toFixed(1)}
                                                </span>
                                                <span className="ml-1 text-sm text-gray-500">
                                                    ({doctor.so_luot_danh_gia})
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span
                                                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${doctor.trang_thai === 'Đang làm việc'
                                                    ? 'bg-green-100 text-green-800'
                                                    : doctor.trang_thai === 'Nghỉ phép'
                                                        ? 'bg-yellow-100 text-yellow-800'
                                                        : 'bg-red-100 text-red-800'
                                                    }`}
                                            >
                                                {doctor.trang_thai}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button
                                                onClick={() => handleEdit(doctor)}
                                                className="text-blue-600 hover:text-blue-900 flex items-center"
                                            >
                                                <PencilSquareIcon className="h-5 w-5 mr-1" />
                                                Sửa
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>

                {/* Phân trang */}
                {filteredDoctors.length > itemsPerPage && (
                    <div className="mt-6 flex items-center justify-between px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                        <div className="text-sm text-gray-700">
                            Hiển thị <span className="font-bold text-blue-600">{((currentPage - 1) * itemsPerPage) + 1}</span> -
                            <span className="font-bold text-blue-600">{Math.min(currentPage * itemsPerPage, filteredDoctors.length)}</span> /
                            <span className="font-bold text-blue-600">{filteredDoctors.length}</span> bác sĩ
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-blue-200 rounded-lg hover:bg-blue-50 hover:border-blue-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                                <ChevronLeftIcon className="w-4 h-4" />
                                <span className="font-medium">Trước</span>
                            </button>
                            <div className="px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg font-bold shadow-md">
                                Trang {currentPage} / {Math.ceil(filteredDoctors.length / itemsPerPage)}
                            </div>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(Math.ceil(filteredDoctors.length / itemsPerPage), p + 1))}
                                disabled={currentPage >= Math.ceil(filteredDoctors.length / itemsPerPage)}
                                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-blue-200 rounded-lg hover:bg-blue-50 hover:border-blue-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                                <span className="font-medium">Sau</span>
                                <ChevronRightIcon className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            {showEditModal && selectedDoctor && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full p-6">
                        <h3 className="text-lg font-semibold mb-4">
                            Cập nhật thông tin: {selectedDoctor.nguoiDung.ho_ten}
                        </h3>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Chuyên khoa <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={formData.chuyen_khoa_id}
                                        onChange={(e) => setFormData({ ...formData, chuyen_khoa_id: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-gray-100"
                                        required
                                        disabled
                                        title="Không thể thay đổi chuyên khoa"
                                    >
                                        <option value="">-- Chọn chuyên khoa --</option>
                                        {chuyenKhoas.map(ck => (
                                            <option key={ck.id} value={ck.id}>{ck.ten_chuyen_khoa}</option>
                                        ))}
                                    </select>
                                    <p className="text-xs text-gray-500 mt-1">Không thể thay đổi chuyên khoa của bác sĩ</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Học vị
                                    </label>
                                    <select
                                        value={formData.hoc_vi}
                                        onChange={(e) => setFormData({ ...formData, hoc_vi: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="">Chọn học vị</option>
                                        <option value="BS">BS</option>
                                        <option value="ThS.BS">ThS.BS</option>
                                        <option value="TS.BS">TS.BS</option>
                                        <option value="PGS.TS">PGS.TS</option>
                                        <option value="GS.TS">GS.TS</option>
                                        <option value="BS.CKI">BS.CKI</option>
                                        <option value="BS.CKII">BS.CKII</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Kinh nghiệm (năm)
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.kinh_nghiem}
                                        onChange={(e) => setFormData({ ...formData, kinh_nghiem: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        min="0"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Giá khám (VNĐ)
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.gia_kham}
                                        onChange={(e) => setFormData({ ...formData, gia_kham: parseInt(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                        min="0"
                                        step="1000"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Trạng thái
                                    </label>
                                    <select
                                        value={formData.trang_thai}
                                        onChange={(e) => setFormData({ ...formData, trang_thai: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="Đang làm việc">Đang làm việc</option>
                                        <option value="Nghỉ phép">Nghỉ phép</option>
                                        <option value="Đã nghỉ">Đã nghỉ</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Mô tả
                                </label>
                                <textarea
                                    value={formData.mo_ta}
                                    onChange={(e) => setFormData({ ...formData, mo_ta: e.target.value })}
                                    rows={4}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                    placeholder="Mô tả về bác sĩ..."
                                />
                            </div>

                            <div className="flex justify-end space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowEditModal(false)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                                >
                                    Cập nhật
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QuanLyBacSi;
// Export thêm với tên BacSi để tương thích
export { QuanLyBacSi as BacSi };
