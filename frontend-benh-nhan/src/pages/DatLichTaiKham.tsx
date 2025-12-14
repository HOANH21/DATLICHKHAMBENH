import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, User, AlertCircle, CheckCircle, ArrowLeft, ChevronLeft, ChevronRight, Check, FileText } from 'lucide-react';
import { toast } from 'react-toastify';
import axiosClient from '@/api/axiosClient';
import appointmentApi, { type KhungGioSlot } from '@/api/appointmentApi';

interface DeXuatDetail {
    id: number;
    ly_do_tai_kham: string;
    chan_doan: string;
    ghi_chu_bac_si?: string;
    thoi_gian_khuyen_nghi?: string;
    muc_do_khan: string;
    chuyen_khoa_id?: number;
    bacSi: {
        id: number;
        ho_ten: string;
        chuyen_khoa: string;
        anh_dai_dien?: string;
    };
    ngay_de_xuat: string;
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

const DatLichTaiKham = () => {
    const { deXuatId } = useParams<{ deXuatId: string }>();
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [deXuat, setDeXuat] = useState<DeXuatDetail | null>(null);
    const [danhSachBacSi, setDanhSachBacSi] = useState<BacSi[]>([]);

    // State mới cho khung giờ
    const [khungGioSlots, setKhungGioSlots] = useState<KhungGioSlot[]>([]);
    const [maxBenhNhan, setMaxBenhNhan] = useState<number>(3);
    const [selectedBacSiId, setSelectedBacSiId] = useState<number | null>(null);
    const [step, setStep] = useState(1);

    const [formData, setFormData] = useState({
        ngay_kham: '',
        gio_kham: '',
        ly_do_kham: '',
        ghi_chu: ''
    });

    useEffect(() => {
        if (deXuatId) {
            fetchDeXuatDetail();
        }
    }, [deXuatId]);

    const fetchDeXuatDetail = async () => {
        try {
            setLoading(true);
            const response = await axiosClient.get(`/tai-kham/de-xuat/${deXuatId}`);
            console.log('📥 Response:', response.data);

            // axiosClient interceptor đã unwrap data, nên response.data chính là object cần dùng
            const data = response.data.data || response.data;

            if (!data || !data.ly_do_tai_kham) {
                console.error('❌ No data returned from API');
                toast.error('Không tìm thấy thông tin đề xuất tái khám');
                navigate('/lich-su-dat-lich');
                return;
            }

            setDeXuat(data);

            // Mặc định chọn bác sĩ đề xuất
            setSelectedBacSiId(data.bacSi.id);

            console.log('🔍 Kiểm tra chuyen_khoa_id:', {
                chuyen_khoa_id: data.chuyen_khoa_id,
                chuyenKhoa: data.chuyenKhoa,
                bacSi: data.bacSi
            });

            // Load danh sách bác sĩ cùng chuyên khoa
            // Lấy chuyen_khoa_id từ nhiều nguồn có thể
            const chuyenKhoaId = data.chuyen_khoa_id || data.chuyenKhoa?.id || data.bacSi?.chuyen_khoa_id;

            console.log('🎯 ChuyenKhoaId được chọn:', chuyenKhoaId);

            if (chuyenKhoaId) {
                await fetchBacSiCungChuyenKhoa(chuyenKhoaId, data.bacSi.id);
            } else {
                console.warn('⚠️ Không tìm thấy chuyen_khoa_id, không thể load danh sách bác sĩ');
                toast.warning('Không tìm thấy thông tin chuyên khoa');
            }

            // Auto-fill lý do khám từ đề xuất
            setFormData(prev => ({
                ...prev,
                ly_do_kham: `Tái khám theo đề xuất: ${data.ly_do_tai_kham}`
            }));
        } catch (error: any) {
            console.error('❌ Error fetching de xuat:', error);
            toast.error(error.response?.data?.message || 'Không thể tải thông tin đề xuất');
            navigate('/lich-su-dat-lich');
        } finally {
            setLoading(false);
        }
    };

    // Load bác sĩ cùng chuyên khoa
    const fetchBacSiCungChuyenKhoa = async (chuyenKhoaId: number, bacSiGoiId: number) => {
        try {
            console.log('🔍 Đang load bác sĩ cho chuyên khoa:', chuyenKhoaId);
            const response = await axiosClient.get(`/bac-si/chuyen-khoa/${chuyenKhoaId}`);
            console.log('📥 Response bác sĩ:', response.data);

            // Kiểm tra nhiều trường hợp response
            const bacSiList = response.data.data || response.data || [];
            console.log('👨‍⚕️ Danh sách bác sĩ:', bacSiList);

            // Đánh dấu bác sĩ gốc (bác sĩ đề xuất)
            const bacSiWithLabel = bacSiList.map((bs: BacSi) => ({
                ...bs,
                isBacSiDeXuat: bs.id === bacSiGoiId
            }));

            console.log('✅ Set danh sách bác sĩ:', bacSiWithLabel.length, 'bác sĩ');
            setDanhSachBacSi(bacSiWithLabel);
        } catch (error) {
            console.error('❌ Lỗi load bác sĩ:', error);
            toast.error('Không thể tải danh sách bác sĩ');
            // Set empty array để không bị loading mãi
            setDanhSachBacSi([]);
        }
    };

    const handleNext = () => {
        if (step === 1 && !selectedBacSiId) {
            toast.error('Vui lòng chọn bác sĩ khám');
            return;
        }
        if (step === 2 && (!formData.ngay_kham || !formData.gio_kham)) {
            toast.error('Vui lòng chọn ngày và giờ khám');
            return;
        }
        setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const handleSubmit = async () => {
        // ===== VALIDATION BƯỚC 1: Kiểm tra đầy đủ thông tin =====
        if (!selectedBacSiId) {
            toast.error('Vui lòng chọn bác sĩ khám');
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

        // ===== VALIDATION BƯỚC 2: KIỂM TRA CHẶT CHẼ NGÀY GIỜ =====
        const selectedDate = new Date(formData.ngay_kham);
        selectedDate.setHours(0, 0, 0, 0);

        const now = new Date();
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // 2.1: Không được chọn ngày quá khứ
        if (selectedDate < today) {
            toast.error('❌ Không thể đặt lịch cho ngày đã qua!');
            return;
        }

        // 2.2: Kiểm tra ngày khám có đáp ứng khuyến nghị từ bác sĩ không
        if (deXuat?.ngay_de_xuat && deXuat?.thoi_gian_khuyen_nghi) {
            const deXuatDate = new Date(deXuat.ngay_de_xuat);
            deXuatDate.setHours(0, 0, 0, 0);

            const khuyenNghi = deXuat.thoi_gian_khuyen_nghi.toLowerCase();
            let daysToAdd = 0;

            if (khuyenNghi.includes('tuần')) {
                const weeks = parseInt(khuyenNghi.match(/\d+/)?.[0] || '1');
                daysToAdd = weeks * 7;
            } else if (khuyenNghi.includes('tháng')) {
                const months = parseInt(khuyenNghi.match(/\d+/)?.[0] || '1');
                daysToAdd = months * 30;
            } else if (khuyenNghi.includes('ngày')) {
                daysToAdd = parseInt(khuyenNghi.match(/\d+/)?.[0] || '1');
            }

            const minRecommendedDate = new Date(deXuatDate);
            minRecommendedDate.setDate(deXuatDate.getDate() + daysToAdd);
            minRecommendedDate.setHours(0, 0, 0, 0);

            if (selectedDate < minRecommendedDate) {
                toast.error(
                    `❌ Bác sĩ khuyến nghị bạn nên tái khám sau ${deXuat.thoi_gian_khuyen_nghi} (từ ${minRecommendedDate.toLocaleDateString('vi-VN')} trở đi) để đảm bảo hiệu quả điều trị!`,
                    { autoClose: 5000 }
                );
                return;
            }
        }

        // 2.3: Nếu chọn hôm nay, kiểm tra giờ khám
        if (selectedDate.getTime() === today.getTime()) {
            const [selectedHour, selectedMinute] = formData.gio_kham.split(':').map(Number);
            const selectedTotalMinutes = selectedHour * 60 + selectedMinute;
            const currentTotalMinutes = now.getHours() * 60 + now.getMinutes();

            // Phải đặt trước ít nhất 30 phút
            if (selectedTotalMinutes <= currentTotalMinutes + 30) {
                toast.error('❌ Giờ khám phải sau thời điểm hiện tại ít nhất 30 phút!');
                return;
            }
        }

        // 2.4: Kiểm tra giờ khám có nằm trong danh sách cho phép không
        if (!timeSlots.includes(formData.gio_kham)) {
            toast.error('❌ Giờ khám không hợp lệ!');
            return;
        }

        try {
            setSubmitting(true);

            await axiosClient.post(`/tai-kham/benh-nhan/dat-lich/${deXuatId}`, {
                bac_si_id: selectedBacSiId,
                ngay_kham: formData.ngay_kham,
                gio_kham: formData.gio_kham,
                ly_do_kham: formData.ly_do_kham,
                ghi_chu: formData.ghi_chu
            });

            toast.success('✅ Đặt lịch tái khám thành công! Vui lòng chờ lễ tân xác nhận.');

            setTimeout(() => {
                navigate('/lich-su-dat-lich');
            }, 1500);

        } catch (error: any) {
            console.error('❌ Lỗi đặt lịch tái khám:', error);

            // Xử lý error message từ backend
            let errorMessage = 'Không thể đặt lịch tái khám. Vui lòng thử lại.';

            if (error.response?.data?.message) {
                errorMessage = error.response.data.message;
            } else if (error.response?.data?.error) {
                errorMessage = error.response.data.error;
            } else if (error.message) {
                errorMessage = error.message;
            }

            // Hiển thị toast error với thời gian dài hơn
            toast.error(errorMessage, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });

            // Nếu là lỗi khung giờ đầy, refresh lại slots
            if (errorMessage.includes('đầy') || errorMessage.includes('đã đặt')) {
                const tempDate = formData.ngay_kham;
                setFormData({ ...formData, ngay_kham: '', gio_kham: '' });
                setTimeout(() => {
                    setFormData({ ...formData, ngay_kham: tempDate, gio_kham: '' });
                }, 100);
            }
        } finally {
            setSubmitting(false);
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN');
    };

    const getMucDoKhanColor = (mucDo: string) => {
        switch (mucDo) {
            case 'Khẩn cấp':
                return 'bg-red-100 text-red-800 border-red-300';
            case 'Cao':
                return 'bg-orange-100 text-orange-800 border-orange-300';
            case 'Trung bình':
                return 'bg-yellow-100 text-yellow-800 border-yellow-300';
            default:
                return 'bg-blue-100 text-blue-800 border-blue-300';
        }
    };

    // Generate time slots
    const timeSlots = [
        '07:00', '07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
        '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
    ];

    // ==================== LOGIC XỬ LÝ NGÀY GIỜ CHẶT CHẼ ====================
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTotalMinutes = currentHour * 60 + currentMinute;

    // Xác định ngày hôm nay (00:00:00)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayString = today.toISOString().split('T')[0];

    // Xác định ngày mai
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowString = tomorrow.toISOString().split('T')[0];

    // Giờ khám cuối cùng trong ngày
    const lastTimeSlot = timeSlots[timeSlots.length - 1]; // '16:30'
    const [lastHour, lastMinute] = lastTimeSlot.split(':').map(Number);
    const lastSlotTotalMinutes = lastHour * 60 + lastMinute;

    // ===== LOGIC CHẶT CHẼ: Xác định ngày tối thiểu có thể đặt =====
    // Bước 1: Tính ngày tối thiểu dựa trên thời gian khuyến nghị từ bác sĩ
    let recommendedMinDate = new Date(today);

    if (deXuat?.ngay_de_xuat && deXuat?.thoi_gian_khuyen_nghi) {
        const deXuatDate = new Date(deXuat.ngay_de_xuat);
        deXuatDate.setHours(0, 0, 0, 0);

        const khuyenNghi = deXuat.thoi_gian_khuyen_nghi.toLowerCase();
        let daysToAdd = 0;

        // Parse thời gian khuyến nghị
        if (khuyenNghi.includes('tuần')) {
            const weeks = parseInt(khuyenNghi.match(/\d+/)?.[0] || '1');
            daysToAdd = weeks * 7;
        } else if (khuyenNghi.includes('tháng')) {
            const months = parseInt(khuyenNghi.match(/\d+/)?.[0] || '1');
            daysToAdd = months * 30; // Ước tính 1 tháng = 30 ngày
        } else if (khuyenNghi.includes('ngày')) {
            daysToAdd = parseInt(khuyenNghi.match(/\d+/)?.[0] || '1');
        }

        // Tính ngày tối thiểu theo khuyến nghị
        recommendedMinDate = new Date(deXuatDate);
        recommendedMinDate.setDate(deXuatDate.getDate() + daysToAdd);
        recommendedMinDate.setHours(0, 0, 0, 0);
    }

    // Bước 2: Kiểm tra giờ hiện tại
    // Nếu hiện tại > giờ khám cuối cùng + 30 phút, BẮT BUỘC chuyển sang ngày mai
    const canBookToday = currentTotalMinutes < (lastSlotTotalMinutes - 30);
    const systemMinDate = canBookToday ? today : tomorrow;

    // Bước 3: Chọn ngày lớn nhất giữa khuyến nghị bác sĩ và giới hạn hệ thống
    const minDateObj = recommendedMinDate > systemMinDate ? recommendedMinDate : systemMinDate;
    const minDateString = minDateObj.toISOString().split('T')[0];

    // Kiểm tra xem ngày được chọn có phải hôm nay không
    const isToday = formData.ngay_kham === todayString;

    // ===== USEEFFECT: Fetch khung giờ khả dụng =====
    useEffect(() => {
        const fetchAvailableSlots = async () => {
            if (!selectedBacSiId || !formData.ngay_kham) {
                setKhungGioSlots([]);
                return;
            }

            try {
                setLoadingSlots(true);
                const response = await appointmentApi.layKhungGioKhaDung(
                    selectedBacSiId,
                    formData.ngay_kham
                );

                if (response.success && response.data) {
                    setKhungGioSlots(response.data.khung_gio);
                    setMaxBenhNhan(response.data.max_benh_nhan_moi_khung_gio);
                }
            } catch (error) {
                console.error('❌ Lỗi tải khung giờ:', error);
                setKhungGioSlots([]);
            } finally {
                setLoadingSlots(false);
            }
        };

        fetchAvailableSlots();
    }, [selectedBacSiId, formData.ngay_kham]);

    // ===== HÀM LỌC GIỜ KHÁM KHẢ DỤNG (Kết hợp thời gian thực + API) =====
    const getAvailableTimeSlots = () => {
        // Fallback nếu không có data từ API
        if (khungGioSlots.length === 0) {
            if (!isToday) return timeSlots;
            return timeSlots.filter(timeSlot => {
                const [hours, minutes] = timeSlot.split(':').map(Number);
                const slotTotalMinutes = hours * 60 + minutes;
                return slotTotalMinutes > currentTotalMinutes + 30;
            });
        }

        // Kết hợp validation thời gian + slot còn chỗ
        let slots = khungGioSlots.filter(slot => slot.kha_dung);

        if (isToday) {
            slots = slots.filter(slot => {
                const [hours, minutes] = slot.gio_kham.split(':').map(Number);
                const slotTotalMinutes = hours * 60 + minutes;
                return slotTotalMinutes > currentTotalMinutes + 30;
            });
        }

        return slots.map(s => s.gio_kham);
    };

    const getSlotInfo = (gioKham: string): KhungGioSlot | null => {
        return khungGioSlots.find(slot => slot.gio_kham === gioKham) || null;
    };

    const availableTimeSlots = getAvailableTimeSlots();

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (!deXuat) {
        return (
            <div className="max-w-4xl mx-auto p-6">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <AlertCircle className="mx-auto text-red-600 mb-4" size={48} />
                    <p className="text-red-800">Không tìm thấy thông tin đề xuất tái khám</p>
                </div>
            </div>
        );
    }

    const selectedBacSi = danhSachBacSi.find(bs => bs.id === selectedBacSiId);

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            <div className="max-w-6xl mx-auto p-6 space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between animate-fadeIn">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            Đặt Lịch Tái Khám
                        </h1>
                        <p className="text-gray-600 mt-2 text-lg flex items-center gap-2">
                            <FileText size={18} className="text-blue-500" />
                            Theo đề xuất từ bác sĩ
                        </p>
                    </div>
                    <button
                        onClick={() => navigate('/lich-su-dat-lich')}
                        className="group flex items-center gap-2 px-6 py-3 bg-white text-gray-700 rounded-2xl hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-500 hover:text-white transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1"
                    >
                        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
                        <span className="hidden sm:inline font-medium">Quay lại</span>
                    </button>
                </div>                {/* Progress Steps */}
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 backdrop-blur-sm animate-fadeIn">
                    <div className="flex items-center justify-between max-w-3xl mx-auto">
                        {[
                            { num: 1, label: 'Chọn bác sĩ', icon: User },
                            { num: 2, label: 'Chọn lịch', icon: Calendar },
                            { num: 3, label: 'Xác nhận', icon: Check }
                        ].map((s, i) => (
                            <div key={s.num} className="flex items-center flex-1">
                                <div className="flex flex-col items-center flex-1">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-semibold transition-all duration-500 transform ${step >= s.num
                                        ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-[0_8px_25px_rgba(79,70,229,0.4)] scale-110'
                                        : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                                        }`}>
                                        {step > s.num ? (
                                            <CheckCircle size={24} className="animate-bounce-once" />
                                        ) : (
                                            <s.icon size={22} />
                                        )}
                                    </div>
                                    <span className={`text-sm mt-3 font-semibold text-center transition-all duration-300 ${step >= s.num ? 'text-gray-800' : 'text-gray-400'
                                        }`}>
                                        {s.label}
                                    </span>
                                </div>
                                {i < 2 && (
                                    <div className={`h-1.5 flex-1 mx-3 transition-all duration-500 rounded-full relative overflow-hidden ${step > s.num ? 'bg-gradient-to-r from-blue-500 to-indigo-600' : 'bg-gray-200'
                                        }`}>
                                        {step > s.num && (
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-50 animate-shimmer" />
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Thông tin đề xuất */}
                <div className="relative overflow-hidden bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-3xl p-8 shadow-2xl transform hover:scale-[1.02] transition-all duration-500 animate-fadeIn">
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24 blur-3xl"></div>

                    <div className="relative z-10">
                        <div className="flex items-start gap-4 mb-6">
                            <div className="w-20 h-20 bg-white bg-opacity-20 backdrop-blur-lg rounded-2xl flex items-center justify-center flex-shrink-0 shadow-2xl border border-white border-opacity-30">
                                {deXuat.bacSi.anh_dai_dien ? (
                                    <img
                                        src={`http://localhost:5000${deXuat.bacSi.anh_dai_dien}`}
                                        alt={deXuat.bacSi.ho_ten}
                                        className="w-full h-full rounded-2xl object-cover"
                                    />
                                ) : (
                                    <User className="text-white" size={40} />
                                )}
                            </div>
                            <div className="flex-1">
                                <h2 className="text-2xl font-bold text-white mb-1">{deXuat.bacSi.ho_ten}</h2>
                                <p className="text-blue-100 text-lg flex items-center gap-2">
                                    <FileText size={18} />
                                    {deXuat.bacSi.chuyen_khoa}
                                </p>
                            </div>
                            <span className={`px-4 py-2 rounded-2xl text-sm font-bold border-2 backdrop-blur-md ${getMucDoKhanColor(deXuat.muc_do_khan)} shadow-lg`}>
                                {deXuat.muc_do_khan}
                            </span>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-20 hover:bg-opacity-25 transition-all duration-300">
                                <p className="text-blue-100 mb-2 flex items-center gap-2 text-sm font-medium">
                                    <Calendar size={16} />
                                    Ngày đề xuất
                                </p>
                                <p className="font-bold text-white text-lg">{formatDate(deXuat.ngay_de_xuat)}</p>
                            </div>

                            <div className="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-20 hover:bg-opacity-25 transition-all duration-300">
                                <p className="text-blue-100 mb-2 flex items-center gap-2 text-sm font-medium">
                                    <AlertCircle size={16} />
                                    Lý do tái khám
                                </p>
                                <p className="font-bold text-white text-lg">{deXuat.ly_do_tai_kham}</p>
                            </div>

                            <div className="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-20 hover:bg-opacity-25 transition-all duration-300">
                                <p className="text-blue-100 mb-2 flex items-center gap-2 text-sm font-medium">
                                    <FileText size={16} />
                                    Chẩn đoán
                                </p>
                                <p className="font-semibold text-white">{deXuat.chan_doan}</p>
                            </div>

                            {deXuat.thoi_gian_khuyen_nghi && (
                                <div className="bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-20 hover:bg-opacity-25 transition-all duration-300">
                                    <p className="text-blue-100 mb-2 flex items-center gap-2 text-sm font-medium">
                                        <Clock size={16} />
                                        Thời gian khuyến nghị
                                    </p>
                                    <p className="font-bold text-white text-lg">{deXuat.thoi_gian_khuyen_nghi}</p>
                                </div>
                            )}
                        </div>

                        {deXuat.ghi_chu_bac_si && (
                            <div className="mt-4 bg-white bg-opacity-15 backdrop-blur-md rounded-2xl p-5 border border-white border-opacity-20">
                                <p className="text-blue-100 mb-2 flex items-center gap-2 text-sm font-medium">
                                    <FileText size={16} />
                                    Ghi chú từ bác sĩ
                                </p>
                                <p className="text-white leading-relaxed">{deXuat.ghi_chu_bac_si}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* BƯỚC 1: Chọn bác sĩ khám */}
                {step === 1 && (
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 space-y-6 backdrop-blur-sm animate-slideInUp">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                                <div className="bg-gradient-to-br from-green-400 to-emerald-500 p-3 rounded-2xl shadow-lg">
                                    <User className="text-white" size={28} />
                                </div>
                                Chọn Bác Sĩ Khám
                            </h2>
                            <p className="text-gray-500 ml-14">Lựa chọn bác sĩ phù hợp với nhu cầu của bạn</p>

                            <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-xl p-4 flex items-start gap-3 shadow-sm">
                                <AlertCircle size={22} className="text-blue-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <p className="text-sm text-gray-700 font-medium">
                                        Chỉ hiển thị bác sĩ chuyên khoa <span className="font-bold text-blue-700">{deXuat.bacSi.chuyen_khoa}</span>
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">Bạn có thể chọn bác sĩ khác cùng chuyên khoa hoặc giữ bác sĩ được đề xuất</p>
                                </div>
                            </div>

                            {danhSachBacSi.length === 0 ? (
                                <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl mt-6">
                                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto mb-4"></div>
                                    <p className="text-gray-600 font-medium">Đang tải danh sách bác sĩ...</p>
                                    <p className="text-gray-400 text-sm mt-2">Vui lòng đợi trong giây lát</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
                                    {danhSachBacSi.map((bacSi: any) => (
                                        <button
                                            key={bacSi.id}
                                            type="button"
                                            onClick={() => setSelectedBacSiId(bacSi.id)}
                                            className={`group relative border-2 rounded-3xl p-6 cursor-pointer transition-all duration-300 text-left hover:-translate-y-2 ${selectedBacSiId === bacSi.id
                                                ? 'border-green-500 bg-gradient-to-br from-green-50 to-emerald-50 shadow-[0_12px_40px_rgba(34,197,94,0.25)]'
                                                : 'border-gray-200 hover:border-green-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.1)] bg-white'
                                                }`}
                                        >
                                            {/* Badge bác sĩ đề xuất */}
                                            {bacSi.isBacSiDeXuat && (
                                                <div className="absolute -top-3 -right-3 z-10">
                                                    <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-1 animate-pulse-slow">
                                                        <CheckCircle size={14} />
                                                        Bác sĩ đề xuất
                                                    </span>
                                                </div>
                                            )}

                                            <div className="flex items-start gap-4">
                                                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg transition-all duration-300 overflow-hidden ${selectedBacSiId === bacSi.id
                                                    ? 'ring-4 ring-green-200'
                                                    : 'group-hover:scale-110'
                                                    }`}>
                                                    {bacSi.anh_dai_dien ? (
                                                        <img
                                                            src={`http://localhost:5000${bacSi.anh_dai_dien}`}
                                                            alt={bacSi.ho_ten}
                                                            className="w-full h-full object-cover rounded-2xl"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center">
                                                            <User className="text-white" size={36} />
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <h4 className="font-bold text-gray-800 text-lg mb-1 truncate">
                                                        {bacSi.hoc_vi} {bacSi.ho_ten}
                                                    </h4>
                                                    <p className="text-sm text-gray-600 mb-3 line-clamp-1">{bacSi.chuyen_mon}</p>
                                                    <div className="flex items-center gap-3 text-xs">
                                                        <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full font-medium">
                                                            {bacSi.kinh_nghiem} năm KN
                                                        </span>
                                                        <span className="font-bold text-green-600 flex items-center gap-1">
                                                            <span className="text-lg">{bacSi.gia_kham?.toLocaleString('vi-VN')}</span>
                                                            <span className="text-xs">đ</span>
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex-shrink-0">
                                                    {selectedBacSiId === bacSi.id ? (
                                                        <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg animate-bounce-once">
                                                            <CheckCircle className="text-white" size={24} />
                                                        </div>
                                                    ) : (
                                                        <div className="w-10 h-10 border-2 border-gray-300 rounded-full group-hover:border-green-400 transition-colors duration-300"></div>
                                                    )}
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* BƯỚC 2: Chọn ngày và giờ khám */}
                {step === 2 && (
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 space-y-8 backdrop-blur-sm animate-slideInUp">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                                <div className="bg-gradient-to-br from-orange-400 to-amber-500 p-3 rounded-2xl shadow-lg">
                                    <Calendar className="text-white" size={28} />
                                </div>
                                Chọn Ngày & Giờ Khám
                            </h2>
                            <p className="text-gray-500 ml-14">Lựa chọn thời gian phù hợp với lịch trình của bạn</p>
                        </div>

                        {/* Thông báo động dựa trên thời gian khuyến nghị và thời gian thực */}
                        {deXuat?.thoi_gian_khuyen_nghi && recommendedMinDate > systemMinDate && (
                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-300 rounded-2xl p-5 flex items-start gap-4 shadow-lg animate-pulse-gentle">
                                <div className="bg-blue-100 p-3 rounded-xl">
                                    <Clock size={28} className="text-blue-600 flex-shrink-0" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-blue-700 text-xl mb-2">
                                        📋 Khuyến nghị từ bác sĩ
                                    </p>
                                    <p className="text-gray-700 leading-relaxed">
                                        Bác sĩ khuyến nghị bạn nên tái khám sau <strong className="text-blue-600">{deXuat.thoi_gian_khuyen_nghi}</strong> kể từ ngày đề xuất ({new Date(deXuat.ngay_de_xuat).toLocaleDateString('vi-VN')}).
                                        <br />
                                        <strong className="text-indigo-700">➜ Vui lòng chọn ngày từ {minDateObj.toLocaleDateString('vi-VN')} trở đi</strong> để đảm bảo hiệu quả điều trị.
                                    </p>
                                </div>
                            </div>
                        )}

                        {!canBookToday && !(deXuat?.thoi_gian_khuyen_nghi && recommendedMinDate > systemMinDate) && (
                            <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300 rounded-2xl p-5 flex items-start gap-4 shadow-lg">
                                <div className="bg-red-100 p-3 rounded-xl">
                                    <Clock size={28} className="text-red-600 flex-shrink-0" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-red-700 text-xl mb-2">
                                        ⚠️ Đã quá giờ đặt lịch hôm nay
                                    </p>
                                    <p className="text-gray-700 leading-relaxed">
                                        Hiện tại là <strong className="text-red-600">{now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</strong>.
                                        Bạn chỉ có thể đặt lịch từ <strong className="text-blue-600">{minDateObj.toLocaleDateString('vi-VN')}</strong> trở đi.
                                    </p>
                                </div>
                            </div>
                        )}

                        {canBookToday && isToday && availableTimeSlots.length < timeSlots.length && (
                            <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-yellow-400 rounded-2xl p-5 flex items-start gap-4">
                                <div className="bg-yellow-100 p-3 rounded-xl">
                                    <Clock size={28} className="text-yellow-700 flex-shrink-0" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-bold text-yellow-800 text-lg mb-2">
                                        ⏰ Một số khung giờ đã qua
                                    </p>
                                    <p className="text-gray-700">
                                        Hiện tại là <strong className="text-yellow-700">{now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</strong>.
                                        Chỉ hiển thị các khung giờ còn khả dụng.
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Ngày khám */}
                            <div className="space-y-3">
                                <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                    <Calendar size={18} className="text-orange-500" />
                                    Ngày Khám
                                    <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="date"
                                    value={formData.ngay_kham}
                                    onChange={(e) => setFormData({ ...formData, ngay_kham: e.target.value, gio_kham: '' })}
                                    min={minDateString}
                                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300 hover:border-gray-300 font-medium"
                                />
                                <p className="text-xs text-gray-600 flex items-center gap-2">
                                    <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
                                    <strong>Ngày tối thiểu:</strong> {minDateObj.toLocaleDateString('vi-VN')}
                                    {canBookToday ? ' (Hôm nay)' : ' (Ngày mai)'}
                                </p>
                            </div>

                            {/* Giờ khám */}
                            <div className="space-y-3">
                                <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                    <Clock size={18} className="text-orange-500" />
                                    Giờ Khám
                                    <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={formData.gio_kham}
                                    onChange={(e) => setFormData({ ...formData, gio_kham: e.target.value })}
                                    className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300 hover:border-gray-300 font-medium appearance-none bg-white cursor-pointer"
                                >
                                    <option value="">-- Chọn giờ --</option>
                                    {availableTimeSlots.length > 0 ? (
                                        availableTimeSlots.map((time) => (
                                            <option key={time} value={time}>
                                                {time}
                                            </option>
                                        ))
                                    ) : (
                                        <option disabled>Không còn giờ khám khả dụng</option>
                                    )}
                                </select>
                            </div>
                        </div>

                        {/* Grid giờ khám */}
                        {formData.ngay_kham && (
                            availableTimeSlots.length > 0 ? (
                                <div className="space-y-4 animate-fadeIn">
                                    <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                        <Clock size={18} className="text-blue-500" />
                                        Hoặc chọn giờ khám từ lịch dưới đây:
                                    </label>
                                    <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                                        {availableTimeSlots.map((gio) => (
                                            <button
                                                key={gio}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, gio_kham: gio })}
                                                className={`group relative p-4 rounded-2xl border-2 font-bold transition-all duration-300 hover:scale-105 ${formData.gio_kham === gio
                                                    ? 'border-blue-500 bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-[0_8px_25px_rgba(59,130,246,0.4)] scale-105'
                                                    : 'border-gray-200 hover:border-blue-300 text-gray-700 bg-white hover:bg-blue-50'
                                                    }`}
                                            >
                                                <Clock size={16} className={`inline mr-2 ${formData.gio_kham === gio ? 'text-white' : 'text-blue-500'}`} />
                                                {gio}
                                                {formData.gio_kham === gio && (
                                                    <CheckCircle size={16} className="absolute top-1 right-1 text-white animate-bounce-once" />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                                        <p className="text-sm text-blue-800 font-medium flex items-center gap-2">
                                            <Check size={16} className="text-green-600" />
                                            Hiển thị <strong className="text-blue-600">{availableTimeSlots.length}/{timeSlots.length}</strong> khung giờ khả dụng
                                        </p>
                                        {isToday && (
                                            <p className="text-xs text-gray-600 mt-2">
                                                ⏱️ Các giờ đã qua hoặc quá gần đã được ẩn
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-10 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl border-2 border-red-200">
                                    <div className="bg-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Clock size={40} className="text-red-600" />
                                    </div>
                                    <p className="text-red-700 font-bold text-xl mb-2">
                                        ⏰ Đã hết giờ khám cho hôm nay
                                    </p>
                                    <p className="text-gray-600 mb-4 px-4">
                                        Giờ hiện tại ({now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}) đã quá muộn để đặt lịch hôm nay.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFormData({ ...formData, ngay_kham: tomorrowString, gio_kham: '' });
                                        }}
                                        className="mt-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 font-semibold"
                                    >
                                        📅 Chọn ngày mai ({tomorrow.toLocaleDateString('vi-VN')})
                                    </button>
                                </div>
                            )
                        )}

                        {/* Lý do khám */}
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                <FileText size={18} className="text-purple-500" />
                                Lý Do Khám
                            </label>
                            <textarea
                                value={formData.ly_do_kham}
                                onChange={(e) => setFormData({ ...formData, ly_do_kham: e.target.value })}
                                rows={3}
                                className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-100 focus:border-purple-500 transition-all duration-300 hover:border-gray-300 resize-none"
                                placeholder="Nhập lý do khám..."
                            />
                        </div>

                        {/* Ghi chú */}
                        <div className="space-y-3">
                            <label className="flex items-center gap-2 text-sm font-bold text-gray-700">
                                <FileText size={18} className="text-gray-500" />
                                Ghi Chú Thêm
                                <span className="text-xs text-gray-400 font-normal">(Tùy chọn)</span>
                            </label>
                            <textarea
                                value={formData.ghi_chu}
                                onChange={(e) => setFormData({ ...formData, ghi_chu: e.target.value })}
                                rows={2}
                                className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-gray-100 focus:border-gray-400 transition-all duration-300 hover:border-gray-300 resize-none"
                                placeholder="Ghi chú về triệu chứng, yêu cầu đặc biệt..."
                            />
                        </div>
                    </div>
                )}

                {/* BƯỚC 3: Xác nhận thông tin */}
                {step === 3 && (
                    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 space-y-6 backdrop-blur-sm animate-slideInUp">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                                <div className="bg-gradient-to-br from-green-400 to-emerald-500 p-3 rounded-2xl shadow-lg">
                                    <CheckCircle className="text-white" size={28} />
                                </div>
                                Xác Nhận Thông Tin Đặt Lịch
                            </h2>
                            <p className="text-gray-500 ml-14">Kiểm tra kỹ thông tin trước khi xác nhận</p>
                        </div>

                        <div className="space-y-5">
                            {/* Bác sĩ */}
                            {selectedBacSi && (
                                <div className="relative overflow-hidden p-6 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 rounded-3xl border-2 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-green-200 opacity-20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                                    <h3 className="font-bold text-gray-800 mb-4 text-lg flex items-center gap-2">
                                        <User size={20} className="text-green-600" />
                                        Bác Sĩ Khám
                                    </h3>
                                    <div className="relative z-10 flex items-center gap-5">
                                        <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg overflow-hidden ring-4 ring-white">
                                            {selectedBacSi.anh_dai_dien ? (
                                                <img
                                                    src={`http://localhost:5000${selectedBacSi.anh_dai_dien}`}
                                                    alt={selectedBacSi.ho_ten}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                                                    <User size={32} className="text-white" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-bold text-gray-800 text-xl mb-1">
                                                {selectedBacSi.hoc_vi} {selectedBacSi.ho_ten}
                                            </p>
                                            <p className="text-sm text-gray-600 mb-2">{selectedBacSi.chuyen_mon}</p>
                                            <div className="flex items-center gap-3">
                                                <span className="px-3 py-1 bg-white rounded-full text-xs font-semibold text-gray-700 shadow-sm">
                                                    {selectedBacSi.kinh_nghiem} năm kinh nghiệm
                                                </span>
                                                <span className="font-bold text-green-600">
                                                    {selectedBacSi.gia_kham?.toLocaleString('vi-VN')}đ
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Lịch khám */}
                            <div className="p-6 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 rounded-3xl border-2 border-orange-200 shadow-lg hover:shadow-xl transition-all duration-300">
                                <h3 className="font-bold text-gray-800 mb-4 text-lg flex items-center gap-2">
                                    <Calendar size={20} className="text-orange-600" />
                                    Lịch Khám
                                </h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <Calendar size={22} className="text-white" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Ngày khám</p>
                                            <p className="font-bold text-gray-800 text-lg">
                                                {new Date(formData.ngay_kham).toLocaleDateString('vi-VN', {
                                                    weekday: 'long',
                                                    year: 'numeric',
                                                    month: 'long',
                                                    day: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                                        <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <Clock size={22} className="text-white" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 mb-1">Giờ khám</p>
                                            <p className="font-bold text-gray-800 text-2xl">{formData.gio_kham}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Lý do khám */}
                            {formData.ly_do_kham && (
                                <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl border-2 border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300">
                                    <h3 className="font-bold text-gray-800 mb-3 text-lg flex items-center gap-2">
                                        <FileText size={20} className="text-purple-600" />
                                        Lý Do Khám
                                    </h3>
                                    <p className="text-gray-700 leading-relaxed bg-white p-4 rounded-2xl">{formData.ly_do_kham}</p>
                                </div>
                            )}

                            {/* Ghi chú */}
                            {formData.ghi_chu && (
                                <div className="p-6 bg-gradient-to-br from-gray-50 to-slate-50 rounded-3xl border-2 border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300">
                                    <h3 className="font-bold text-gray-800 mb-3 text-lg flex items-center gap-2">
                                        <FileText size={20} className="text-gray-600" />
                                        Ghi Chú
                                    </h3>
                                    <p className="text-gray-700 leading-relaxed bg-white p-4 rounded-2xl">{formData.ghi_chu}</p>
                                </div>
                            )}

                            {/* Lưu ý */}
                            <div className="relative overflow-hidden p-6 bg-gradient-to-br from-amber-50 to-yellow-100 rounded-3xl border-2 border-amber-300 shadow-lg">
                                <div className="absolute top-0 right-0 w-40 h-40 bg-yellow-200 opacity-30 rounded-full -mr-20 -mt-20 blur-3xl"></div>
                                <div className="relative z-10">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                                            <AlertCircle size={22} className="text-white" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-bold text-amber-900 mb-2 text-lg">Lưu Ý Quan Trọng</p>
                                            <ul className="text-sm text-amber-800 space-y-2 leading-relaxed">
                                                <li className="flex items-start gap-2">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 flex-shrink-0"></span>
                                                    <span>Lịch khám sẽ cần được lễ tân xác nhận trước khi chính thức</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 flex-shrink-0"></span>
                                                    <span>Bạn sẽ nhận được thông báo qua email/SMS khi lịch được duyệt</span>
                                                </li>
                                                <li className="flex items-start gap-2">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 flex-shrink-0"></span>
                                                    <span>Vui lòng đến trước giờ hẹn 15 phút để làm thủ tục</span>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between items-center bg-white rounded-3xl shadow-xl border border-gray-100 p-6 backdrop-blur-sm">
                    <button
                        onClick={handleBack}
                        disabled={step === 1}
                        className={`group flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 transform ${step === 1
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-gray-600 to-gray-700 text-white hover:from-gray-700 hover:to-gray-800 hover:shadow-xl hover:-translate-y-1'
                            }`}
                    >
                        <ChevronLeft size={20} className={step !== 1 ? 'group-hover:-translate-x-1 transition-transform duration-300' : ''} />
                        Quay lại
                    </button>

                    {step < 3 ? (
                        <button
                            onClick={handleNext}
                            className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl font-semibold hover:from-blue-600 hover:to-indigo-700 hover:shadow-[0_12px_30px_rgba(79,70,229,0.4)] transition-all duration-300 transform hover:-translate-y-1"
                        >
                            Tiếp theo
                            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            disabled={submitting}
                            className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-semibold hover:from-green-600 hover:to-emerald-700 hover:shadow-[0_12px_30px_rgba(34,197,94,0.4)] transition-all duration-300 transform hover:-translate-y-1 disabled:bg-gray-300 disabled:shadow-none disabled:translate-y-0 disabled:cursor-not-allowed"
                        >
                            {submitting ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                    Đang xử lý...
                                </>
                            ) : (
                                <>
                                    Xác nhận đặt lịch
                                    <Check size={20} className="group-hover:scale-110 transition-transform duration-300" />
                                </>
                            )}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DatLichTaiKham;
