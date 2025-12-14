import { useState, useEffect } from 'react';
import {
    TrophyIcon,
    ExclamationTriangleIcon,
    GiftIcon,
    DocumentTextIcon,
    MagnifyingGlassIcon,
    PlusIcon,
    EyeIcon,
    UserIcon,
    CalendarIcon
} from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';
import nguoiDungApi from '../../api/nguoiDungApi';

interface KhenThuong {
    id: number;
    nguoi_dung_id: number;
    loai: 'Khen thưởng';
    hinh_thuc: string;
    ly_do: string;
    ngay_ap_dung: string;
    gia_tri?: number;
    nguoi_quyet_dinh_id: number;
    ghi_chu?: string;
    nguoiDung?: {
        ho_ten: string;
        email: string;
    };
}

interface KyLuat {
    id: number;
    nguoi_dung_id: number;
    loai: 'Kỷ luật';
    hinh_thuc: string;
    ly_do: string;
    ngay_ap_dung: string;
    thoi_gian_ap_dung?: string;
    nguoi_quyet_dinh_id: number;
    ghi_chu?: string;
    nguoiDung?: {
        ho_ten: string;
        email: string;
    };
}

const HRRewards = () => {
    const [activeTab, setActiveTab] = useState<'khen-thuong' | 'ky-luat'>('khen-thuong');
    const [rewards, setRewards] = useState<KhenThuong[]>([]);
    const [disciplines, setDisciplines] = useState<KyLuat[]>([]);
    const [employees, setEmployees] = useState<any[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString());
    const [showAddModal, setShowAddModal] = useState(false);

    const hinhThucKhenThuong = [
        'Giấy khen',
        'Bằng khen',
        'Tiền thưởng',
        'Quà tặng',
        'Tăng lương',
        'Thăng chức',
        'Khác'
    ];

    const hinhThucKyLuat = [
        'Nhắc nhở',
        'Cảnh cáo',
        'Khiển trách',
        'Cắt giảm lương',
        'Đình chỉ công tác',
        'Sa thải',
        'Khác'
    ];

    useEffect(() => {
        fetchEmployees();
        fetchRewards();
        fetchDisciplines();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await nguoiDungApi.layDanhSach({ limit: 1000, exclude_benh_nhan: 'true' });
            const data = response.data?.data?.nguoiDungs || response.data?.nguoiDungs || [];
            setEmployees(data);
        } catch (error) {
            console.error('Lỗi tải nhân viên:', error);
        }
    };

    const fetchRewards = () => {
        // Mock data khen thưởng
        const mockData: KhenThuong[] = [
            {
                id: 1,
                nguoi_dung_id: 2,
                loai: 'Khen thưởng',
                hinh_thuc: 'Giấy khen',
                ly_do: 'Hoàn thành xuất sắc nhiệm vụ quý 1/2025',
                ngay_ap_dung: '2025-04-01',
                gia_tri: 2000000,
                nguoi_quyet_dinh_id: 1,
                nguoiDung: { ho_ten: 'BS. Nguyễn Văn A', email: 'bsa@hospital.com' }
            },
            {
                id: 2,
                nguoi_dung_id: 3,
                loai: 'Khen thưởng',
                hinh_thuc: 'Tiền thưởng',
                ly_do: 'Chăm sóc bệnh nhân tận tình',
                ngay_ap_dung: '2025-03-15',
                gia_tri: 1500000,
                nguoi_quyet_dinh_id: 1,
                nguoiDung: { ho_ten: 'BS. Trần Thị B', email: 'bsb@hospital.com' }
            }
        ];
        setRewards(mockData);
    };

    const fetchDisciplines = () => {
        // Mock data kỷ luật
        const mockData: KyLuat[] = [
            {
                id: 1,
                nguoi_dung_id: 4,
                loai: 'Kỷ luật',
                hinh_thuc: 'Nhắc nhở',
                ly_do: 'Đi làm muộn 3 lần trong tháng',
                ngay_ap_dung: '2025-03-20',
                thoi_gian_ap_dung: '1 tháng',
                nguoi_quyet_dinh_id: 1,
                nguoiDung: { ho_ten: 'Lễ tân C', email: 'letanc@hospital.com' }
            }
        ];
        setDisciplines(mockData);
    };

    const handleAdd = () => {
        toast.success(`Thêm ${activeTab === 'khen-thuong' ? 'khen thưởng' : 'kỷ luật'} thành công (Demo)`);
        setShowAddModal(false);
        if (activeTab === 'khen-thuong') {
            fetchRewards();
        } else {
            fetchDisciplines();
        }
    };

    return (
        <div className="p-6 bg-gradient-to-br from-yellow-50 via-white to-orange-50 min-h-screen">
            {/* Header */}
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl shadow-xl p-6 mb-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <TrophyIcon className="h-10 w-10 text-white" />
                        <div>
                            <h1 className="text-3xl font-bold text-white">Khen thưởng & Kỷ luật</h1>
                            <p className="text-yellow-100 mt-1">Quản lý khen thưởng và xử lý kỷ luật</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <select
                            value={selectedYear}
                            onChange={(e) => setSelectedYear(e.target.value)}
                            className="px-4 py-2 rounded-xl border-2 border-white/30 bg-white/20 text-white font-semibold backdrop-blur-sm"
                        >
                            <option value="2025">Năm 2025</option>
                            <option value="2024">Năm 2024</option>
                            <option value="2023">Năm 2023</option>
                        </select>
                        <button
                            onClick={() => setShowAddModal(true)}
                            className="bg-white text-orange-600 px-6 py-3 rounded-xl font-semibold hover:bg-orange-50 transition-all shadow-lg flex items-center space-x-2"
                        >
                            <PlusIcon className="h-5 w-5" />
                            <span>Thêm mới</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-lg mb-6">
                <div className="flex border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab('khen-thuong')}
                        className={`flex-1 px-6 py-4 font-semibold text-center transition-all ${activeTab === 'khen-thuong'
                            ? 'text-yellow-600 border-b-4 border-yellow-600 bg-yellow-50'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <TrophyIcon className="h-6 w-6 mx-auto mb-1" />
                        Khen thưởng
                    </button>
                    <button
                        onClick={() => setActiveTab('ky-luat')}
                        className={`flex-1 px-6 py-4 font-semibold text-center transition-all ${activeTab === 'ky-luat'
                            ? 'text-red-600 border-b-4 border-red-600 bg-red-50'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <ExclamationTriangleIcon className="h-6 w-6 mx-auto mb-1" />
                        Kỷ luật
                    </button>
                </div>
            </div>

            {/* Stats */}
            {activeTab === 'khen-thuong' ? (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Tổng khen thưởng</p>
                                <p className="text-3xl font-bold text-gray-800 mt-2">{rewards.length}</p>
                            </div>
                            <TrophyIcon className="h-12 w-12 text-yellow-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Giấy khen</p>
                                <p className="text-3xl font-bold text-gray-800 mt-2">
                                    {rewards.filter(r => r.hinh_thuc === 'Giấy khen' || r.hinh_thuc === 'Bằng khen').length}
                                </p>
                            </div>
                            <DocumentTextIcon className="h-12 w-12 text-green-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Tiền thưởng</p>
                                <p className="text-3xl font-bold text-gray-800 mt-2">
                                    {rewards.filter(r => r.hinh_thuc === 'Tiền thưởng').length}
                                </p>
                            </div>
                            <GiftIcon className="h-12 w-12 text-blue-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Tổng giá trị</p>
                                <p className="text-2xl font-bold text-gray-800 mt-2">
                                    {(rewards.reduce((sum, r) => sum + (r.gia_tri || 0), 0) / 1000000).toFixed(1)}M
                                </p>
                            </div>
                            <TrophyIcon className="h-12 w-12 text-purple-500" />
                        </div>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Tổng kỷ luật</p>
                                <p className="text-3xl font-bold text-gray-800 mt-2">{disciplines.length}</p>
                            </div>
                            <ExclamationTriangleIcon className="h-12 w-12 text-red-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Nhắc nhở</p>
                                <p className="text-3xl font-bold text-gray-800 mt-2">
                                    {disciplines.filter(d => d.hinh_thuc === 'Nhắc nhở').length}
                                </p>
                            </div>
                            <DocumentTextIcon className="h-12 w-12 text-yellow-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Cảnh cáo</p>
                                <p className="text-3xl font-bold text-gray-800 mt-2">
                                    {disciplines.filter(d => d.hinh_thuc === 'Cảnh cáo' || d.hinh_thuc === 'Khiển trách').length}
                                </p>
                            </div>
                            <ExclamationTriangleIcon className="h-12 w-12 text-orange-500" />
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-gray-500">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-600 text-sm">Nghiêm trọng</p>
                                <p className="text-3xl font-bold text-gray-800 mt-2">
                                    {disciplines.filter(d => ['Cắt giảm lương', 'Đình chỉ công tác', 'Sa thải'].includes(d.hinh_thuc)).length}
                                </p>
                            </div>
                            <UserIcon className="h-12 w-12 text-gray-500" />
                        </div>
                    </div>
                </div>
            )}

            {/* Search */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <div className="relative">
                    <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Tìm kiếm nhân viên..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-yellow-500"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    {activeTab === 'khen-thuong' ? (
                        <table className="w-full">
                            <thead className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                                <tr>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">#</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Nhân viên</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Hình thức</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Lý do</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Ngày áp dụng</th>
                                    <th className="px-6 py-4 text-right text-sm font-semibold">Giá trị</th>
                                    <th className="px-6 py-4 text-center text-sm font-semibold">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {rewards.map((reward, index) => (
                                    <tr key={reward.id} className="hover:bg-yellow-50 transition-colors">
                                        <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="text-sm font-semibold text-gray-800">{reward.nguoiDung?.ho_ten}</p>
                                                <p className="text-xs text-gray-500">{reward.nguoiDung?.email}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">
                                                {reward.hinh_thuc}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{reward.ly_do}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {new Date(reward.ngay_ap_dung).toLocaleDateString('vi-VN')}
                                        </td>
                                        <td className="px-6 py-4 text-right text-sm font-bold text-green-600">
                                            {reward.gia_tri ? `${(reward.gia_tri / 1000000).toFixed(1)}M VNĐ` : '-'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center">
                                                <button
                                                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                                                    title="Xem chi tiết"
                                                >
                                                    <EyeIcon className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <table className="w-full">
                            <thead className="bg-gradient-to-r from-red-500 to-orange-500 text-white">
                                <tr>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">#</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Nhân viên</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Hình thức</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Lý do</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Ngày áp dụng</th>
                                    <th className="px-6 py-4 text-left text-sm font-semibold">Thời gian</th>
                                    <th className="px-6 py-4 text-center text-sm font-semibold">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {disciplines.map((discipline, index) => (
                                    <tr key={discipline.id} className="hover:bg-red-50 transition-colors">
                                        <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                                        <td className="px-6 py-4">
                                            <div>
                                                <p className="text-sm font-semibold text-gray-800">{discipline.nguoiDung?.ho_ten}</p>
                                                <p className="text-xs text-gray-500">{discipline.nguoiDung?.email}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                                                {discipline.hinh_thuc}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{discipline.ly_do}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {new Date(discipline.ngay_ap_dung).toLocaleDateString('vi-VN')}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{discipline.thoi_gian_ap_dung || '-'}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center">
                                                <button
                                                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                                                    title="Xem chi tiết"
                                                >
                                                    <EyeIcon className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HRRewards;
