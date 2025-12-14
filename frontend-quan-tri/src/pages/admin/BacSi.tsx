import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
    UserGroupIcon,
    MagnifyingGlassIcon,
    PencilSquareIcon,
    StarIcon,
    CheckCircleIcon,
    XCircleIcon,
    PlusIcon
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

const QuanLyBacSiAdmin = () => {
    const [doctors, setDoctors] = useState<Doctor[]>([]);
    const [chuyenKhoas, setChuyenKhoas] = useState<ChuyenKhoa[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const [filterChuyenKhoa, setFilterChuyenKhoa] = useState<number | 'all'>('all');

    // Form state
    const [formData, setFormData] = useState({
        hoc_vi: '',
        kinh_nghiem: 0,
        gia_kham: 0,
        mo_ta: '',
        trang_thai: 'Đang làm việc',
        chuyen_khoa_id: 0
    });

    useEffect(() => {
        loadDoctors();
        loadChuyenKhoas();
    }, []);

    const loadDoctors = async () => {
        try {
            setLoading(true);
            const response = await axios.get('/bacsi');
            if (response.data.success) {
                setDoctors(response.data.data);
            }
        } catch (error: any) {
            console.error('❌ Lỗi khi tải danh sách bác sĩ:', error);
            toast.error(error.response?.data?.message || 'Không thể tải danh sách bác sĩ');
        } finally {
            setLoading(false);
        }
    };

    const loadChuyenKhoas = async () => {
        try {
            const response = await axios.get('/chuyenkhoa');
            if (response.data.success) {
                setChuyenKhoas(response.data.data);
            }
        } catch (error) {
            console.error('Error loading chuyen khoa:', error);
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
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedDoctor) return;

        try {
            const updateData = {
                ...formData,
                gia_kham: parseFloat(formData.gia_kham.toString()),
                kinh_nghiem: parseInt(formData.kinh_nghiem.toString())
            };

            const response = await axios.put(`/bacsi/${selectedDoctor.id}`, updateData);

            if (response.data.success) {
                toast.success('Cập nhật thông tin bác sĩ thành công!');
                setShowEditModal(false);
                loadDoctors();
            }
        } catch (error: any) {
            console.error('Error updating doctor:', error);
            toast.error(error.response?.data?.message || 'Không thể cập nhật thông tin bác sĩ');
        }
    };

    // Filter doctors
    const filteredDoctors = doctors.filter(doctor => {
        const matchSearch = doctor.nguoiDung.ho_ten.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.ma_bac_si.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.nguoiDung.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchChuyenKhoa = filterChuyenKhoa === 'all' || doctor.chuyen_khoa_id === filterChuyenKhoa;

        return matchSearch && matchChuyenKhoa;
    });

    // Statistics
    const stats = {
        total: doctors.length,
        active: doctors.filter(d => d.trang_thai === 'Đang làm việc').length,
        avgRating: doctors.length > 0
            ? (doctors.reduce((sum, d) => {
                const rating = typeof d.danh_gia_trung_binh === 'string' ? parseFloat(d.danh_gia_trung_binh) : d.danh_gia_trung_binh;
                return sum + rating;
            }, 0) / doctors.filter(d => {
                const rating = typeof d.danh_gia_trung_binh === 'string' ? parseFloat(d.danh_gia_trung_binh) : d.danh_gia_trung_binh;
                return rating > 0;
            }).length).toFixed(1)
            : '0.0',
        totalReviews: doctors.reduce((sum, d) => sum + (d.so_luot_danh_gia || 0), 0)
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Đang tải dữ liệu...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                    <UserGroupIcon className="h-8 w-8 text-blue-600" />
                    Quản Lý Bác Sĩ (Admin)
                </h1>
                <p className="text-gray-600 mt-2">Xem và quản lý toàn bộ bác sĩ trong hệ thống</p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-100 text-sm font-medium">Tổng số bác sĩ</p>
                            <h3 className="text-3xl font-bold mt-2">{stats.total}</h3>
                        </div>
                        <UserGroupIcon className="h-12 w-12 text-blue-200 opacity-80" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-green-100 text-sm font-medium">Đang làm việc</p>
                            <h3 className="text-3xl font-bold mt-2">{stats.active}</h3>
                        </div>
                        <CheckCircleIcon className="h-12 w-12 text-green-200 opacity-80" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-yellow-100 text-sm font-medium">Đánh giá TB</p>
                            <h3 className="text-3xl font-bold mt-2 flex items-center gap-1">
                                <StarIcon className="h-6 w-6 fill-current" />
                                {stats.avgRating}
                            </h3>
                        </div>
                        <StarIcon className="h-12 w-12 text-yellow-200 opacity-80" />
                    </div>
                </div>

                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-purple-100 text-sm font-medium">Lượt đánh giá</p>
                            <h3 className="text-3xl font-bold mt-2">{stats.totalReviews}</h3>
                        </div>
                        <StarIcon className="h-12 w-12 text-purple-200 opacity-80" />
                    </div>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="relative">
                        <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Tìm kiếm theo tên, mã bác sĩ, email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    <select
                        value={filterChuyenKhoa}
                        onChange={(e) => setFilterChuyenKhoa(e.target.value === 'all' ? 'all' : parseInt(e.target.value))}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="all">Tất cả chuyên khoa</option>
                        {chuyenKhoas.map(ck => (
                            <option key={ck.id} value={ck.id}>{ck.ten_chuyen_khoa}</option>
                        ))}
                    </select>
                </div>

                <p className="text-sm text-gray-600 mt-4">
                    Tìm thấy <strong>{filteredDoctors.length}</strong> bác sĩ
                </p>
            </div>

            {/* Doctors Table */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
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
                            {filteredDoctors.map((doctor) => (
                                <tr key={doctor.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div>
                                            <div className="font-medium text-gray-900">
                                                {doctor.nguoiDung.ho_ten}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {doctor.nguoiDung.email}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                {doctor.nguoiDung.so_dien_thoai}
                                            </div>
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
                                        {doctor.hoc_vi}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {doctor.kinh_nghiem} năm
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {parseFloat(typeof doctor.gia_kham === 'string' ? doctor.gia_kham : doctor.gia_kham.toString()).toLocaleString('vi-VN')} đ
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-1">
                                            <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                                            <span className="font-medium">
                                                {parseFloat(typeof doctor.danh_gia_trung_binh === 'string' ? doctor.danh_gia_trung_binh : doctor.danh_gia_trung_binh.toString()).toFixed(1)}
                                            </span>
                                            <span className="text-gray-500 text-sm">
                                                ({doctor.so_luot_danh_gia || 0})
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {doctor.trang_thai === 'Đang làm việc' ? (
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                Đang làm việc
                                            </span>
                                        ) : (
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                                                {doctor.trang_thai}
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <button
                                            onClick={() => handleEdit(doctor)}
                                            className="text-blue-600 hover:text-blue-900 flex items-center gap-1"
                                        >
                                            <PencilSquareIcon className="h-4 w-4" />
                                            Sửa
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Edit Modal */}
            {showEditModal && selectedDoctor && (
                <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
                    <div className="relative top-20 mx-auto p-8 border w-full max-w-2xl shadow-lg rounded-lg bg-white">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">
                            Chỉnh sửa thông tin bác sĩ
                        </h3>

                        <form onSubmit={handleUpdate}>
                            <div className="space-y-4">
                                {/* Thông tin cơ bản */}
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <h4 className="font-semibold mb-2">Thông tin bác sĩ:</h4>
                                    <p><strong>Họ tên:</strong> {selectedDoctor.nguoiDung.ho_ten}</p>
                                    <p><strong>Email:</strong> {selectedDoctor.nguoiDung.email}</p>
                                    <p><strong>Mã bác sĩ:</strong> {selectedDoctor.ma_bac_si}</p>
                                </div>

                                {/* Chuyên khoa */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Chuyên khoa <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={formData.chuyen_khoa_id}
                                        onChange={(e) => setFormData({ ...formData, chuyen_khoa_id: parseInt(e.target.value) })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        required
                                    >
                                        <option value="">-- Chọn chuyên khoa --</option>
                                        {chuyenKhoas.map(ck => (
                                            <option key={ck.id} value={ck.id}>{ck.ten_chuyen_khoa}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Học vị */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Học vị
                                    </label>
                                    <select
                                        value={formData.hoc_vi}
                                        onChange={(e) => setFormData({ ...formData, hoc_vi: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="BS">BS</option>
                                        <option value="ThS.BS">ThS.BS</option>
                                        <option value="TS.BS">TS.BS</option>
                                        <option value="PGS.TS">PGS.TS</option>
                                        <option value="GS.TS">GS.TS</option>
                                        <option value="BS.CKI">BS.CKI</option>
                                        <option value="BS.CKII">BS.CKII</option>
                                    </select>
                                </div>

                                {/* Kinh nghiệm */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Kinh nghiệm (năm)
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.kinh_nghiem}
                                        onChange={(e) => setFormData({ ...formData, kinh_nghiem: parseInt(e.target.value) })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        min="0"
                                    />
                                </div>

                                {/* Giá khám */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Giá khám (VNĐ)
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.gia_kham}
                                        onChange={(e) => setFormData({ ...formData, gia_kham: parseFloat(e.target.value) })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        min="0"
                                        step="1000"
                                    />
                                </div>

                                {/* Mô tả */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Mô tả
                                    </label>
                                    <textarea
                                        value={formData.mo_ta}
                                        onChange={(e) => setFormData({ ...formData, mo_ta: e.target.value })}
                                        rows={4}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    />
                                </div>

                                {/* Trạng thái */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Trạng thái
                                    </label>
                                    <select
                                        value={formData.trang_thai}
                                        onChange={(e) => setFormData({ ...formData, trang_thai: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="Đang làm việc">Đang làm việc</option>
                                        <option value="Tạm nghỉ">Tạm nghỉ</option>
                                        <option value="Đã nghỉ">Đã nghỉ</option>
                                    </select>
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-3 justify-end mt-6">
                                <button
                                    type="button"
                                    onClick={() => setShowEditModal(false)}
                                    className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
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

export default QuanLyBacSiAdmin;
