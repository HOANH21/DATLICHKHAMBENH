import { useState, useEffect } from 'react';
import {
    DocumentIcon,
    PlusIcon,
    MagnifyingGlassIcon,
    PencilIcon,
    TrashIcon,
    EyeIcon,
    AcademicCapIcon,
    ClipboardDocumentCheckIcon,
    CalendarIcon,
    UserIcon
} from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';
import nguoiDungApi from '../../api/nguoiDungApi';

interface ChungChi {
    id: number;
    nguoi_dung_id: number;
    ten_chung_chi: string;
    loai_chung_chi: string;
    noi_cap: string;
    ngay_cap: string;
    ngay_het_han?: string;
    file_url?: string;
    ghi_chu?: string;
    nguoiDung?: {
        ho_ten: string;
        email: string;
    };
}

const HRCertificates = () => {
    const [certificates, setCertificates] = useState<ChungChi[]>([]);
    const [employees, setEmployees] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showViewModal, setShowViewModal] = useState(false);
    const [selectedCert, setSelectedCert] = useState<ChungChi | null>(null);

    const [formData, setFormData] = useState({
        nguoi_dung_id: 0,
        ten_chung_chi: '',
        loai_chung_chi: 'Bằng cấp',
        noi_cap: '',
        ngay_cap: '',
        ngay_het_han: '',
        file_url: '',
        ghi_chu: ''
    });

    const loaiChungChi = [
        'Bằng cấp',
        'Chứng chỉ hành nghề',
        'Chứng chỉ chuyên môn',
        'Chứng chỉ ngoại ngữ',
        'Chứng chỉ tin học',
        'Giấy phép hành nghề',
        'Khác'
    ];

    useEffect(() => {
        fetchEmployees();
        // Mock data for demo
        fetchCertificates();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await nguoiDungApi.layDanhSach({ limit: 1000, exclude_benh_nhan: 'true' });
            const data = response.data?.data?.nguoiDungs || response.data?.nguoiDungs || [];
            setEmployees(data);
        } catch (error) {
            console.error('Lỗi tải danh sách nhân viên:', error);
        }
    };

    const fetchCertificates = () => {
        // Mock data
        const mockData: ChungChi[] = [
            {
                id: 1,
                nguoi_dung_id: 2,
                ten_chung_chi: 'Bằng Bác sĩ Đa khoa',
                loai_chung_chi: 'Bằng cấp',
                noi_cap: 'Đại học Y Hà Nội',
                ngay_cap: '2015-06-20',
                nguoiDung: { ho_ten: 'BS. Nguyễn Văn A', email: 'bsa@hospital.com' }
            },
            {
                id: 2,
                nguoi_dung_id: 3,
                ten_chung_chi: 'Chứng chỉ hành nghề Y',
                loai_chung_chi: 'Chứng chỉ hành nghề',
                noi_cap: 'Bộ Y tế',
                ngay_cap: '2016-03-15',
                ngay_het_han: '2026-03-15',
                nguoiDung: { ho_ten: 'BS. Trần Thị B', email: 'bsb@hospital.com' }
            }
        ];
        setCertificates(mockData);
    };

    const handleAdd = () => {
        toast.success('Thêm chứng chỉ thành công (Demo)');
        setShowAddModal(false);
        fetchCertificates();
    };

    const handleEdit = () => {
        toast.success('Cập nhật chứng chỉ thành công (Demo)');
        setShowEditModal(false);
        fetchCertificates();
    };

    const handleDelete = (id: number) => {
        if (confirm('Bạn có chắc muốn xóa chứng chỉ này?')) {
            toast.success('Xóa chứng chỉ thành công (Demo)');
            fetchCertificates();
        }
    };

    const filteredCerts = certificates.filter(cert =>
        (cert.ten_chung_chi.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cert.nguoiDung?.ho_ten.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (selectedType === '' || cert.loai_chung_chi === selectedType)
    );

    return (
        <div className="p-6 bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-6 mb-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <AcademicCapIcon className="h-10 w-10 text-white" />
                        <div>
                            <h1 className="text-3xl font-bold text-white">Hồ sơ & Chứng chỉ</h1>
                            <p className="text-blue-100 mt-1">Quản lý bằng cấp và chứng chỉ nhân viên</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-all shadow-lg flex items-center space-x-2"
                    >
                        <PlusIcon className="h-5 w-5" />
                        <span>Thêm chứng chỉ</span>
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="relative">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Tìm kiếm theo tên chứng chỉ hoặc nhân viên..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                        />
                    </div>
                    <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                    >
                        <option value="">Tất cả loại chứng chỉ</option>
                        {loaiChungChi.map((type) => (
                            <option key={type} value={type}>{type}</option>
                        ))}
                    </select>
                    <div className="flex items-center justify-end space-x-2">
                        <span className="text-sm text-gray-600">
                            Tổng: <strong className="text-blue-600">{filteredCerts.length}</strong> chứng chỉ
                        </span>
                    </div>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Tổng chứng chỉ</p>
                            <p className="text-3xl font-bold text-gray-800 mt-2">{certificates.length}</p>
                        </div>
                        <ClipboardDocumentCheckIcon className="h-12 w-12 text-blue-500" />
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Còn hiệu lực</p>
                            <p className="text-3xl font-bold text-gray-800 mt-2">
                                {certificates.filter(c => !c.ngay_het_han || new Date(c.ngay_het_han) > new Date()).length}
                            </p>
                        </div>
                        <DocumentIcon className="h-12 w-12 text-green-500" />
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Sắp hết hạn</p>
                            <p className="text-3xl font-bold text-gray-800 mt-2">0</p>
                        </div>
                        <CalendarIcon className="h-12 w-12 text-orange-500" />
                    </div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-gray-600 text-sm">Nhân viên có CC</p>
                            <p className="text-3xl font-bold text-gray-800 mt-2">
                                {new Set(certificates.map(c => c.nguoi_dung_id)).size}
                            </p>
                        </div>
                        <UserIcon className="h-12 w-12 text-purple-500" />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-semibold">#</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Nhân viên</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Tên chứng chỉ</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Loại</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Nơi cấp</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Ngày cấp</th>
                                <th className="px-6 py-4 text-left text-sm font-semibold">Hết hạn</th>
                                <th className="px-6 py-4 text-center text-sm font-semibold">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredCerts.map((cert, index) => (
                                <tr key={cert.id} className="hover:bg-blue-50 transition-colors">
                                    <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="text-sm font-semibold text-gray-800">{cert.nguoiDung?.ho_ten}</p>
                                            <p className="text-xs text-gray-500">{cert.nguoiDung?.email}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{cert.ten_chung_chi}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                                            {cert.loai_chung_chi}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{cert.noi_cap}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {new Date(cert.ngay_cap).toLocaleDateString('vi-VN')}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {cert.ngay_het_han ? new Date(cert.ngay_het_han).toLocaleDateString('vi-VN') : 'Vô thời hạn'}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-center space-x-2">
                                            <button
                                                onClick={() => { setSelectedCert(cert); setShowViewModal(true); }}
                                                className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                                                title="Xem chi tiết"
                                            >
                                                <EyeIcon className="h-5 w-5" />
                                            </button>
                                            <button
                                                onClick={() => { setSelectedCert(cert); setShowEditModal(true); }}
                                                className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-colors"
                                                title="Chỉnh sửa"
                                            >
                                                <PencilIcon className="h-5 w-5" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(cert.id)}
                                                className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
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

                {filteredCerts.length === 0 && (
                    <div className="text-center py-12">
                        <DocumentIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 text-lg">Không tìm thấy chứng chỉ nào</p>
                    </div>
                )}
            </div>

            {/* Add Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 rounded-t-2xl">
                            <h3 className="text-2xl font-bold text-white">Thêm chứng chỉ mới</h3>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Nhân viên *</label>
                                <select
                                    value={formData.nguoi_dung_id}
                                    onChange={(e) => setFormData({ ...formData, nguoi_dung_id: parseInt(e.target.value) })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
                                    required
                                >
                                    <option value={0}>Chọn nhân viên</option>
                                    {employees.map(emp => (
                                        <option key={emp.id} value={emp.id}>{emp.ho_ten}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Tên chứng chỉ *</label>
                                <input
                                    type="text"
                                    value={formData.ten_chung_chi}
                                    onChange={(e) => setFormData({ ...formData, ten_chung_chi: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Loại chứng chỉ *</label>
                                    <select
                                        value={formData.loai_chung_chi}
                                        onChange={(e) => setFormData({ ...formData, loai_chung_chi: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
                                    >
                                        {loaiChungChi.map((type) => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Nơi cấp *</label>
                                    <input
                                        type="text"
                                        value={formData.noi_cap}
                                        onChange={(e) => setFormData({ ...formData, noi_cap: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Ngày cấp *</label>
                                    <input
                                        type="date"
                                        value={formData.ngay_cap}
                                        onChange={(e) => setFormData({ ...formData, ngay_cap: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">Ngày hết hạn</label>
                                    <input
                                        type="date"
                                        value={formData.ngay_het_han}
                                        onChange={(e) => setFormData({ ...formData, ngay_het_han: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Ghi chú</label>
                                <textarea
                                    value={formData.ghi_chu}
                                    onChange={(e) => setFormData({ ...formData, ghi_chu: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500"
                                    rows={3}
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
                                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg font-semibold"
                            >
                                Thêm chứng chỉ
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HRCertificates;
