import { useState, useEffect } from 'react';
import { Search, Eye, FileText, User, Calendar, Phone, MapPin, RefreshCw, X } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import taiKhamApi from '../../api/taiKhamApi';

interface BenhNhan {
    id: number;
    ma_benh_nhan: string;
    ho_ten: string;
    ngay_sinh: string;
    gioi_tinh: string;
    so_dien_thoai: string;
    dia_chi: string;
    email?: string;
    cccd?: string; // ✅ Thêm CCCD
    tien_su_benh?: string;
    di_ung_thuoc?: string;
    bao_hiem_y_te?: string; // ✅ Thêm mã BHYT
    nguoi_lien_he_khan_cap?: string; // ✅ Thêm tên người liên hệ
    sdt_lien_he_khan_cap?: string; // ✅ Thêm SĐT người liên hệ
    quan_he_nguoi_lien_he?: string; // ✅ Thêm quan hệ
    so_lan_kham?: number;
    ngay_kham_gan_nhat?: string;
}

interface HoSoBenhAn {
    id: number;
    ma_ho_so: string;
    ngay_kham: string;
    trieu_chung: string;
    chan_doan: string;
    ket_luan: string;
    ghi_chu?: string;
    bac_si_ten: string;
    co_de_xuat_tai_kham?: boolean; // Đánh dấu đã đề xuất tái khám
}

const BenhNhanBacSi = () => {
    const [danhSachBenhNhan, setDanhSachBenhNhan] = useState<BenhNhan[]>([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedBenhNhan, setSelectedBenhNhan] = useState<BenhNhan | null>(null);
    const [hoSoBenhAn, setHoSoBenhAn] = useState<HoSoBenhAn[]>([]);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [loadingHoSo, setLoadingHoSo] = useState(false);

    // States cho modal đề xuất tái khám
    const [showDeXuatModal, setShowDeXuatModal] = useState(false);
    const [selectedHoSo, setSelectedHoSo] = useState<HoSoBenhAn | null>(null);
    const [deXuatForm, setDeXuatForm] = useState({
        ly_do_tai_kham: '',
        chan_doan: '',
        ghi_chu_bac_si: '',
        thoi_gian_khuyen_nghi: '',
        muc_do_khan: 'Trung bình' as 'Thấp' | 'Trung bình' | 'Cao' | 'Khẩn cấp'
    });
    const [submittingDeXuat, setSubmittingDeXuat] = useState(false);

    useEffect(() => {
        fetchDanhSachBenhNhan();
    }, []);

    const fetchDanhSachBenhNhan = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('admin_token'); // ✅ Sửa key
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/bac-si/benh-nhan`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            console.log('📋 Response danh sách bệnh nhân:', response.data);

            if (response.data.success) {
                setDanhSachBenhNhan(response.data.data || []);
                if (response.data.data?.length === 0) {
                    toast.info('Chưa có bệnh nhân nào được khám bởi bác sĩ này');
                }
            }
        } catch (error: any) {
            console.error('❌ Lỗi khi tải danh sách bệnh nhân:', error);
            console.error('❌ Response:', error.response?.data);
            toast.error(error.response?.data?.message || 'Không thể tải danh sách bệnh nhân');
        } finally {
            setLoading(false);
        }
    };

    const fetchHoSoBenhAn = async (benhNhanId: number) => {
        try {
            setLoadingHoSo(true);
            const token = localStorage.getItem('admin_token'); // ✅ Sửa key
            const response = await axios.get(
                `${import.meta.env.VITE_API_URL}/bac-si/benh-nhan/${benhNhanId}/ho-so`,
                {
                    headers: { Authorization: `Bearer ${token}` }
                }
            );

            console.log('📄 Response hồ sơ bệnh án:', response.data);

            if (response.data.success) {
                setHoSoBenhAn(response.data.data || []);
                if (response.data.data?.length === 0) {
                    toast.info('Bệnh nhân chưa có hồ sơ bệnh án');
                }
            }
        } catch (error: any) {
            console.error('❌ Lỗi khi tải hồ sơ bệnh án:', error);
            console.error('❌ Response:', error.response?.data);
            toast.error(error.response?.data?.message || 'Không thể tải hồ sơ bệnh án');
            setHoSoBenhAn([]);
        } finally {
            setLoadingHoSo(false);
        }
    };

    const handleViewDetail = (benhNhan: BenhNhan) => {
        setSelectedBenhNhan(benhNhan);
        setShowDetailModal(true);
        fetchHoSoBenhAn(benhNhan.id);
    };

    const handleOpenDeXuatModal = (hoSo: HoSoBenhAn) => {
        setSelectedHoSo(hoSo);
        setDeXuatForm({
            ly_do_tai_kham: '',
            chan_doan: hoSo.chan_doan, // Auto-fill từ hồ sơ
            ghi_chu_bac_si: '',
            thoi_gian_khuyen_nghi: '',
            muc_do_khan: 'Trung bình'
        });
        setShowDeXuatModal(true);
    };

    const handleSubmitDeXuat = async () => {
        if (!selectedHoSo) return;

        // Validation
        if (!deXuatForm.ly_do_tai_kham.trim()) {
            toast.error('Vui lòng nhập lý do tái khám');
            return;
        }
        if (!deXuatForm.chan_doan.trim()) {
            toast.error('Vui lòng nhập chẩn đoán');
            return;
        }

        try {
            setSubmittingDeXuat(true);
            await taiKhamApi.taoDeXuatTaiKham({
                ho_so_benh_an_id: selectedHoSo.id,
                ly_do_tai_kham: deXuatForm.ly_do_tai_kham,
                chan_doan: deXuatForm.chan_doan,
                ghi_chu_bac_si: deXuatForm.ghi_chu_bac_si,
                thoi_gian_khuyen_nghi: deXuatForm.thoi_gian_khuyen_nghi,
                muc_do_khan: deXuatForm.muc_do_khan
            });

            toast.success('✅ Tạo đề xuất tái khám thành công');

            // Đánh dấu hồ sơ đã có đề xuất
            setHoSoBenhAn(prev => prev.map(hs =>
                hs.id === selectedHoSo.id
                    ? { ...hs, co_de_xuat_tai_kham: true }
                    : hs
            ));

            setShowDeXuatModal(false);
            setSelectedHoSo(null);

            // Reset form
            setDeXuatForm({
                ly_do_tai_kham: '',
                chan_doan: '',
                ghi_chu_bac_si: '',
                thoi_gian_khuyen_nghi: '',
                muc_do_khan: 'Trung bình'
            });

            // Hiển thị thông báo với link đến trang đề xuất
            setTimeout(() => {
                toast.info(
                    <div>
                        Xem chi tiết tại{' '}
                        <a
                            href="/bac-si/de-xuat-tai-kham"
                            className="underline font-bold"
                            onClick={(e) => {
                                e.preventDefault();
                                window.location.href = '/bac-si/de-xuat-tai-kham';
                            }}
                        >
                            Đề xuất tái khám
                        </a>
                    </div>,
                    { autoClose: 5000 }
                );
            }, 500);
        } catch (error: any) {
            console.error('❌ Lỗi tạo đề xuất:', error);
            toast.error(error.response?.data?.message || 'Không thể tạo đề xuất tái khám');
        } finally {
            setSubmittingDeXuat(false);
        }
    };

    const filteredBenhNhan = danhSachBenhNhan.filter(bn =>
        bn.ho_ten.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bn.ma_benh_nhan.toLowerCase().includes(searchTerm.toLowerCase()) ||
        bn.so_dien_thoai.includes(searchTerm)
    );

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN');
    };

    const calculateAge = (dateString: string) => {
        const today = new Date();
        const birthDate = new Date(dateString);
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Danh sách bệnh nhân</h1>
                    <p className="text-gray-600 mt-1">Xem hồ sơ và lịch sử khám bệnh</p>
                </div>
            </div>

            {/* Search */}
            <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder="Tìm kiếm theo tên, mã bệnh nhân hoặc số điện thoại..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Danh sách bệnh nhân */}
            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        <p className="text-gray-600 mt-2">Đang tải dữ liệu...</p>
                    </div>
                ) : filteredBenhNhan.length === 0 ? (
                    <div className="text-center py-12">
                        <User className="mx-auto text-gray-400 mb-3" size={48} />
                        <p className="text-gray-600">Không tìm thấy bệnh nhân nào</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Mã BN
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Họ tên
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Tuổi / Giới tính
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Số điện thoại
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        CCCD
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        BHYT
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Số lần khám
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Khám gần nhất
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Thao tác
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {filteredBenhNhan.map((bn) => (
                                    <tr key={bn.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm font-medium text-gray-900">{bn.ma_benh_nhan}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{bn.ho_ten}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">
                                                {calculateAge(bn.ngay_sinh)} tuổi / {bn.gioi_tinh}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900">{bn.so_dien_thoai}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-700">
                                                {bn.cccd ? `****${bn.cccd.slice(-4)}` : <span className="text-gray-400 italic">Chưa có</span>}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-700">
                                                {bn.bao_hiem_y_te ? (
                                                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
                                                        Có BHYT
                                                    </span>
                                                ) : (
                                                    <span className="text-gray-400 italic">Không có</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                                                {bn.so_lan_kham || 0} lần
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {bn.ngay_kham_gan_nhat ? formatDate(bn.ngay_kham_gan_nhat) : 'Chưa khám'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => handleViewDetail(bn)}
                                                className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-900"
                                            >
                                                <Eye size={16} />
                                                Xem chi tiết
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal chi tiết bệnh nhân */}
            {showDetailModal && selectedBenhNhan && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">Hồ sơ bệnh nhân</h2>
                                    <p className="text-sm text-gray-600 mt-1">Mã BN: {selectedBenhNhan.ma_benh_nhan}</p>
                                </div>
                                <button
                                    onClick={() => {
                                        setShowDetailModal(false);
                                        setSelectedBenhNhan(null);
                                        setHoSoBenhAn([]);
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Thông tin cá nhân */}
                            <div className="bg-blue-50 rounded-lg p-4">
                                <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                    <User size={18} />
                                    Thông tin cá nhân
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <p className="text-sm text-gray-600">Họ tên</p>
                                        <p className="font-medium">{selectedBenhNhan.ho_ten}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Ngày sinh</p>
                                        <p className="font-medium">
                                            {formatDate(selectedBenhNhan.ngay_sinh)} ({calculateAge(selectedBenhNhan.ngay_sinh)} tuổi)
                                        </p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600">Giới tính</p>
                                        <p className="font-medium">{selectedBenhNhan.gioi_tinh}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-600 flex items-center gap-1">
                                            <Phone size={14} />
                                            Số điện thoại
                                        </p>
                                        <p className="font-medium">{selectedBenhNhan.so_dien_thoai}</p>
                                    </div>
                                    {selectedBenhNhan.cccd && (
                                        <div>
                                            <p className="text-sm text-gray-600">Số CCCD</p>
                                            <p className="font-medium text-blue-700">{selectedBenhNhan.cccd}</p>
                                        </div>
                                    )}
                                    {selectedBenhNhan.bao_hiem_y_te && (
                                        <div>
                                            <p className="text-sm text-gray-600">Mã BHYT</p>
                                            <p className="font-medium text-green-700">{selectedBenhNhan.bao_hiem_y_te}</p>
                                        </div>
                                    )}
                                    <div className="col-span-2">
                                        <p className="text-sm text-gray-600 flex items-center gap-1">
                                            <MapPin size={14} />
                                            Địa chỉ
                                        </p>
                                        <p className="font-medium">{selectedBenhNhan.dia_chi}</p>
                                    </div>
                                    {selectedBenhNhan.tien_su_benh && (
                                        <div className="col-span-2">
                                            <p className="text-sm text-gray-600">Tiền sử bệnh</p>
                                            <p className="font-medium text-orange-700">{selectedBenhNhan.tien_su_benh}</p>
                                        </div>
                                    )}
                                    {selectedBenhNhan.di_ung_thuoc && (
                                        <div className="col-span-2">
                                            <p className="text-sm text-gray-600">Dị ứng thuốc</p>
                                            <p className="font-medium text-red-700">{selectedBenhNhan.di_ung_thuoc}</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Thông tin người liên hệ khẩn cấp */}
                            {(selectedBenhNhan.nguoi_lien_he_khan_cap || selectedBenhNhan.sdt_lien_he_khan_cap) && (
                                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                        <Phone size={18} className="text-green-600" />
                                        Thông tin người liên hệ khẩn cấp
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        {selectedBenhNhan.nguoi_lien_he_khan_cap && (
                                            <div>
                                                <p className="text-sm text-gray-600">Họ tên người liên hệ</p>
                                                <p className="font-medium">{selectedBenhNhan.nguoi_lien_he_khan_cap}</p>
                                            </div>
                                        )}
                                        {selectedBenhNhan.sdt_lien_he_khan_cap && (
                                            <div>
                                                <p className="text-sm text-gray-600">Số điện thoại</p>
                                                <p className="font-medium">{selectedBenhNhan.sdt_lien_he_khan_cap}</p>
                                            </div>
                                        )}
                                        {selectedBenhNhan.quan_he_nguoi_lien_he && (
                                            <div className="col-span-2">
                                                <p className="text-sm text-gray-600">Quan hệ với bệnh nhân</p>
                                                <p className="font-medium">{selectedBenhNhan.quan_he_nguoi_lien_he}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Lịch sử khám bệnh */}
                            <div>
                                <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                    <FileText size={18} />
                                    Lịch sử khám bệnh
                                </h3>
                                {loadingHoSo ? (
                                    <div className="text-center py-8">
                                        <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                                        <p className="text-gray-600 mt-2 text-sm">Đang tải hồ sơ...</p>
                                    </div>
                                ) : hoSoBenhAn.length === 0 ? (
                                    <div className="text-center py-12 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg border-2 border-dashed border-gray-300">
                                        <FileText className="mx-auto text-gray-400 mb-3" size={48} />
                                        <p className="text-gray-700 font-medium mb-2">Chưa có hồ sơ bệnh án</p>
                                        <p className="text-sm text-gray-500 mb-4 max-w-md mx-auto">
                                            Bệnh nhân đã có lịch khám nhưng chưa có hồ sơ bệnh án được tạo.<br />
                                            Vui lòng tạo hồ sơ sau khi hoàn thành khám bệnh.
                                        </p>
                                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 max-w-md mx-auto">
                                            <p className="text-xs text-yellow-800">
                                                💡 <strong>Lưu ý:</strong> Chức năng "Đề xuất tái khám" yêu cầu phải có hồ sơ bệnh án.
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {hoSoBenhAn.map((hoSo, index) => (
                                            <div key={`ho-so-${hoSo.id}-${index}`} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2">
                                                            <p className="font-medium text-gray-800">Mã hồ sơ: {hoSo.ma_ho_so}</p>
                                                            {hoSo.co_de_xuat_tai_kham && (
                                                                <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded-full border border-green-300">
                                                                    ✓ Đã đề xuất
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                                                            <Calendar size={14} />
                                                            Ngày khám: {formatDate(hoSo.ngay_kham)}
                                                        </p>
                                                    </div>
                                                    {hoSo.co_de_xuat_tai_kham ? (
                                                        <button
                                                            onClick={() => window.location.href = '/bac-si/de-xuat-tai-kham'}
                                                            className="flex items-center gap-2 px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                                                            title="Xem đề xuất tái khám"
                                                        >
                                                            <Eye size={16} />
                                                            Xem đề xuất
                                                        </button>
                                                    ) : (
                                                        <button
                                                            onClick={() => handleOpenDeXuatModal(hoSo)}
                                                            className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                                                            title="Tạo đề xuất tái khám"
                                                        >
                                                            <RefreshCw size={16} />
                                                            Đề xuất tái khám
                                                        </button>
                                                    )}
                                                </div>
                                                <div className="grid grid-cols-1 gap-2 mt-3 text-sm">
                                                    <div>
                                                        <span className="text-gray-600">Triệu chứng:</span>
                                                        <span className="ml-2 text-gray-800">{hoSo.trieu_chung}</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-gray-600">Chẩn đoán:</span>
                                                        <span className="ml-2 text-gray-800 font-medium">{hoSo.chan_doan}</span>
                                                    </div>
                                                    <div>
                                                        <span className="text-gray-600">Kết luận:</span>
                                                        <span className="ml-2 text-gray-800">{hoSo.ket_luan}</span>
                                                    </div>
                                                    {hoSo.ghi_chu && (
                                                        <div>
                                                            <span className="text-gray-600">Ghi chú:</span>
                                                            <span className="ml-2 text-gray-800">{hoSo.ghi_chu}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Đề xuất tái khám */}
            {showDeXuatModal && selectedHoSo && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                                        <RefreshCw className="text-blue-600" size={24} />
                                        Đề xuất tái khám
                                    </h2>
                                    <p className="text-sm text-gray-600 mt-1">
                                        Hồ sơ: {selectedHoSo.ma_ho_so} - {selectedBenhNhan?.ho_ten}
                                    </p>
                                </div>
                                <button
                                    onClick={() => {
                                        setShowDeXuatModal(false);
                                        setSelectedHoSo(null);
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-4">
                            {/* Thông tin hồ sơ hiện tại */}
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                <h3 className="font-semibold text-blue-900 mb-2">Thông tin lần khám gần nhất</h3>
                                <div className="text-sm space-y-1">
                                    <p><span className="text-gray-600">Ngày khám:</span> <span className="font-medium">{formatDate(selectedHoSo.ngay_kham)}</span></p>
                                    <p><span className="text-gray-600">Chẩn đoán:</span> <span className="font-medium">{selectedHoSo.chan_doan}</span></p>
                                    <p><span className="text-gray-600">Kết luận:</span> <span className="font-medium">{selectedHoSo.ket_luan}</span></p>
                                </div>
                            </div>

                            {/* Form đề xuất */}
                            <div className="space-y-4">
                                {/* Lý do tái khám */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Lý do tái khám <span className="text-red-500">*</span>
                                    </label>
                                    <textarea
                                        value={deXuatForm.ly_do_tai_kham}
                                        onChange={(e) => setDeXuatForm({ ...deXuatForm, ly_do_tai_kham: e.target.value })}
                                        rows={3}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="VD: Kiểm tra kết quả xét nghiệm, theo dõi quá trình điều trị..."
                                    />
                                </div>

                                {/* Chẩn đoán liên quan */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Chẩn đoán liên quan <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={deXuatForm.chan_doan}
                                        onChange={(e) => setDeXuatForm({ ...deXuatForm, chan_doan: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Nhập chẩn đoán..."
                                    />
                                </div>

                                {/* Thời gian khuyến nghị */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Thời gian khuyến nghị
                                    </label>
                                    <select
                                        value={deXuatForm.thoi_gian_khuyen_nghi}
                                        onChange={(e) => setDeXuatForm({ ...deXuatForm, thoi_gian_khuyen_nghi: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        <option value="">Chọn thời gian...</option>
                                        <option value="1 tuần">1 tuần</option>
                                        <option value="2 tuần">2 tuần</option>
                                        <option value="1 tháng">1 tháng</option>
                                        <option value="2 tháng">2 tháng</option>
                                        <option value="3 tháng">3 tháng</option>
                                        <option value="6 tháng">6 tháng</option>
                                    </select>
                                </div>

                                {/* Mức độ khẩn */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Mức độ khẩn <span className="text-red-500">*</span>
                                    </label>
                                    <div className="grid grid-cols-4 gap-2">
                                        {(['Thấp', 'Trung bình', 'Cao', 'Khẩn cấp'] as const).map((level) => (
                                            <button
                                                key={level}
                                                type="button"
                                                onClick={() => setDeXuatForm({ ...deXuatForm, muc_do_khan: level })}
                                                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${deXuatForm.muc_do_khan === level
                                                    ? level === 'Khẩn cấp' ? 'bg-red-600 text-white'
                                                        : level === 'Cao' ? 'bg-orange-600 text-white'
                                                            : level === 'Trung bình' ? 'bg-yellow-600 text-white'
                                                                : 'bg-blue-600 text-white'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                    }`}
                                            >
                                                {level}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Ghi chú bác sĩ */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Ghi chú bác sĩ
                                    </label>
                                    <textarea
                                        value={deXuatForm.ghi_chu_bac_si}
                                        onChange={(e) => setDeXuatForm({ ...deXuatForm, ghi_chu_bac_si: e.target.value })}
                                        rows={3}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        placeholder="Lưu ý, hướng dẫn thêm cho bệnh nhân..."
                                    />
                                </div>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-3 pt-4 border-t">
                                <button
                                    onClick={() => {
                                        setShowDeXuatModal(false);
                                        setSelectedHoSo(null);
                                    }}
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                    disabled={submittingDeXuat}
                                >
                                    Hủy
                                </button>
                                <button
                                    onClick={handleSubmitDeXuat}
                                    disabled={submittingDeXuat}
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {submittingDeXuat ? (
                                        <>
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                                            Đang xử lý...
                                        </>
                                    ) : (
                                        <>
                                            <RefreshCw size={18} />
                                            Tạo đề xuất
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BenhNhanBacSi;
