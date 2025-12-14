import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search, Calendar, Clock, User, Stethoscope, AlertCircle,
    CheckCircle, ArrowLeft, UserCheck, Building2, Activity
} from 'lucide-react';
import { toast } from 'react-toastify';
import axiosClient from '@/api/axiosClient';

interface BenhNhanInfo {
    id: number;
    ma_benh_nhan: string;
    ho_ten: string;
    ngay_sinh: string;
    gioi_tinh: string;
    so_dien_thoai: string;
}

interface LichKhamGoc {
    id: number;
    ma_dat_lich: string;
    ngay_kham: string;
    chuyen_khoa_id: number;
    chuyen_khoa_ten: string;
    bac_si_id: number;
    bac_si_ten: string;
    chan_doan?: string;
}

interface BacSi {
    id: number;
    ho_ten: string;
    hoc_vi: string;
    chuyen_mon: string;
    kinh_nghiem: number;
    gia_kham: number;
    anh_dai_dien?: string;
}

const TaiKhamMaBenhNhan = () => {
    const navigate = useNavigate();

    // State
    const [step, setStep] = useState(1); // 1: Nhập mã, 2: Chọn bác sĩ, 3: Chọn ngày giờ
    const [searching, setSearching] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [maBenhNhan, setMaBenhNhan] = useState('');
    const [benhNhanInfo, setBenhNhanInfo] = useState<BenhNhanInfo | null>(null);
    const [lichKhamGoc, setLichKhamGoc] = useState<LichKhamGoc | null>(null);
    const [danhSachBacSi, setDanhSachBacSi] = useState<BacSi[]>([]);

    const [formData, setFormData] = useState({
        bac_si_id: '',
        ngay_kham: '',
        gio_kham: '',
        ly_do_kham: 'Tái khám',
        ghi_chu: ''
    });

    // Tìm kiếm bệnh nhân theo mã
    const handleSearch = async () => {
        if (!maBenhNhan.trim()) {
            toast.error('Vui lòng nhập mã bệnh nhân hoặc mã đặt lịch');
            return;
        }

        try {
            setSearching(true);

            // Gọi API tìm kiếm bệnh nhân và lịch khám gần nhất
            const response = await axiosClient.get(`/tai-kham/tim-benh-nhan/${maBenhNhan}`);

            if (response.data.success) {
                const { benhNhan, lichKhamGanNhat } = response.data.data;

                setBenhNhanInfo(benhNhan);
                setLichKhamGoc(lichKhamGanNhat);

                // Load danh sách bác sĩ cùng chuyên khoa
                await fetchBacSiCungChuyenKhoa(lichKhamGanNhat.chuyen_khoa_id, lichKhamGanNhat.bac_si_id);

                toast.success('Tìm thấy thông tin bệnh nhân!');
                setStep(2);
            } else {
                toast.error(response.data.message || 'Không tìm thấy thông tin');
            }

        } catch (error: any) {
            console.error('Lỗi tìm kiếm:', error);
            toast.error(error.response?.data?.message || 'Không tìm thấy bệnh nhân với mã này');
        } finally {
            setSearching(false);
        }
    };

    // Load bác sĩ cùng chuyên khoa
    const fetchBacSiCungChuyenKhoa = async (chuyenKhoaId: number, bacSiGoiId: number) => {
        try {
            const response = await axiosClient.get(`/bac-si/chuyen-khoa/${chuyenKhoaId}`);

            if (response.data.success) {
                const bacSiList = response.data.data;

                // Đánh dấu bác sĩ gốc (khám lần trước)
                const bacSiWithLabel = bacSiList.map((bs: BacSi) => ({
                    ...bs,
                    isBacSiGoc: bs.id === bacSiGoiId
                }));

                setDanhSachBacSi(bacSiWithLabel);

                // Mặc định chọn bác sĩ gốc
                setFormData(prev => ({ ...prev, bac_si_id: bacSiGoiId.toString() }));
            }
        } catch (error) {
            console.error('Lỗi load bác sĩ:', error);
            toast.error('Không thể tải danh sách bác sĩ');
        }
    };

    // Submit đặt lịch
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validation
        if (!formData.bac_si_id) {
            toast.error('Vui lòng chọn bác sĩ');
            return;
        }
        if (!formData.ngay_kham) {
            toast.error('Vui lòng chọn ngày khám');
            return;
        }
        if (!formData.gio_kham) {
            toast.error('Vui lòng chọn giờ khám');
            return;
        }

        try {
            setSubmitting(true);

            const payload = {
                benh_nhan_id: benhNhanInfo?.id,
                dat_lich_goc_id: lichKhamGoc?.id,
                bac_si_id: parseInt(formData.bac_si_id),
                chuyen_khoa_id: lichKhamGoc?.chuyen_khoa_id,
                ngay_kham: formData.ngay_kham,
                gio_kham: formData.gio_kham,
                ly_do_kham: formData.ly_do_kham,
                ghi_chu: formData.ghi_chu,
                la_tai_kham: true
            };

            await axiosClient.post('/tai-kham/dat-lich-truc-tiep', payload);

            toast.success('✅ Đặt lịch tái khám thành công! Vui lòng chờ xác nhận.');

            setTimeout(() => {
                navigate('/lich-su-dat-lich');
            }, 1500);

        } catch (error: any) {
            console.error('Lỗi đặt lịch:', error);
            toast.error(error.response?.data?.message || 'Không thể đặt lịch tái khám');
        } finally {
            setSubmitting(false);
        }
    };

    // Generate time slots
    const timeSlots = [
        '07:00', '07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
        '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
    ];

    return (
        <div className="max-w-5xl mx-auto p-6">
            {/* Header */}
            <div className="mb-6">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4"
                >
                    <ArrowLeft size={20} />
                    Quay lại
                </button>
                <h1 className="text-3xl font-bold text-gray-800">Đặt lịch tái khám</h1>
                <p className="text-gray-600 mt-1">Nhập mã bệnh nhân để đặt lịch nhanh</p>
            </div>

            {/* Progress Steps */}
            <div className="mb-8">
                <div className="flex items-center justify-between max-w-3xl mx-auto">
                    {/* Step 1 */}
                    <div className="flex items-center gap-3 flex-1">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                            }`}>
                            {step > 1 ? <CheckCircle size={20} /> : '1'}
                        </div>
                        <span className={`text-sm font-medium ${step >= 1 ? 'text-blue-600' : 'text-gray-500'}`}>
                            Nhập mã BN
                        </span>
                        {step < 3 && <div className="h-0.5 bg-gray-300 flex-1 mx-4"></div>}
                    </div>

                    {/* Step 2 */}
                    <div className="flex items-center gap-3 flex-1">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                            }`}>
                            {step > 2 ? <CheckCircle size={20} /> : '2'}
                        </div>
                        <span className={`text-sm font-medium ${step >= 2 ? 'text-blue-600' : 'text-gray-500'}`}>
                            Chọn bác sĩ
                        </span>
                        {step < 3 && <div className="h-0.5 bg-gray-300 flex-1 mx-4"></div>}
                    </div>

                    {/* Step 3 */}
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                            }`}>
                            3
                        </div>
                        <span className={`text-sm font-medium ${step >= 3 ? 'text-blue-600' : 'text-gray-500'}`}>
                            Chọn ngày giờ
                        </span>
                    </div>
                </div>
            </div>

            {/* STEP 1: Nhập mã bệnh nhân */}
            {step === 1 && (
                <div className="bg-white rounded-xl shadow-lg p-8">
                    <div className="max-w-2xl mx-auto">
                        <div className="text-center mb-8">
                            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="text-blue-600" size={40} />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                Tìm kiếm bệnh nhân
                            </h2>
                            <p className="text-gray-600">
                                Nhập <strong>mã bệnh nhân</strong> hoặc <strong>mã đặt lịch</strong> lần khám trước
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Mã bệnh nhân / Mã đặt lịch <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={maBenhNhan}
                                    onChange={(e) => setMaBenhNhan(e.target.value.toUpperCase())}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                    placeholder="Ví dụ: BN001234 hoặc DL12345678"
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg font-mono"
                                    autoFocus
                                />
                                <p className="text-sm text-gray-500 mt-2 flex items-center gap-2">
                                    <AlertCircle size={16} />
                                    Mã này có thể tìm thấy trên phiếu khám hoặc email xác nhận
                                </p>
                            </div>

                            <button
                                onClick={handleSearch}
                                disabled={searching || !maBenhNhan.trim()}
                                className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all"
                            >
                                {searching ? (
                                    <>
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                        Đang tìm kiếm...
                                    </>
                                ) : (
                                    <>
                                        <Search size={20} />
                                        Tìm kiếm
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Hướng dẫn */}
                        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <h3 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                                <AlertCircle size={18} />
                                Hướng dẫn
                            </h3>
                            <ul className="text-sm text-blue-700 space-y-1 ml-6 list-disc">
                                <li>Mã bệnh nhân có dạng: <code className="bg-blue-100 px-2 py-0.5 rounded">BN******</code></li>
                                <li>Mã đặt lịch có dạng: <code className="bg-blue-100 px-2 py-0.5 rounded">DL********</code></li>
                                <li>Hệ thống sẽ tự động tìm lịch khám gần nhất của bệnh nhân</li>
                                <li>Bác sĩ tái khám bắt buộc cùng chuyên khoa với lần khám trước</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}

            {/* STEP 2: Chọn bác sĩ */}
            {step === 2 && benhNhanInfo && lichKhamGoc && (
                <div className="space-y-6">
                    {/* Thông tin bệnh nhân */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6">
                        <h3 className="font-bold text-green-800 mb-4 flex items-center gap-2">
                            <UserCheck size={24} />
                            Thông tin bệnh nhân
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div>
                                <p className="text-sm text-green-600">Họ tên</p>
                                <p className="font-semibold text-gray-800">{benhNhanInfo.ho_ten}</p>
                            </div>
                            <div>
                                <p className="text-sm text-green-600">Mã BN</p>
                                <p className="font-semibold text-gray-800">{benhNhanInfo.ma_benh_nhan}</p>
                            </div>
                            <div>
                                <p className="text-sm text-green-600">Giới tính</p>
                                <p className="font-semibold text-gray-800">{benhNhanInfo.gioi_tinh}</p>
                            </div>
                            <div>
                                <p className="text-sm text-green-600">SĐT</p>
                                <p className="font-semibold text-gray-800">{benhNhanInfo.so_dien_thoai}</p>
                            </div>
                        </div>
                    </div>

                    {/* Thông tin lịch khám gốc */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6">
                        <h3 className="font-bold text-blue-800 mb-4 flex items-center gap-2">
                            <Activity size={24} />
                            Lần khám trước
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <div>
                                <p className="text-sm text-blue-600">Chuyên khoa</p>
                                <p className="font-semibold text-gray-800">{lichKhamGoc.chuyen_khoa_ten}</p>
                            </div>
                            <div>
                                <p className="text-sm text-blue-600">Bác sĩ khám</p>
                                <p className="font-semibold text-gray-800">{lichKhamGoc.bac_si_ten}</p>
                            </div>
                            <div>
                                <p className="text-sm text-blue-600">Ngày khám</p>
                                <p className="font-semibold text-gray-800">
                                    {new Date(lichKhamGoc.ngay_kham).toLocaleDateString('vi-VN')}
                                </p>
                            </div>
                        </div>
                        {lichKhamGoc.chan_doan && (
                            <div className="mt-4 bg-white rounded-lg p-3">
                                <p className="text-sm text-blue-600">Chẩn đoán</p>
                                <p className="text-gray-800">{lichKhamGoc.chan_doan}</p>
                            </div>
                        )}
                    </div>

                    {/* Chọn bác sĩ */}
                    <div className="bg-white rounded-xl shadow-lg p-6">
                        <h3 className="text-xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                            <Stethoscope className="text-blue-600" size={24} />
                            Chọn bác sĩ khám
                        </h3>
                        <p className="text-sm text-gray-600 mb-6 flex items-center gap-2">
                            <AlertCircle size={16} />
                            Chỉ hiển thị bác sĩ chuyên khoa <strong>{lichKhamGoc.chuyen_khoa_ten}</strong>
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {danhSachBacSi.map((bacSi: any) => (
                                <div
                                    key={bacSi.id}
                                    onClick={() => setFormData({ ...formData, bac_si_id: bacSi.id.toString() })}
                                    className={`border-2 rounded-xl p-4 cursor-pointer transition-all relative ${formData.bac_si_id === bacSi.id.toString()
                                        ? 'border-blue-500 bg-blue-50 shadow-md'
                                        : 'border-gray-200 hover:border-blue-300'
                                        }`}
                                >
                                    {/* Badge bác sĩ gốc */}
                                    {bacSi.isBacSiGoc && (
                                        <div className="absolute top-2 right-2">
                                            <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                                                Khám lần trước
                                            </span>
                                        </div>
                                    )}

                                    <div className="flex items-start gap-4">
                                        <div className="w-16 h-16 bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                                            {bacSi.anh_dai_dien ? (
                                                <img
                                                    src={`http://localhost:5000${bacSi.anh_dai_dien}`}
                                                    alt={bacSi.ho_ten}
                                                    className="w-full h-full rounded-2xl object-cover"
                                                />
                                            ) : (
                                                <User className="text-white" size={32} />
                                            )}
                                        </div>

                                        <div className="flex-1">
                                            <h4 className="font-bold text-gray-800">
                                                {bacSi.hoc_vi} {bacSi.ho_ten}
                                            </h4>
                                            <p className="text-sm text-gray-600 mt-1">{bacSi.chuyen_mon}</p>
                                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                                                <span>KN: {bacSi.kinh_nghiem} năm</span>
                                                <span>•</span>
                                                <span className="font-semibold text-blue-600">
                                                    {bacSi.gia_kham?.toLocaleString('vi-VN')}đ
                                                </span>
                                            </div>
                                        </div>

                                        {formData.bac_si_id === bacSi.id.toString() && (
                                            <CheckCircle className="text-blue-600 flex-shrink-0" size={24} />
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-4 mt-6">
                            <button
                                onClick={() => setStep(1)}
                                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300"
                            >
                                Quay lại
                            </button>
                            <button
                                onClick={() => setStep(3)}
                                disabled={!formData.bac_si_id}
                                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                            >
                                Tiếp tục
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* STEP 3: Chọn ngày giờ */}
            {step === 3 && (
                <div className="bg-white rounded-xl shadow-lg p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <Calendar className="text-blue-600" size={24} />
                        Chọn ngày và giờ khám
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Ngày khám */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Ngày khám <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                value={formData.ngay_kham}
                                onChange={(e) => setFormData({ ...formData, ngay_kham: e.target.value })}
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            />
                        </div>

                        {/* Giờ khám */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Giờ khám <span className="text-red-500">*</span>
                            </label>
                            <select
                                value={formData.gio_kham}
                                onChange={(e) => setFormData({ ...formData, gio_kham: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required
                            >
                                <option value="">-- Chọn giờ khám --</option>
                                {timeSlots.map((time) => (
                                    <option key={time} value={time}>
                                        {time}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Lý do khám */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Lý do khám
                            </label>
                            <input
                                type="text"
                                value={formData.ly_do_kham}
                                onChange={(e) => setFormData({ ...formData, ly_do_kham: e.target.value })}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Tái khám"
                            />
                        </div>

                        {/* Ghi chú */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Ghi chú (tùy chọn)
                            </label>
                            <textarea
                                value={formData.ghi_chu}
                                onChange={(e) => setFormData({ ...formData, ghi_chu: e.target.value })}
                                rows={3}
                                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Thêm ghi chú nếu cần..."
                            />
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-4">
                            <button
                                type="button"
                                onClick={() => setStep(2)}
                                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300"
                            >
                                Quay lại
                            </button>
                            <button
                                type="submit"
                                disabled={submitting}
                                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {submitting ? (
                                    <>
                                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                        Đang xử lý...
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle size={20} />
                                        Xác nhận đặt lịch
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default TaiKhamMaBenhNhan;
