import { useState, useEffect } from 'react';
import {
    ChartBarIcon,
    StarIcon,
    UserIcon,
    TrophyIcon,
    MagnifyingGlassIcon,
    PlusIcon,
    EyeIcon,
    PencilIcon
} from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';
import nguoiDungApi from '../../api/nguoiDungApi';
import danhGiaHieuSuatApi from '../../api/danhGiaHieuSuatApi';

interface DanhGiaHieuSuat {
    id: number;
    nguoi_dung_id: number;
    ky_danh_gia: string;
    diem_chuyen_mon: number;
    diem_thai_do: number;
    diem_ky_luat: number;
    diem_dong_gop: number;
    tong_diem: number;
    xep_loai: string;
    nhan_xet: string;
    nguoi_danh_gia_id: number;
    ngay_danh_gia: string;
    nguoiDung?: {
        ho_ten: string;
        email: string;
    };
}

const HRPerformance = () => {
    const [evaluations, setEvaluations] = useState<DanhGiaHieuSuat[]>([]);
    const [employees, setEmployees] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedPeriod, setSelectedPeriod] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [selectedEval, setSelectedEval] = useState<DanhGiaHieuSuat | null>(null);

    const [formData, setFormData] = useState({
        nguoi_dung_id: 0,
        ky_danh_gia: '',
        diem_chuyen_mon: 0,
        diem_thai_do: 0,
        diem_ky_luat: 0,
        diem_dong_gop: 0,
        nhan_xet: ''
    });

    const kyDanhGia = [
        'Tháng 1/2025',
        'Tháng 2/2025',
        'Tháng 3/2025',
        'Quý 1/2025',
        'Quý 2/2025',
        '6 tháng đầu năm 2025',
        'Cả năm 2025'
    ];

    useEffect(() => {
        fetchEmployees();
        fetchEvaluations();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await nguoiDungApi.layDanhSach({ limit: 1000, exclude_benh_nhan: 'true' });
            const data = response.data?.data?.nguoiDungs || response.data?.nguoiDungs || [];

            // Loại bỏ duplicate dựa trên ID
            const uniqueEmployees = data.reduce((acc: any[], current: any) => {
                const exists = acc.find(item => item.id === current.id);
                if (!exists) {
                    acc.push(current);
                }
                return acc;
            }, []);

            console.log('📋 Tổng nhân viên:', data.length, '→ Unique:', uniqueEmployees.length);
            setEmployees(uniqueEmployees);
        } catch (error) {
            console.error('Lỗi tải nhân viên:', error);
            toast.error('Không thể tải danh sách nhân viên');
        }
    };

    const fetchEvaluations = async () => {
        try {
            setLoading(true);
            console.log('🔄 Đang tải danh sách đánh giá...');
            const response = await danhGiaHieuSuatApi.layDanhSach({ limit: 1000 });
            console.log('📦 Response từ API:', response);
            const data = response.data?.data?.danhGiaHieuSuat || [];
            console.log('✅ Số lượng đánh giá:', data.length, data);
            setEvaluations(data);
        } catch (error) {
            console.error('❌ Lỗi tải đánh giá:', error);
            toast.error('Không thể tải danh sách đánh giá');
        } finally {
            setLoading(false);
        }
    };

    const calculateTotal = () => {
        const { diem_chuyen_mon, diem_thai_do, diem_ky_luat, diem_dong_gop } = formData;
        return ((diem_chuyen_mon + diem_thai_do + diem_ky_luat + diem_dong_gop) / 4).toFixed(2);
    };

    const getXepLoai = (diem: number) => {
        if (diem >= 9) return 'Xuất sắc';
        if (diem >= 8) return 'Tốt';
        if (diem >= 6.5) return 'Khá';
        if (diem >= 5) return 'Trung bình';
        return 'Yếu';
    };

    const getXepLoaiColor = (xepLoai: string) => {
        switch (xepLoai) {
            case 'Xuất sắc':
                return 'bg-purple-100 text-purple-700 border-purple-300';
            case 'Tốt':
                return 'bg-green-100 text-green-700 border-green-300';
            case 'Khá':
                return 'bg-blue-100 text-blue-700 border-blue-300';
            case 'Trung bình':
                return 'bg-yellow-100 text-yellow-700 border-yellow-300';
            case 'Yếu':
                return 'bg-red-100 text-red-700 border-red-300';
            default:
                return 'bg-gray-100 text-gray-700 border-gray-300';
        }
    };

    const handleAdd = async () => {
        try {
            // Validate
            if (!formData.nguoi_dung_id || !formData.ky_danh_gia) {
                toast.error('Vui lòng chọn nhân viên và kỳ đánh giá');
                return;
            }

            if (formData.diem_chuyen_mon < 0 || formData.diem_chuyen_mon > 10 ||
                formData.diem_thai_do < 0 || formData.diem_thai_do > 10 ||
                formData.diem_ky_luat < 0 || formData.diem_ky_luat > 10 ||
                formData.diem_dong_gop < 0 || formData.diem_dong_gop > 10) {
                toast.error('Điểm phải từ 0 đến 10');
                return;
            }

            console.log('📤 Đang gửi dữ liệu:', formData);
            const response = await danhGiaHieuSuatApi.themMoi(formData);
            console.log('✅ Phản hồi từ server:', response);
            toast.success('Thêm đánh giá thành công');
            setShowAddModal(false);
            // Reset form
            setFormData({
                nguoi_dung_id: 0,
                ky_danh_gia: '',
                diem_chuyen_mon: 0,
                diem_thai_do: 0,
                diem_ky_luat: 0,
                diem_dong_gop: 0,
                nhan_xet: ''
            });
            fetchEvaluations();
        } catch (error: any) {
            console.error('Lỗi thêm đánh giá:', error);
            toast.error(error.response?.data?.message || 'Không thể thêm đánh giá');
        }
    };

    const filteredEvals = evaluations.filter(evaluation =>
        (evaluation.nguoiDung?.ho_ten.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (selectedPeriod === '' || evaluation.ky_danh_gia === selectedPeriod)
    );

    return (
        <div className="p-6 bg-gradient-to-br from-purple-50 via-white to-pink-50 min-h-screen">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-xl p-6 mb-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <ChartBarIcon className="h-10 w-10 text-white" />
                        <div>
                            <h1 className="text-3xl font-bold text-white">Đánh giá hiệu suất</h1>
                            <p className="text-purple-100 mt-1">Đánh giá và theo dõi hiệu suất làm việc</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:bg-purple-50 transition-all shadow-lg flex items-center space-x-2"
                    >
                        <PlusIcon className="h-5 w-5" />
                        <span>Thêm đánh giá</span>
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Xuất sắc</p>
                            <p className="text-3xl font-bold text-gray-800 mt-2">
                                {evaluations.filter(e => e.xep_loai === 'Xuất sắc').length}
                            </p>
                        </div>
                        <TrophyIcon className="h-12 w-12 text-purple-500" />
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Tốt</p>
                            <p className="text-3xl font-bold text-gray-800 mt-2">
                                {evaluations.filter(e => e.xep_loai === 'Tốt').length}
                            </p>
                        </div>
                        <StarIcon className="h-12 w-12 text-green-500" />
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Khá</p>
                            <p className="text-3xl font-bold text-gray-800 mt-2">
                                {evaluations.filter(e => e.xep_loai === 'Khá').length}
                            </p>
                        </div>
                        <ChartBarIcon className="h-12 w-12 text-blue-500" />
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Trung bình</p>
                            <p className="text-3xl font-bold text-gray-800 mt-2">
                                {evaluations.filter(e => e.xep_loai === 'Trung bình' || e.xep_loai === 'Yếu').length}
                            </p>
                        </div>
                        <UserIcon className="h-12 w-12 text-orange-500" />
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Tìm kiếm nhân viên..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500"
                        />
                    </div>
                    <select
                        value={selectedPeriod}
                        onChange={(e) => setSelectedPeriod(e.target.value)}
                        className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500"
                    >
                        <option value="">Tất cả kỳ đánh giá</option>
                        {kyDanhGia.map((ky) => (
                            <option key={ky} value={ky}>{ky}</option>
                        ))}
                    </select>
                    <div className="flex items-center justify-end">
                        <span className="text-sm text-gray-600">
                            Tổng: <strong className="text-purple-600">{filteredEvals.length}</strong> đánh giá
                        </span>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold">#</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Nhân viên</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Kỳ đánh giá</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold">Chuyên môn</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold">Thái độ</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold">Kỷ luật</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold">Đóng góp</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold">Tổng điểm</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold">Xếp loại</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredEvals.map((evaluation, index) => (
                                <tr key={evaluation.id} className="hover:bg-purple-50 transition-colors">
                                    <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="text-sm font-semibold text-gray-800">{evaluation.nguoiDung?.ho_ten}</p>
                                            <p className="text-xs text-gray-500">{evaluation.nguoiDung?.email}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-700 font-medium">{evaluation.ky_danh_gia}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="text-lg font-bold text-blue-600">{evaluation.diem_chuyen_mon}</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="text-lg font-bold text-green-600">{evaluation.diem_thai_do}</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="text-lg font-bold text-purple-600">{evaluation.diem_ky_luat}</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="text-lg font-bold text-orange-600">{evaluation.diem_dong_gop}</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className="text-2xl font-bold text-gray-800">{evaluation.tong_diem}</span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${getXepLoaiColor(evaluation.xep_loai)}`}>
                                            {evaluation.xep_loai}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center space-x-2">
                                            <button
                                                onClick={() => setSelectedEval(evaluation)}
                                                className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                                                title="Xem chi tiết"
                                            >
                                                <EyeIcon className="h-5 w-5" />
                                            </button>
                                            <button
                                                onClick={() => setSelectedEval(evaluation)}
                                                className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                                                title="Chỉnh sửa"
                                            >
                                                <PencilIcon className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {loading && (
                    <div className="text-center py-8">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-purple-500 border-t-transparent"></div>
                        <p className="mt-2 text-gray-600">Đang tải...</p>
                    </div>
                )}
                {!loading && filteredEvals.length === 0 && (
                    <div className="text-center py-8">
                        <p className="text-gray-500">Chưa có đánh giá nào</p>
                    </div>
                )}
            </div>

            {/* Add Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-6 rounded-t-2xl">
                            <h3 className="text-2xl font-bold text-white">Thêm đánh giá mới</h3>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nhân viên *</label>
                                    <select
                                        value={formData.nguoi_dung_id}
                                        onChange={(e) => setFormData({ ...formData, nguoi_dung_id: parseInt(e.target.value) })}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500"
                                    >
                                        <option value={0}>Chọn nhân viên</option>
                                        {employees.map(emp => (
                                            <option key={emp.id} value={emp.id}>{emp.ho_ten}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Kỳ đánh giá *</label>
                                    <select
                                        value={formData.ky_danh_gia}
                                        onChange={(e) => setFormData({ ...formData, ky_danh_gia: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500"
                                    >
                                        <option value="">Chọn kỳ đánh giá</option>
                                        {kyDanhGia.map((ky) => (
                                            <option key={ky} value={ky}>{ky}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Điểm chuyên môn (0-10) *</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="10"
                                        step="0.5"
                                        value={formData.diem_chuyen_mon}
                                        onChange={(e) => setFormData({ ...formData, diem_chuyen_mon: parseFloat(e.target.value) })}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Điểm thái độ (0-10) *</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="10"
                                        step="0.5"
                                        value={formData.diem_thai_do}
                                        onChange={(e) => setFormData({ ...formData, diem_thai_do: parseFloat(e.target.value) })}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Điểm kỷ luật (0-10) *</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="10"
                                        step="0.5"
                                        value={formData.diem_ky_luat}
                                        onChange={(e) => setFormData({ ...formData, diem_ky_luat: parseFloat(e.target.value) })}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Điểm đóng góp (0-10) *</label>
                                    <input
                                        type="number"
                                        min="0"
                                        max="10"
                                        step="0.5"
                                        value={formData.diem_dong_gop}
                                        onChange={(e) => setFormData({ ...formData, diem_dong_gop: parseFloat(e.target.value) })}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500"
                                    />
                                </div>
                            </div>
                            <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-700 font-semibold">Tổng điểm trung bình:</span>
                                    <span className="text-3xl font-bold text-purple-600">{calculateTotal()}</span>
                                </div>
                                <div className="mt-2">
                                    <span className="text-gray-700 font-semibold">Xếp loại: </span>
                                    <span className={`px-4 py-1 rounded-full text-sm font-bold ${getXepLoaiColor(getXepLoai(parseFloat(calculateTotal())))}`}>
                                        {getXepLoai(parseFloat(calculateTotal()))}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Nhận xét</label>
                                <textarea
                                    value={formData.nhan_xet}
                                    onChange={(e) => setFormData({ ...formData, nhan_xet: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500"
                                    rows={4}
                                    placeholder="Nhận xét chi tiết về hiệu suất làm việc..."
                                />
                            </div>
                        </div>
                        <div className="flex justify-end space-x-3 p-6 bg-gray-50 rounded-b-2xl">
                            <button
                                onClick={() => setShowAddModal(false)}
                                className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-100 font-semibold"
                            >
                                Hủy
                            </button>
                            <button
                                onClick={handleAdd}
                                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg font-semibold"
                            >
                                Thêm đánh giá
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HRPerformance;
