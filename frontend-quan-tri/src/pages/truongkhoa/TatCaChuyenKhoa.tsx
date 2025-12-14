import { useState, useEffect } from 'react';
import { truongKhoaApi } from '@/api/truongKhoaApi';
import {
    AcademicCapIcon,
    BuildingOffice2Icon,
    ClipboardDocumentListIcon,
    UserGroupIcon,
    ChevronRightIcon,
    MagnifyingGlassIcon,
    FunnelIcon,
    ChevronLeftIcon,
    CheckCircleIcon
} from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';

const TatCaChuyenKhoa = () => {
    const [departments, setDepartments] = useState<any[]>([]);
    const [filteredDepartments, setFilteredDepartments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedDept, setSelectedDept] = useState<any>(null);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(8);
    const navigate = useNavigate();

    useEffect(() => {
        loadAllDepartments();
    }, []);

    useEffect(() => {
        filterDepartments();
    }, [departments, searchTerm, filterStatus]);

    const filterDepartments = () => {
        let filtered = [...departments];

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(dept =>
                dept.ten_chuyen_khoa?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                dept.mo_ta?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Filter by status
        if (filterStatus !== 'all') {
            const status = filterStatus === 'active' ? 'Hoạt động' : 'Tạm ngưng';
            filtered = filtered.filter(dept => dept.trang_thai === status);
        }

        setFilteredDepartments(filtered);
    };

    const loadAllDepartments = async () => {
        try {
            setLoading(true);
            const response: any = await truongKhoaApi.getAllDepartments();
            console.log('📋 All Departments:', response.data);
            const depts = response.data.data || response.data;
            setDepartments(depts);
        } catch (error: any) {
            console.error('❌ Error loading departments:', error);
            alert(error.response?.data?.message || 'Không thể tải danh sách chuyên khoa');
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetail = (dept: any) => {
        setSelectedDept(dept);
        setShowDetailModal(true);
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-96">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header với gradient đẹp và animation */}
            <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl shadow-2xl p-8">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIj48cGF0aCBkPSJNMCAwaDQwdjQwSDB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxjaXJjbGUgY3g9IjIwIiBjeT0iMjAiIHI9IjEiIGZpbGw9IiNmZmYiIG9wYWNpdHk9IjAuMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNhKSIvPjwvc3ZnPg==')] opacity-20"></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-4 mb-3">
                        <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
                            <BuildingOffice2Icon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-bold text-white drop-shadow-lg">Tất cả Chuyên khoa</h1>
                            <p className="mt-1 text-blue-100 text-lg">Xem thông tin <span className="font-bold text-white">{departments.length}</span> chuyên khoa trong bệnh viện</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Search and Filter Bar với styling đẹp */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search Input với animation */}
                    <div className="flex-1 relative group">
                        <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                        <input
                            type="text"
                            placeholder="Tìm kiếm chuyên khoa..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 placeholder-gray-400"
                        />
                    </div>

                    {/* Filter Buttons */}
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 px-3 py-2.5 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl shadow-sm">
                            <FunnelIcon className="h-5 w-5 text-gray-600" />
                            <span className="text-sm font-semibold text-gray-700">Lọc:</span>
                        </div>
                        <button
                            onClick={() => setFilterStatus('all')}
                            className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 transform ${filterStatus === 'all'
                                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-500/40 scale-105'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105 hover:shadow-md'
                                }`}
                        >
                            Tất cả
                        </button>
                        <button
                            onClick={() => setFilterStatus('active')}
                            className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 transform ${filterStatus === 'active'
                                ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/40 scale-105'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105 hover:shadow-md'
                                }`}
                        >
                            Hoạt động
                        </button>
                        <button
                            onClick={() => setFilterStatus('inactive')}
                            className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 transform ${filterStatus === 'inactive'
                                ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-500/40 scale-105'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105 hover:shadow-md'
                                }`}
                        >
                            Tạm ngưng
                        </button>
                    </div>
                </div>

                {/* Results count với animation */}
                {searchTerm && (
                    <div className="mt-4 flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-xl">
                        <CheckCircleIcon className="w-5 h-5 text-blue-600" />
                        <span className="text-sm text-gray-700">
                            Tìm thấy <span className="font-bold text-blue-600">{filteredDepartments.length}</span> kết quả cho <span className="font-medium">" {searchTerm}"</span>
                        </span>
                    </div>
                )}
            </div>

            {/* Grid danh sách chuyên khoa */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDepartments
                    .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
                    .map((dept) => (
                        <div
                            key={dept.id}
                            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-2 hover:scale-[1.02] border border-gray-200 hover:border-blue-300"
                            onClick={() => handleViewDetail(dept)}
                        >
                            <div className="relative bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 p-6 overflow-hidden">
                                {/* Animated background effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -skew-x-12 group-hover:translate-x-full transition-all duration-1000"></div>

                                <div className="relative flex items-start justify-between">
                                    <div className="flex items-center space-x-4">
                                        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                                            <span className="text-5xl" style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.2))' }}>{dept.icon}</span>
                                        </div>
                                        <div className="text-white">
                                            <h3 className="text-xl font-bold leading-tight mb-2 drop-shadow-lg">{dept.ten_chuyen_khoa}</h3>
                                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full backdrop-blur-sm ${dept.trang_thai === 'Hoạt động'
                                                ? 'bg-green-400/90 text-green-900 shadow-lg shadow-green-500/30'
                                                : 'bg-red-400/90 text-red-900 shadow-lg shadow-red-500/30'
                                                }`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${dept.trang_thai === 'Hoạt động' ? 'bg-green-900 animate-pulse' : 'bg-red-900'}`}></span>
                                                {dept.trang_thai}
                                            </span>
                                        </div>
                                    </div>
                                    <ChevronRightIcon className="h-6 w-6 text-white/80 transform group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300" />
                                </div>
                            </div>

                            <div className="p-5">
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-3 border border-blue-200 hover:shadow-md transition-all duration-200 group/stat">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center space-x-2">
                                                <div className="bg-blue-500 p-1.5 rounded-lg">
                                                    <AcademicCapIcon className="h-4 w-4 text-white" />
                                                </div>
                                                <span className="text-xs font-medium text-gray-700">Bác sĩ</span>
                                            </div>
                                        </div>
                                        <p className="text-2xl font-bold text-blue-600 group-hover/stat:scale-110 transition-transform duration-200">
                                            {dept.bacSi?.length || 0}
                                        </p>
                                    </div>
                                    <div className="relative bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-3 border border-purple-200 hover:shadow-md transition-all duration-200 group/stat">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center space-x-2">
                                                <div className="bg-purple-500 p-1.5 rounded-lg">
                                                    <ClipboardDocumentListIcon className="h-4 w-4 text-white" />
                                                </div>
                                                <span className="text-xs font-medium text-gray-700">Dịch vụ</span>
                                            </div>
                                        </div>
                                        <p className="text-2xl font-bold text-purple-600 group-hover/stat:scale-110 transition-transform duration-200">
                                            {dept.dichVu?.length || 0}
                                        </p>
                                    </div>
                                </div>

                                <div className="border-t border-gray-100 pt-3">
                                    <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
                                        {dept.mo_ta || '✨ Chưa có mô tả'}
                                    </p>
                                </div>
                            </div>

                            {/* Hover indicator */}
                            <div className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                        </div>
                    ))}
            </div>

            {/* Phân trang */}
            {filteredDepartments.length > itemsPerPage && (
                <div className="mt-6 flex items-center justify-between px-6 py-4 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-xl border border-cyan-100">
                    <div className="text-sm text-gray-700">
                        Hiển thị <span className="font-bold text-cyan-600">{((currentPage - 1) * itemsPerPage) + 1}</span> -
                        <span className="font-bold text-cyan-600">{Math.min(currentPage * itemsPerPage, filteredDepartments.length)}</span> /
                        <span className="font-bold text-cyan-600">{filteredDepartments.length}</span> chuyên khoa
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-cyan-200 rounded-lg hover:bg-cyan-50 hover:border-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                            <ChevronLeftIcon className="w-4 h-4" />
                            <span className="font-medium">Trước</span>
                        </button>
                        <div className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-bold shadow-md">
                            Trang {currentPage} / {Math.ceil(filteredDepartments.length / itemsPerPage)}
                        </div>
                        <button
                            onClick={() => setCurrentPage(p => Math.min(Math.ceil(filteredDepartments.length / itemsPerPage), p + 1))}
                            disabled={currentPage >= Math.ceil(filteredDepartments.length / itemsPerPage)}
                            className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-cyan-200 rounded-lg hover:bg-cyan-50 hover:border-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                            <span className="font-medium">Sau</span>
                            <ChevronRightIcon className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}

            {filteredDepartments.length === 0 && (
                <div className="text-center py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl shadow-lg border border-gray-100">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                        </div>
                        <BuildingOffice2Icon className="h-24 w-24 text-blue-400 mx-auto mb-6 relative animate-bounce" />
                    </div>
                    <p className="text-2xl font-bold text-gray-700 mb-3">Không tìm thấy chuyên khoa</p>
                    <p className="text-gray-600 text-lg max-w-md mx-auto mb-6">
                        {searchTerm ? (
                            <>Không có kết quả phù hợp với <span className="font-semibold text-blue-600">"{searchTerm}"</span></>
                        ) : (
                            'Chưa có chuyên khoa nào trong hệ thống'
                        )}
                    </p>
                    {searchTerm && (
                        <button
                            onClick={() => setSearchTerm('')}
                            className="mt-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 font-semibold"
                        >
                            🔍 Xóa bộ lọc tìm kiếm
                        </button>
                    )}
                </div>
            )}

            {/* Modal chi tiết chuyên khoa - Enhanced */}
            {showDetailModal && selectedDept && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
                    <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl transform animate-slideUp">
                        <div className="sticky top-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-8 flex justify-between items-start z-10 shadow-xl">
                            <div className="flex items-center space-x-5 text-white">
                                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
                                    <span className="text-6xl drop-shadow-2xl">{selectedDept.icon}</span>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-bold mb-3 drop-shadow-lg">{selectedDept.ten_chuyen_khoa}</h3>
                                    <span className={`px-4 py-1.5 text-sm font-semibold rounded-full inline-flex items-center gap-2 backdrop-blur-sm shadow-lg ${selectedDept.trang_thai === 'Hoạt động'
                                        ? 'bg-green-400/90 text-green-900'
                                        : 'bg-red-400/90 text-red-900'
                                        }`}>
                                        <span className={`w-2 h-2 rounded-full ${selectedDept.trang_thai === 'Hoạt động' ? 'bg-green-900 animate-pulse' : 'bg-red-900'}`}></span>
                                        {selectedDept.trang_thai}
                                    </span>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowDetailModal(false)}
                                className="text-white hover:bg-white/20 backdrop-blur-sm rounded-lg p-2 transition-all duration-200 text-2xl font-bold hover:rotate-90 transform"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="p-8 space-y-8">
                            {/* Thống kê - Enhanced */}
                            <div className="grid grid-cols-2 gap-6">
                                <div className="relative group bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-xl overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/20 rounded-full blur-3xl transform group-hover:scale-150 transition-transform duration-500"></div>
                                    <div className="relative flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-semibold text-blue-600 mb-2 flex items-center gap-2">
                                                <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
                                                Tổng bác sĩ
                                            </p>
                                            <p className="text-4xl font-bold text-blue-700 mt-2 group-hover:scale-110 transition-transform duration-200">
                                                {selectedDept.bacSi?.length || 0}
                                            </p>
                                        </div>
                                        <div className="bg-blue-500 p-4 rounded-2xl shadow-lg group-hover:rotate-12 transform transition-all duration-300">
                                            <AcademicCapIcon className="h-12 w-12 text-white" />
                                        </div>
                                    </div>
                                </div>
                                <div className="relative group bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border-2 border-purple-200 hover:border-purple-400 transition-all duration-300 hover:shadow-xl overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-400/20 rounded-full blur-3xl transform group-hover:scale-150 transition-transform duration-500"></div>
                                    <div className="relative flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-semibold text-purple-600 mb-2 flex items-center gap-2">
                                                <span className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"></span>
                                                Dịch vụ khám
                                            </p>
                                            <p className="text-4xl font-bold text-purple-700 mt-2 group-hover:scale-110 transition-transform duration-200">
                                                {selectedDept.dichVu?.length || 0}
                                            </p>
                                        </div>
                                        <div className="bg-purple-500 p-4 rounded-2xl shadow-lg group-hover:rotate-12 transform transition-all duration-300">
                                            <ClipboardDocumentListIcon className="h-12 w-12 text-white" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Mô tả - Enhanced */}
                            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-2 rounded-lg">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h4 className="text-xl font-bold text-gray-800">Giới thiệu chuyên khoa</h4>
                                </div>
                                <p className="text-gray-700 leading-relaxed text-base">{selectedDept.mo_ta || '✨ Chưa có mô tả chi tiết'}</p>
                            </div>

                            {/* Danh sách bác sĩ - Enhanced */}
                            {selectedDept.bacSi && selectedDept.bacSi.length > 0 && (
                                <div>
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-2 rounded-lg">
                                            <AcademicCapIcon className="w-5 h-5 text-white" />
                                        </div>
                                        <h4 className="text-xl font-bold text-gray-800">Đội ngũ bác sĩ</h4>
                                        <span className="ml-auto bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                                            {selectedDept.bacSi.length} bác sĩ
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {selectedDept.bacSi.map((bs: any) => (
                                            <div key={bs.id} className="group bg-white border-2 border-gray-200 rounded-xl p-4 hover:border-blue-400 hover:shadow-lg transition-all duration-300">
                                                <div className="flex items-center space-x-4">
                                                    <div className="relative">
                                                        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl group-hover:scale-110 transform transition-all duration-300">
                                                            <UserGroupIcon className="h-8 w-8 text-white" />
                                                        </div>
                                                        <div className="absolute -bottom-1 -right-1 bg-green-500 w-4 h-4 rounded-full border-2 border-white"></div>
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="font-bold text-gray-900 text-base group-hover:text-blue-600 transition-colors">
                                                            {bs.nguoiDung?.ho_ten}
                                                        </p>
                                                        <p className="text-sm text-gray-600 font-medium">{bs.ma_bac_si}</p>
                                                        <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                            </svg>
                                                            {bs.nguoiDung?.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Danh sách dịch vụ - Enhanced */}
                            {selectedDept.dichVu && selectedDept.dichVu.length > 0 && (
                                <div>
                                    <div className="flex items-center gap-3 mb-5">
                                        <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-2 rounded-lg">
                                            <ClipboardDocumentListIcon className="w-5 h-5 text-white" />
                                        </div>
                                        <h4 className="text-xl font-bold text-gray-800">Dịch vụ khám bệnh</h4>
                                        <span className="ml-auto bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-semibold">
                                            {selectedDept.dichVu.length} dịch vụ
                                        </span>
                                    </div>
                                    <div className="space-y-4">
                                        {selectedDept.dichVu.map((dv: any) => (
                                            <div key={dv.id} className="group relative bg-white border-2 border-gray-200 rounded-xl p-5 hover:border-purple-400 hover:shadow-lg transition-all duration-300 overflow-hidden">
                                                {/* Background gradient effect */}
                                                <div className="absolute inset-0 bg-gradient-to-r from-purple-50 via-transparent to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                                                <div className="relative flex justify-between items-start gap-4">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-3 mb-2">
                                                            <div className="bg-purple-500 p-2 rounded-lg group-hover:scale-110 transform transition-all duration-300">
                                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                                </svg>
                                                            </div>
                                                            <p className="font-bold text-gray-900 text-lg group-hover:text-purple-600 transition-colors">{dv.ten_dich_vu}</p>
                                                        </div>
                                                        <p className="text-sm text-gray-600 leading-relaxed ml-11">{dv.mo_ta || 'Không có mô tả'}</p>
                                                    </div>
                                                    <div className="text-right flex-shrink-0">
                                                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 px-4 py-2 rounded-xl mb-2 group-hover:shadow-md transition-shadow">
                                                            <p className="text-xs text-blue-600 font-semibold mb-1">Giá dịch vụ</p>
                                                            <p className="text-xl font-bold text-blue-700">
                                                                {new Intl.NumberFormat('vi-VN', {
                                                                    style: 'currency',
                                                                    currency: 'VND'
                                                                }).format(dv.gia_dich_vu)}
                                                            </p>
                                                        </div>
                                                        <span className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-full ${dv.trang_thai === 'Hoạt động'
                                                            ? 'bg-green-100 text-green-800 border border-green-300'
                                                            : 'bg-red-100 text-red-800 border border-red-300'
                                                            }`}>
                                                            <span className={`w-1.5 h-1.5 rounded-full ${dv.trang_thai === 'Hoạt động' ? 'bg-green-600 animate-pulse' : 'bg-red-600'}`}></span>
                                                            {dv.trang_thai}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="sticky bottom-0 bg-gradient-to-r from-gray-50 to-gray-100 p-6 flex justify-end gap-3 border-t-2 border-gray-200 shadow-2xl">
                            <button
                                onClick={() => setShowDetailModal(false)}
                                className="group px-8 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-xl hover:from-gray-700 hover:to-gray-800 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center gap-2"
                            >
                                <svg className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TatCaChuyenKhoa;
