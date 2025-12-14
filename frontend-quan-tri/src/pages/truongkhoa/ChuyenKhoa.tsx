import { useState, useEffect } from 'react';
import { truongKhoaApi } from '@/api/truongKhoaApi';
import {
    AcademicCapIcon,
    PencilSquareIcon,
    PlusIcon,
    TrashIcon,
    BuildingOfficeIcon,
    ClipboardDocumentListIcon,
    HomeIcon,
    UserGroupIcon,
    CalendarIcon
} from '@heroicons/react/24/outline';

const ChuyenKhoa = () => {
    const [department, setDepartment] = useState<any>(null);
    const [services, setServices] = useState<any[]>([]);
    const [patients, setPatients] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(false);
    const [formData, setFormData] = useState({ mo_ta: '', thu_tu_hien_thi: 0 });
    const [showServiceModal, setShowServiceModal] = useState(false);
    const [showPatientsModal, setShowPatientsModal] = useState(false);
    const [editingService, setEditingService] = useState<any>(null);
    const [serviceFormData, setServiceFormData] = useState({
        ten_dich_vu: '',
        gia_dich_vu: 0,
        mo_ta: '',
        trang_thai: 'Hoạt động'
    });

    useEffect(() => {
        loadDepartment();
        loadServices();
    }, []);

    const loadDepartment = async () => {
        try {
            setLoading(true);
            const response: any = await truongKhoaApi.getDepartmentInfo();
            console.log('🏥 Department Info Response:', response.data);
            const dept = response.data.data || response.data;
            setDepartment(dept);
            setFormData({
                mo_ta: dept.mo_ta || '',
                thu_tu_hien_thi: dept.thu_tu_hien_thi || 0
            });
        } catch (error: any) {
            alert(error.response?.data?.message || 'Không thể tải thông tin chuyên khoa');
        } finally {
            setLoading(false);
        }
    };

    const loadServices = async () => {
        try {
            const response: any = await truongKhoaApi.getServices();
            console.log('💼 Services Response:', response.data);
            const services = response.data.data || response.data;
            setServices(services);
        } catch (error: any) {
            console.error('❌ Error loading services:', error);
        }
    };

    const handleAddService = () => {
        setEditingService(null);
        setServiceFormData({
            ten_dich_vu: '',
            gia_dich_vu: 0,
            mo_ta: '',
            trang_thai: 'Hoạt động'
        });
        setShowServiceModal(true);
    };

    const handleEditService = (service: any) => {
        setEditingService(service);
        setServiceFormData({
            ten_dich_vu: service.ten_dich_vu,
            gia_dich_vu: typeof service.gia_dich_vu === 'string' ? parseFloat(service.gia_dich_vu) : service.gia_dich_vu,
            mo_ta: service.mo_ta || '',
            trang_thai: service.trang_thai
        });
        setShowServiceModal(true);
    };

    const handleSubmitService = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingService) {
                const response: any = await truongKhoaApi.updateService(editingService.id, serviceFormData);
                if (response.success) {
                    alert('✅ Cập nhật dịch vụ thành công!');
                    setShowServiceModal(false);
                    loadServices();
                }
            } else {
                const response: any = await truongKhoaApi.createService(serviceFormData);
                if (response.success) {
                    alert('✅ Thêm dịch vụ mới thành công!');
                    setShowServiceModal(false);
                    loadServices();
                }
            }
        } catch (error: any) {
            alert(error.response?.data?.message || 'Không thể lưu dịch vụ');
        }
    };

    const handleDeleteService = async (id: number) => {
        if (!confirm('Bạn có chắc muốn xóa dịch vụ này?')) return;

        try {
            const response: any = await truongKhoaApi.deleteService(id);
            if (response.success) {
                alert('✅ Xóa dịch vụ thành công!');
                loadServices();
            }
        } catch (error: any) {
            alert(error.response?.data?.message || 'Không thể xóa dịch vụ');
        }
    };

    const handleViewPatients = async () => {
        try {
            const response: any = await truongKhoaApi.getPatientsByDepartment();
            if (response.success) {
                setPatients(response.data);
                setShowPatientsModal(true);
            }
        } catch (error: any) {
            alert(error.response?.data?.message || 'Không thể tải danh sách bệnh nhân');
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response: any = await truongKhoaApi.updateDepartment(formData);
            if (response.success) {
                alert('Cập nhật thông tin chuyên khoa thành công');
                setEditing(false);
                loadDepartment();
            }
        } catch (error: any) {
            alert(error.response?.data?.message || 'Không thể cập nhật thông tin');
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>;
    }

    if (!department) return <div>Không tìm thấy thông tin chuyên khoa</div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Chuyên khoa của tôi</h1>
                    <p className="text-gray-600 mt-1">Quản lý chuyên khoa và dịch vụ</p>
                </div>
                <div className="flex space-x-3">
                    <button
                        onClick={handleViewPatients}
                        className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                    >
                        <UserGroupIcon className="h-5 w-5 mr-2" />
                        Xem bệnh nhân
                    </button>
                    <button
                        onClick={() => setEditing(!editing)}
                        className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        <PencilSquareIcon className="h-5 w-5 mr-2" />
                        {editing ? 'Hủy chỉnh sửa' : 'Chỉnh sửa'}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Tổng bác sĩ</p>
                            <p className="text-3xl font-bold text-blue-600 mt-2">{department.bacSi?.length || 0}</p>
                        </div>
                        <AcademicCapIcon className="h-12 w-12 text-blue-500" />
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-600">Dịch vụ</p>
                            <p className="text-3xl font-bold text-purple-600 mt-2">{department.dichVu?.length || 0}</p>
                        </div>
                        <ClipboardDocumentListIcon className="h-12 w-12 text-purple-500" />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-xl font-semibold mb-4">Thông tin chuyên khoa</h2>
                {editing ? (
                    <form onSubmit={handleUpdate} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tên chuyên khoa</label>
                            <input
                                type="text"
                                value={department.ten_chuyen_khoa}
                                disabled
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả</label>
                            <textarea
                                value={formData.mo_ta}
                                onChange={(e) => setFormData({ ...formData, mo_ta: e.target.value })}
                                rows={5}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Thứ tự hiển thị</label>
                            <input
                                type="number"
                                value={formData.thu_tu_hien_thi}
                                onChange={(e) => setFormData({ ...formData, thu_tu_hien_thi: parseInt(e.target.value) })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="flex justify-end space-x-3">
                            <button
                                type="button"
                                onClick={() => setEditing(false)}
                                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Hủy
                            </button>
                            <button
                                type="submit"
                                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                                Lưu thay đổi
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-gray-600">Tên chuyên khoa</p>
                            <p className="text-lg font-semibold">{department.ten_chuyen_khoa}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Mô tả</p>
                            <p className="text-gray-900">{department.mo_ta || 'Chưa có mô tả'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Icon</p>
                            <p className="text-2xl">{department.icon}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Trạng thái</p>
                            <span className={`px-2 py-1 text-sm rounded-full ${department.trang_thai === 'Hoạt động' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                }`}>
                                {department.trang_thai}
                            </span>
                        </div>
                    </div>
                )}
            </div>

            {/* Danh sách dịch vụ */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                        <ClipboardDocumentListIcon className="h-6 w-6 mr-2 text-purple-600" />
                        Danh sách Dịch vụ
                    </h2>
                    <button
                        onClick={handleAddService}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center"
                    >
                        <PlusIcon className="h-5 w-5 mr-2" />
                        Thêm dịch vụ
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tên dịch vụ</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Giá</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mô tả</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thao tác</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {services.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                                        Chưa có dịch vụ nào. Nhấn "Thêm dịch vụ" để bắt đầu.
                                    </td>
                                </tr>
                            ) : (
                                services.map((service) => (
                                    <tr key={service.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                            {service.ten_dich_vu}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(service.gia_dich_vu)}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600 max-w-md truncate">
                                            {service.mo_ta || 'Chưa có mô tả'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${service.trang_thai === 'Hoạt động'
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-red-100 text-red-800'
                                                }`}>
                                                {service.trang_thai}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button
                                                onClick={() => handleEditService(service)}
                                                className="text-blue-600 hover:text-blue-900 mr-4"
                                                title="Chỉnh sửa"
                                            >
                                                <PencilSquareIcon className="h-5 w-5 inline" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteService(service.id)}
                                                className="text-red-600 hover:text-red-900"
                                                title="Xóa"
                                            >
                                                <TrashIcon className="h-5 w-5 inline" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal thêm/sửa dịch vụ */}
            {showServiceModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full p-6">
                        <h3 className="text-xl font-semibold mb-4">
                            {editingService ? 'Chỉnh sửa dịch vụ' : 'Thêm dịch vụ mới'}
                        </h3>
                        <form onSubmit={handleSubmitService}>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Tên dịch vụ <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={serviceFormData.ten_dich_vu}
                                        onChange={(e) => setServiceFormData({ ...serviceFormData, ten_dich_vu: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                        placeholder="Ví dụ: Khám tim mạch tổng quát"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Giá dịch vụ (VNĐ) <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        step="1000"
                                        value={serviceFormData.gia_dich_vu}
                                        onChange={(e) => setServiceFormData({ ...serviceFormData, gia_dich_vu: parseFloat(e.target.value) })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                        placeholder="300000"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Mô tả
                                    </label>
                                    <textarea
                                        value={serviceFormData.mo_ta}
                                        onChange={(e) => setServiceFormData({ ...serviceFormData, mo_ta: e.target.value })}
                                        rows={3}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                        placeholder="Mô tả chi tiết về dịch vụ..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Trạng thái
                                    </label>
                                    <select
                                        value={serviceFormData.trang_thai}
                                        onChange={(e) => setServiceFormData({ ...serviceFormData, trang_thai: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                    >
                                        <option value="Hoạt động">Hoạt động</option>
                                        <option value="Tạm ngưng">Tạm ngưng</option>
                                    </select>
                                </div>
                            </div>
                            <div className="mt-6 flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setShowServiceModal(false)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                >
                                    {editingService ? 'Cập nhật' : 'Thêm mới'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal danh sách bệnh nhân */}
            {showPatientsModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-6xl w-full p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-semibold flex items-center">
                                <UserGroupIcon className="h-6 w-6 mr-2 text-purple-600" />
                                Danh sách bệnh nhân khám tại {department.ten_chuyen_khoa}
                            </h3>
                            <button
                                onClick={() => setShowPatientsModal(false)}
                                className="text-gray-500 hover:text-gray-700"
                            >
                                ✕
                            </button>
                        </div>

                        <p className="text-sm text-gray-600 mb-4">
                            Tổng số: <span className="font-semibold">{patients.length}</span> bệnh nhân
                        </p>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">STT</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Họ tên</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Giới tính</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">SĐT</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ngày sinh</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Lần khám gần nhất</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bác sĩ</th>
                                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {patients.length === 0 ? (
                                        <tr>
                                            <td colSpan={8} className="px-4 py-8 text-center text-gray-500">
                                                Chưa có bệnh nhân nào khám tại chuyên khoa này
                                            </td>
                                        </tr>
                                    ) : (
                                        patients.map((patient, index) => (
                                            <tr key={patient.id} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 text-sm text-gray-900">{index + 1}</td>
                                                <td className="px-4 py-3 text-sm font-medium text-gray-900">
                                                    {patient.nguoiDung?.ho_ten}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-gray-600">
                                                    {patient.nguoiDung?.gioi_tinh}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-gray-600">
                                                    {patient.nguoiDung?.so_dien_thoai}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-gray-600">
                                                    {patient.nguoiDung?.ngay_sinh ? new Date(patient.nguoiDung.ngay_sinh).toLocaleDateString('vi-VN') : 'N/A'}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-gray-600">
                                                    <div className="flex items-center">
                                                        <CalendarIcon className="h-4 w-4 mr-1 text-gray-400" />
                                                        {new Date(patient.latest_appointment?.ngay_kham).toLocaleDateString('vi-VN')}
                                                        {' '}{patient.latest_appointment?.gio_kham}
                                                    </div>
                                                    {patient.latest_appointment?.ly_do_kham && (
                                                        <div className="text-xs text-gray-500 mt-1">
                                                            {patient.latest_appointment.ly_do_kham}
                                                        </div>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3 text-sm text-gray-600">
                                                    {patient.latest_appointment?.bac_si || 'N/A'}
                                                </td>
                                                <td className="px-4 py-3 text-sm">
                                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${patient.latest_appointment?.trang_thai === 'Hoàn thành'
                                                        ? 'bg-green-100 text-green-800'
                                                        : patient.latest_appointment?.trang_thai === 'Đã xác nhận'
                                                            ? 'bg-blue-100 text-blue-800'
                                                            : patient.latest_appointment?.trang_thai === 'Đã hủy'
                                                                ? 'bg-red-100 text-red-800'
                                                                : 'bg-yellow-100 text-yellow-800'
                                                        }`}>
                                                        {patient.latest_appointment?.trang_thai}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={() => setShowPatientsModal(false)}
                                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                            >
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ChuyenKhoa;
