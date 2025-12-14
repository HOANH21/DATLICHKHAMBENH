import { useState, useEffect } from 'react';
import {
    ClockIcon,
    CalendarDaysIcon,
    UserIcon,
    CheckCircleIcon,
    XCircleIcon,
    MagnifyingGlassIcon,
    PlusIcon,
    ChartBarIcon
} from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';
import nguoiDungApi from '../../api/nguoiDungApi';
import chamCongApi from '../../api/chamCongApi';
import nghiPhepApi from '../../api/nghiPhepApi';

interface ChamCong {
    id: number;
    nguoi_dung_id: number;
    ngay: string;
    gio_vao: string;
    gio_ra: string;
    tong_gio: number;
    trang_thai: 'Đúng giờ' | 'Đi muộn' | 'Về sớm' | 'Nghỉ';
    ghi_chu?: string;
    nguoiDung?: {
        ho_ten: string;
        email: string;
    };
}

interface NghiPhep {
    id: number;
    nguoi_dung_id: number;
    loai_nghi: string;
    tu_ngay: string;
    den_ngay: string;
    so_ngay: number;
    ly_do: string;
    trang_thai: 'Chờ duyệt' | 'Đã duyệt' | 'Từ chối';
    nguoi_duyet_id?: number;
    ngay_duyet?: string;
    nguoiDung?: {
        ho_ten: string;
        email: string;
    };
}

const HRAttendance = () => {
    const [activeTab, setActiveTab] = useState<'cham-cong' | 'nghi-phep'>('cham-cong');
    const [chamCong, setChamCong] = useState<ChamCong[]>([]);
    const [nghiPhep, setNghiPhep] = useState<NghiPhep[]>([]);
    const [employees, setEmployees] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
    const [showAddLeaveModal, setShowAddLeaveModal] = useState(false);

    const loaiNghi = ['Nghỉ phép năm', 'Nghỉ ốm', 'Nghỉ việc riêng', 'Nghỉ không lương', 'Khác'];

    useEffect(() => {
        fetchEmployees();
        fetchChamCong();
        fetchNghiPhep();
    }, [selectedMonth]);

    const fetchEmployees = async () => {
        try {
            const response = await nguoiDungApi.layDanhSach({ limit: 1000, exclude_benh_nhan: 'true' });
            const data = response.data?.data?.nguoiDungs || response.data?.nguoiDungs || [];
            setEmployees(data);
        } catch (error) {
            console.error('Lỗi tải nhân viên:', error);
        }
    };

    const fetchChamCong = async () => {
        try {
            const response = await chamCongApi.layDanhSach({
                thang: selectedMonth || undefined,
                limit: 100
            });
            // Interceptor returns response.data -> { success: true, data: { chamcongs: [...] } }
            const data = response.data.chamcongs || [];
            setChamCong(data);
        } catch (error) {
            console.error('Lỗi tải chấm công:', error);
            toast.error('Không thể tải dữ liệu chấm công');
        }
    };

    const fetchNghiPhep = async () => {
        try {
            const response = await nghiPhepApi.layDanhSach({
                thang: selectedMonth || undefined,
                limit: 100
            });
            // Interceptor returns response.data -> { success: true, data: { nghiPheps: [...] } }
            const data = response.data.nghiPheps || [];
            setNghiPhep(data);
        } catch (error) {
            console.error('Lỗi tải nghỉ phép:', error);
            toast.error('Không thể tải dữ liệu nghỉ phép');
        }
    };

    const handleApproveLeave = async (id: number) => {
        try {
            await nghiPhepApi.duyetNghiPhep(id);
            toast.success('Đã duyệt nghỉ phép');
            fetchNghiPhep();
        } catch (error: any) {
            console.error('Lỗi duyệt nghỉ phép:', error);
            toast.error(error.response?.data?.message || 'Không thể duyệt nghỉ phép');
        }
    };

    const handleRejectLeave = async (id: number) => {
        try {
            await nghiPhepApi.tuChoiNghiPhep(id);
            toast.warning('Đã từ chối nghỉ phép');
            fetchNghiPhep();
        } catch (error: any) {
            console.error('Lỗi từ chối nghỉ phép:', error);
            toast.error(error.response?.data?.message || 'Không thể từ chối nghỉ phép');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Đúng giờ':
            case 'Đã duyệt':
                return 'bg-green-100 text-green-700';
            case 'Đi muộn':
            case 'Chờ duyệt':
                return 'bg-yellow-100 text-yellow-700';
            case 'Về sớm':
            case 'Từ chối':
                return 'bg-red-100 text-red-700';
            case 'Nghỉ':
                return 'bg-gray-100 text-gray-700';
            default:
                return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="p-6 bg-gradient-to-br from-green-50 via-white to-blue-50 min-h-screen">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl shadow-xl p-6 mb-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <ClockIcon className="h-10 w-10 text-white" />
                        <div>
                            <h1 className="text-3xl font-bold text-white">Chấm công & Nghỉ phép</h1>
                            <p className="text-green-100 mt-1">Quản lý giờ làm và nghỉ phép nhân viên</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <input
                            type="month"
                            value={selectedMonth}
                            onChange={(e) => setSelectedMonth(e.target.value)}
                            className="px-4 py-2 rounded-xl border-2 border-white/30 bg-white/20 text-white font-semibold backdrop-blur-sm"
                        />
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-lg mb-6">
                <div className="flex border-b border-gray-200">
                    <button
                        onClick={() => setActiveTab('cham-cong')}
                        className={`flex-1 px-6 py-4 font-semibold text-center transition-all ${activeTab === 'cham-cong'
                            ? 'text-green-600 border-b-4 border-green-600 bg-green-50'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <ClockIcon className="h-6 w-6 mx-auto mb-1" />
                        Chấm công
                    </button>
                    <button
                        onClick={() => setActiveTab('nghi-phep')}
                        className={`flex-1 px-6 py-4 font-semibold text-center transition-all ${activeTab === 'nghi-phep'
                            ? 'text-blue-600 border-b-4 border-blue-600 bg-blue-50'
                            : 'text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <CalendarDaysIcon className="h-6 w-6 mx-auto mb-1" />
                        Nghỉ phép
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            {activeTab === 'cham-cong' && (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Đúng giờ</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-2">
                                        {chamCong.filter(c => c.trang_thai === 'Đúng giờ').length}
                                    </p>
                                </div>
                                <CheckCircleIcon className="h-12 w-12 text-green-500" />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Đi muộn</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-2">
                                        {chamCong.filter(c => c.trang_thai === 'Đi muộn').length}
                                    </p>
                                </div>
                                <ClockIcon className="h-12 w-12 text-yellow-500" />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Về sớm</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-2">
                                        {chamCong.filter(c => c.trang_thai === 'Về sớm').length}
                                    </p>
                                </div>
                                <XCircleIcon className="h-12 w-12 text-red-500" />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-gray-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Nghỉ</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-2">
                                        {chamCong.filter(c => c.trang_thai === 'Nghỉ').length}
                                    </p>
                                </div>
                                <CalendarDaysIcon className="h-12 w-12 text-gray-500" />
                            </div>
                        </div>
                    </div>

                    {/* Chấm công Table */}
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        <div className="p-6 border-b border-gray-200">
                            <div className="relative">
                                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm nhân viên..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500"
                                />
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-green-600 to-teal-600 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">#</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Nhân viên</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Ngày</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Giờ vào</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Giờ ra</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Tổng giờ</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Trạng thái</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Ghi chú</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {chamCong.map((item, index) => (
                                        <tr key={item.id} className="hover:bg-green-50 transition-colors">
                                            <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800">{item.nguoiDung?.ho_ten}</p>
                                                    <p className="text-xs text-gray-500">{item.nguoiDung?.email}</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {new Date(item.ngay).toLocaleDateString('vi-VN')}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-semibold text-gray-800">{item.gio_vao}</td>
                                            <td className="px-6 py-4 text-sm font-semibold text-gray-800">{item.gio_ra}</td>
                                            <td className="px-6 py-4 text-sm font-semibold text-gray-800">{item.tong_gio}h</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(item.trang_thai)}`}>
                                                    {item.trang_thai}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">{item.ghi_chu || '-'}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}

            {activeTab === 'nghi-phep' && (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Chờ duyệt</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-2">
                                        {nghiPhep.filter(n => n.trang_thai === 'Chờ duyệt').length}
                                    </p>
                                </div>
                                <ClockIcon className="h-12 w-12 text-yellow-500" />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Đã duyệt</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-2">
                                        {nghiPhep.filter(n => n.trang_thai === 'Đã duyệt').length}
                                    </p>
                                </div>
                                <CheckCircleIcon className="h-12 w-12 text-green-500" />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Từ chối</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-2">
                                        {nghiPhep.filter(n => n.trang_thai === 'Từ chối').length}
                                    </p>
                                </div>
                                <XCircleIcon className="h-12 w-12 text-red-500" />
                            </div>
                        </div>
                        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-gray-600 text-sm">Tổng đơn</p>
                                    <p className="text-3xl font-bold text-gray-800 mt-2">{nghiPhep.length}</p>
                                </div>
                                <ChartBarIcon className="h-12 w-12 text-blue-500" />
                            </div>
                        </div>
                    </div>

                    {/* Nghỉ phép Table */}
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                            <div className="relative flex-1 mr-4">
                                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Tìm kiếm nhân viên..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
                                />
                            </div>
                            <button
                                onClick={() => setShowAddLeaveModal(true)}
                                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg flex items-center space-x-2"
                            >
                                <PlusIcon className="h-5 w-5" />
                                <span>Thêm đơn nghỉ</span>
                            </button>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                                    <tr>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">#</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Nhân viên</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Loại nghỉ</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Từ ngày</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Đến ngày</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Số ngày</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Lý do</th>
                                        <th className="px-6 py-4 text-left text-sm font-semibold">Trạng thái</th>
                                        <th className="px-6 py-4 text-center text-sm font-semibold">Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {nghiPhep.map((item, index) => (
                                        <tr key={item.id} className="hover:bg-blue-50 transition-colors">
                                            <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                                            <td className="px-6 py-4">
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800">{item.nguoiDung?.ho_ten}</p>
                                                    <p className="text-xs text-gray-500">{item.nguoiDung?.email}</p>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-purple-100 text-purple-700">
                                                    {item.loai_nghi}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {new Date(item.tu_ngay).toLocaleDateString('vi-VN')}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {new Date(item.den_ngay).toLocaleDateString('vi-VN')}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-semibold text-gray-800">{item.so_ngay} ngày</td>
                                            <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{item.ly_do}</td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(item.trang_thai)}`}>
                                                    {item.trang_thai}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                {item.trang_thai === 'Chờ duyệt' && (
                                                    <div className="flex items-center justify-center space-x-2">
                                                        <button
                                                            onClick={() => handleApproveLeave(item.id)}
                                                            className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                                                            title="Duyệt"
                                                        >
                                                            <CheckCircleIcon className="h-5 w-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleRejectLeave(item.id)}
                                                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                                                            title="Từ chối"
                                                        >
                                                            <XCircleIcon className="h-5 w-5" />
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default HRAttendance;
