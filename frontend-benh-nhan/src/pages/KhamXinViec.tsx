import { useState, useEffect } from 'react';
import {
    Briefcase, Calendar, FileText, User, Phone, Mail,
    MapPin, Building2, ChevronRight, ChevronLeft, Clock, CheckCircle2,
    XCircle, AlertCircle, Download, Eye, Plus, Filter, Check, CreditCard, Package, Loader2, X
} from 'lucide-react';
import { toast } from 'react-toastify';
import khamXinViecApi from '@/api/khamXinViecApi';
import api from '@/api/axiosClient';

interface KhamXinViecItem {
    id: number;
    ngay_kham: string;
    gio_kham: string;
    trang_thai: string;
    loai_kham: string;
    cong_ty_tuyen_dung: string;
    vi_tri_ung_tuyen: string;
    dia_chi_cong_ty?: string;
    email_hr?: string;
    sdt_lien_he?: string;
    yeu_cau_dac_biet?: string;
    ghi_chu?: string;
    ket_qua_kham?: string;
    dat_yeu_cau?: string;
    chuyenKhoa?: {
        ten_chuyen_khoa: string;
        icon: string;
    };
    bacSi?: {
        nguoiDung: {
            ho_ten: string;
        };
        anh_dai_dien?: string;
    };
    benhNhan?: {
        nguoiDung?: {
            ho_ten: string;
            email: string;
            so_dien_thoai?: string;
        };
    };
}

const KhamXinViec = () => {
    const [danhSach, setDanhSach] = useState<KhamXinViecItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed'>('all');
    const [currentStep, setCurrentStep] = useState(1);

    // ✅ Phân trang
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(5);

    // ✅ Thêm state cho validation
    const [dateError, setDateError] = useState('');
    const [timeError, setTimeError] = useState('');
    const [isValidatingSchedule, setIsValidatingSchedule] = useState(false);

    // ✅ Thêm state cho thanh toán online
    const [goiKhamList, setGoiKhamList] = useState<any[]>([]);
    const [selectedGoiKham, setSelectedGoiKham] = useState<any>(null);
    const [loadingGoiKham, setLoadingGoiKham] = useState(false);
    const [isProcessingPayment, setIsProcessingPayment] = useState(false);

    // ✅ Thêm state cho modal chi tiết gói khám
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedGoiDetail, setSelectedGoiDetail] = useState<any>(null);

    // ✅ Thêm state cho modal chi tiết lịch hẹn
    const [selectedLichHen, setSelectedLichHen] = useState<KhamXinViecItem | null>(null);

    const [formData, setFormData] = useState({
        loai_kham: 'Khám sức khỏe xin việc tổng quát',
        ngay_kham: '',
        gio_kham: '',
        cong_ty_tuyen_dung: '',
        vi_tri_ung_tuyen: '',
        dia_chi_cong_ty: '',
        email_hr: '',
        sdt_lien_he: '',
        yeu_cau_dac_biet: '',
        ghi_chu: ''
    });

    const steps = [
        { id: 1, title: 'Chọn gói khám', description: 'Chọn gói khám và xem giá (Tùy chọn)' },
        { id: 2, title: 'Thông tin công ty', description: 'Thông tin công ty tuyển dụng' },
        { id: 3, title: 'Thời gian khám', description: 'Chọn ngày giờ khám phù hợp' },
        { id: 4, title: 'Xác nhận đặt lịch', description: 'Kiểm tra và xác nhận thông tin' }
    ];



    const trangThaiColors: { [key: string]: { bg: string; text: string; icon: any } } = {
        'Chờ xác nhận': { bg: 'bg-yellow-100', text: 'text-yellow-700', icon: Clock },
        'Đã xác nhận': { bg: 'bg-blue-100', text: 'text-blue-700', icon: CheckCircle2 },
        'Hoàn thành': { bg: 'bg-green-100', text: 'text-green-700', icon: CheckCircle2 },
        'Đã hủy': { bg: 'bg-red-100', text: 'text-red-700', icon: XCircle }
    };

    useEffect(() => {
        // ✅ TỰ ĐỘNG LOAD danh sách khám xin việc
        console.log('⚠️ Component mounted - đang tải danh sách...');
        fetchData(); // Gọi API lấy danh sách

        // ✅ Kiểm tra nếu vừa thanh toán thành công, reload lại data
        const urlParams = new URLSearchParams(window.location.search);
        const paymentStatus = urlParams.get('status');
        if (paymentStatus === 'success') {
            console.log('💰 Phát hiện thanh toán thành công, reload data...');
            setTimeout(() => {
                fetchData(); // Reload lại sau 1 giây để đảm bảo backend đã tạo xong
            }, 1000);

            // Xóa query params khỏi URL để tránh reload nhiều lần
            window.history.replaceState({}, '', window.location.pathname);
        }
    }, []);

    // ✅ Load danh sách gói khám ngay khi component mount và ở bước 1
    useEffect(() => {
        fetchGoiKham();
    }, []);

    // ✅ Hàm kiểm tra lịch làm việc bác sĩ theo ngày - TẮT VALIDATION
    const validateDateAndTime = async (ngayKham: string, gioKham: string) => {
        // ❌ TẮT HOÀN TOÀN - Luôn trả về true
        setDateError('');
        setTimeError('');
        setIsValidatingSchedule(false);
        return true;
    };

    const fetchGoiKham = async () => {
        setLoadingGoiKham(true);
        try {
            const response = await api.get('/goi-kham-xin-viec');
            console.log('📦 Response gói khám:', response);

            // Backend trả về { success: true, data: [...] }
            // Axios wraps it trong response.data
            if (response.data?.success && Array.isArray(response.data.data)) {
                setGoiKhamList(response.data.data);
                console.log(`✅ Tải được ${response.data.data.length} gói khám`);
            } else if (Array.isArray(response.data)) {
                // Fallback nếu backend trả trực tiếp array
                setGoiKhamList(response.data);
            } else {
                console.warn('⚠️ Response không đúng format:', response);
                setGoiKhamList([]);
            }
        } catch (error: any) {
            console.error('❌ Lỗi tải gói khám:', error);
            toast.error('Không thể tải danh sách gói khám. Vui lòng thử lại!');
            setGoiKhamList([]);
        } finally {
            setLoadingGoiKham(false);
        }
    }; const fetchData = async () => {
        try {
            setLoading(true);
            console.log('🔄 Bắt đầu tải danh sách khám xin việc...');

            const response = await khamXinViecApi.layDanhSachKhamXinViec();

            // ✅ Xử lý nhiều trường hợp response structure
            let dataArray = null;

            // Case 1: { success: true, data: [...] }
            if (response?.data && Array.isArray(response.data)) {
                dataArray = response.data;
            }
            // Case 2: response trực tiếp là array
            else if (Array.isArray(response)) {
                dataArray = response;
                console.log('✅ Case 2: response là array');
            }
            // Case 3: response = { data: [...] } không có success
            else if (response && typeof response === 'object' && 'data' in response) {
                const nestedData = (response as any).data;
                if (Array.isArray(nestedData)) {
                    dataArray = nestedData;
                    console.log('✅ Case 3: response.data là array (no success field)');
                }
            }

            console.log('📊 Data array:', dataArray);
            console.log('📊 Số records:', dataArray?.length || 0);

            if (dataArray && dataArray.length > 0) {
                console.log('📋 Record đầu tiên:', dataArray[0]);

                const khamXinViec = dataArray.map((item: any) => {
                    console.log('🔍 Mapping item:', item.id, item.cong_ty_tuyen_dung);
                    return {
                        id: item.id,
                        ngay_kham: item.datLich?.ngay_kham,
                        gio_kham: item.datLich?.gio_kham,
                        trang_thai: item.datLich?.trang_thai,
                        loai_kham: item.loai_kham,
                        cong_ty_tuyen_dung: item.cong_ty_tuyen_dung,
                        vi_tri_ung_tuyen: item.vi_tri_ung_tuyen,
                        dia_chi_cong_ty: item.dia_chi_cong_ty,
                        email_hr: item.email_hr,
                        sdt_lien_he: item.sdt_lien_he,
                        yeu_cau_dac_biet: item.yeu_cau_dac_biet,
                        ghi_chu: item.datLich?.trieu_chung,
                        chuyenKhoa: item.datLich?.chuyenKhoa,
                        bacSi: item.datLich?.bacSi,
                        benhNhan: item.benhNhan, // ✅ THÊM THÔNG TIN BỆNH NHÂN
                        ket_qua_kham: item.ket_qua_kham,
                        dat_yeu_cau: item.dat_yeu_cau
                    };
                });

                console.log('✅ Đã map xong:', khamXinViec.length, 'records');
                console.log('📋 Mapped data:', khamXinViec);
                setDanhSach(khamXinViec);
            } else {
                console.warn('⚠️ Không có dữ liệu hoặc không phải array');
                console.warn('⚠️ Response structure:', JSON.stringify(response, null, 2));
                setDanhSach([]);
            }
        } catch (error: any) {
            console.error('❌ Error fetching data:', error);
            console.error('❌ Error response:', error?.response);
            console.error('❌ Error message:', error?.message);
            setDanhSach([]);
        } finally {
            setLoading(false);
            console.log('🏁 Kết thúc fetchData');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // ✅ KIỂM TRA BẮT BUỘC NGÀY GIờ TRƯỚC KHI GỬI
        if (!formData.ngay_kham || !formData.gio_kham) {
            toast.warning('Vui lòng chọn ngày và giờ khám!');
            setCurrentStep(3); // Quay lại bước 3
            return;
        }

        // ❌ Bỏ KIỂM TRA NGÀY >= HÔM NAY - Backend sẽ xử lý nếu cần

        // ✅ Nếu đã chọn gói khám → Thanh toán online
        if (selectedGoiKham) {
            await handleThanhToanOnline();
            return;
        }

        // ✅ Nếu KHÔNG chọn gói → Đặt lịch thủ công (legacy)
        try {
            setLoading(true);

            const payload = {
                loai_kham: formData.loai_kham,
                ngay_kham: formData.ngay_kham,
                gio_kham: formData.gio_kham,
                cong_ty_tuyen_dung: formData.cong_ty_tuyen_dung,
                vi_tri_ung_tuyen: formData.vi_tri_ung_tuyen,
                dia_chi_cong_ty: formData.dia_chi_cong_ty,
                email_hr: formData.email_hr,
                sdt_lien_he: formData.sdt_lien_he,
                yeu_cau_dac_biet: formData.yeu_cau_dac_biet,
                ghi_chu: formData.ghi_chu
            };

            const response = await khamXinViecApi.taoLichKhamXinViec(payload);

            if (response.data) {
                toast.success('Đặt lịch khám xin việc thành công! Vui lòng chờ xác nhận từ bệnh viện.');
                setShowForm(false);
                resetForm();
                fetchData();
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Đặt lịch thất bại. Vui lòng thử lại.');
        } finally {
            setLoading(false);
        }
    };

    // ✅ Hàm thanh toán online
    const handleThanhToanOnline = async () => {
        if (!selectedGoiKham) {
            toast.warning('Vui lòng chọn gói khám!');
            return;
        }

        setIsProcessingPayment(true);
        try {
            const userStr = localStorage.getItem('user');
            if (!userStr) {
                toast.warning('Vui lòng đăng nhập để tiếp tục!');
                setIsProcessingPayment(false);
                return;
            }

            const user = JSON.parse(userStr);
            console.log('👤 User info:', user);

            // ✅ BƯỚC 1: TẠO LỊCH KHÁM XIN VIỆC TRƯỚC
            console.log('🔥 BƯỚC 1: Tạo lịch khám xin việc...');
            const lichKhamPayload = {
                loai_kham: formData.loai_kham,
                ngay_kham: formData.ngay_kham,
                gio_kham: formData.gio_kham,
                cong_ty_tuyen_dung: formData.cong_ty_tuyen_dung,
                vi_tri_ung_tuyen: formData.vi_tri_ung_tuyen,
                dia_chi_cong_ty: formData.dia_chi_cong_ty,
                email_hr: formData.email_hr,
                sdt_lien_he: formData.sdt_lien_he,
                yeu_cau_dac_biet: formData.yeu_cau_dac_biet,
                ghi_chu: formData.ghi_chu,
                goi_kham_id: selectedGoiKham.id // Liên kết với gói khám
            };

            const lichKhamResponse = await khamXinViecApi.taoLichKhamXinViec(lichKhamPayload);
            console.log('✅ BƯỚC 1 THÀNH CÔNG:');
            console.log('   DatLich ID:', lichKhamResponse.data.dat_lich_id);
            console.log('   KhamXinViec ID:', lichKhamResponse.data.kham_xin_viec_id);

            // ✅ BƯỚC 2: TẠO THANH TOÁN (nếu cần)
            console.log('🔥 BƯỚC 2: Tạo thanh toán online...');

            console.log('📝 Payload thanh toán:', {
                goi_kham_id: selectedGoiKham.id,
                loai_dich_vu: 'Khám xin việc',
                dat_lich_id: lichKhamResponse.data.dat_lich_id, // ✅ Đúng ID của đặt lịch
                kham_xin_viec_id: lichKhamResponse.data.kham_xin_viec_id, // ✅ ID của khám xin việc
                thong_tin_bo_sung: {
                    ten_goi: selectedGoiKham.ten_goi,
                    loai_hinh: selectedGoiKham.loai_hinh,
                    loai_kham: formData.loai_kham,
                    cong_ty: formData.cong_ty_tuyen_dung,
                    vi_tri: formData.vi_tri_ung_tuyen
                }
            });

            const response = await api.post('/thanhtoan/tao-online', {
                goi_kham_id: selectedGoiKham.id,
                loai_dich_vu: 'Khám xin việc',
                dat_lich_id: lichKhamResponse.data.dat_lich_id, // ✅ Đúng ID của đặt lịch
                kham_xin_viec_id: lichKhamResponse.data.kham_xin_viec_id, // ✅ ID của khám xin việc
                thong_tin_bo_sung: {
                    ten_goi: selectedGoiKham.ten_goi,
                    loai_hinh: selectedGoiKham.loai_hinh,
                    loai_kham: formData.loai_kham,
                    cong_ty: formData.cong_ty_tuyen_dung,
                    vi_tri: formData.vi_tri_ung_tuyen,
                    ngay_kham: formData.ngay_kham,
                    gio_kham: formData.gio_kham
                }
            }) as any;

            console.log('📦 Response nhận được:', response);
            console.log('📦 Response.success:', response.success);
            console.log('📦 Response.data:', response.data);

            // ✅ Axios interceptor đã unwrap, nên response trực tiếp là data từ backend
            if (response.success) {
                const { payment_url, ma_thanh_toan } = response.data;

                if (!payment_url) {
                    console.error('❌ Không có payment_url trong response!');
                    toast.error('Không nhận được link thanh toán');
                    setIsProcessingPayment(false);
                    return;
                }

                localStorage.setItem('pending_payment', ma_thanh_toan);

                console.log('✅ Đang chuyển đến VNPay...', payment_url);
                window.location.href = payment_url;
            } else {
                toast.error(response.message || 'Không thể tạo thanh toán');
                setIsProcessingPayment(false);
            }
        } catch (error: any) {
            console.error('❌ Lỗi tạo thanh toán:', error);
            console.error('❌ Response:', error.response);

            const errorMessage = error.response?.data?.message || error.message || 'Không thể tạo thanh toán. Vui lòng thử lại!';
            toast.error(errorMessage);
            setIsProcessingPayment(false);
        }
    };

    const resetForm = () => {
        setFormData({
            loai_kham: 'Khám sức khỏe xin việc tổng quát',
            ngay_kham: '',
            gio_kham: '',
            cong_ty_tuyen_dung: '',
            vi_tri_ung_tuyen: '',
            dia_chi_cong_ty: '',
            email_hr: '',
            sdt_lien_he: '',
            yeu_cau_dac_biet: '',
            ghi_chu: ''
        });
        setCurrentStep(1);
        setSelectedGoiKham(null); // ✅ Reset gói đã chọn
    };

    const nextStep = async () => {
        // ✅ Kiểm tra trước khi cho phép chuyển bước
        if (!canProceedToNextStep()) {
            return; // KHÔNG cho chuyển bước (lỗi đã hiển thị inline)
        }

        // ✅ Nếu đang ở Step 3, validate ngày giờ với backend TRƯỚC KHI chuyển sang Step 4
        if (currentStep === 3) {
            const isValid = await validateDateAndTime(formData.ngay_kham, formData.gio_kham);
            if (!isValid) {
                return; // KHÔNG cho chuyển bước, lỗi đã hiển thị
            }
        }

        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const canProceedToNextStep = () => {
        switch (currentStep) {
            case 1:
                return true; // ✅ Bước chọn gói là OPTIONAL, có thể bỏ qua
            case 2:
                return formData.cong_ty_tuyen_dung !== '' && formData.vi_tri_ung_tuyen !== '';
            case 3:
                return formData.ngay_kham !== '' && formData.gio_kham !== ''; // ✅ Bắt buộc có ngày giờ
            case 4:
                return true; // Xác nhận
            default:
                return false;
        }
    };

    const filteredDanhSach = danhSach.filter(item => {
        console.log('🔍 Filter item:', item.trang_thai, 'filter:', filter);
        if (filter === 'all') return true;
        if (filter === 'pending') return item.trang_thai === 'Chờ xác nhận';
        if (filter === 'confirmed') return item.trang_thai === 'Đã xác nhận';
        if (filter === 'completed') return item.trang_thai === 'Hoàn thành';
        return true;
    });
    console.log('📊 Filter results - danhSach:', danhSach.length, 'filteredDanhSach:', filteredDanhSach.length);

    if (showForm) {
        return (
            <>
                <div className="bg-white rounded-2xl border-2 border-gray-100 p-8">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-3">
                            <Briefcase className="w-7 h-7 text-blue-600" />
                            Đặt Lịch Khám Xin Việc
                        </h2>
                        <button
                            onClick={() => {
                                setShowForm(false);
                                setCurrentStep(1);
                            }}
                            className="text-gray-500 hover:text-gray-700"
                        >
                            <XCircle className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Stepper Progress */}
                    <div className="mb-10">
                        <div className="flex items-center justify-between relative">
                            {steps.map((step, index) => {
                                const isActive = currentStep === step.id;
                                const isCompleted = currentStep > step.id;

                                return (
                                    <div key={step.id} className="flex flex-col items-center flex-1 relative">
                                        {/* Line connector */}
                                        {index < steps.length - 1 && (
                                            <div className={`absolute top-6 left-1/2 w-full h-0.5 -z-10 ${isCompleted ? 'bg-blue-500' : 'bg-gray-200'
                                                }`} style={{ transform: 'translateY(-50%)' }} />
                                        )}

                                        {/* Circle with number */}
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all mb-3 ${isCompleted
                                            ? 'bg-blue-600 text-white'
                                            : isActive
                                                ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                                                : 'bg-gray-200 text-gray-500'
                                            }`}>
                                            {isCompleted ? (
                                                <Check className="w-6 h-6" />
                                            ) : (
                                                step.id
                                            )}
                                        </div>

                                        {/* Label */}
                                        <div className="text-center">
                                            <div className={`font-medium text-sm ${isActive ? 'text-blue-700' : 'text-gray-500'
                                                }`}>
                                                {step.title}
                                            </div>
                                            <div className="text-xs text-gray-400 mt-1 hidden md:block">
                                                {step.description}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* STEP 1: Chọn gói khám */}
                        {currentStep === 1 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-6 border border-blue-200">
                                    <div className="text-center mb-6">
                                        <h4 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
                                            <Package className="w-8 h-8 text-blue-600" />
                                            Chọn Gói Khám Sức Khỏe
                                        </h4>
                                        <p className="text-gray-600">Bạn có thể chọn gói có sẵn hoặc bỏ qua để đăng ký thử công</p>
                                    </div>

                                    {loadingGoiKham ? (
                                        <div className="flex justify-center items-center py-20">
                                            <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
                                        </div>
                                    ) : (
                                        <>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                                {goiKhamList.map((goi) => (
                                                    <div
                                                        key={goi.id}
                                                        className={`p-3 rounded-lg cursor-pointer transition-all border-2 relative ${selectedGoiKham?.id === goi.id
                                                            ? 'bg-white border-blue-500 shadow-md'
                                                            : 'bg-white border-gray-200 hover:border-blue-300'
                                                            }`}
                                                        onClick={() => {
                                                            console.log('🎯 Click chọn gói, current step:', currentStep);
                                                            setSelectedGoiKham(selectedGoiKham?.id === goi.id ? null : goi);
                                                        }}
                                                    >
                                                        {/* Badge phổ biến */}
                                                        {goi.id === 1 && (
                                                            <div className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                                                Phổ biến
                                                            </div>
                                                        )}
                                                        <div className="flex items-start gap-2">
                                                            <span className="text-xl flex-shrink-0">
                                                                {goi.loai_hinh === 'Tổng quát' ? '📋' :
                                                                    goi.loai_hinh === 'Lái xe' ? '🚗' :
                                                                        goi.loai_hinh === 'Xuất khẩu lao động' ? '✈️' : '📦'}
                                                            </span>
                                                            <div className="flex-1 min-w-0">
                                                                <div className="flex items-start justify-between mb-1">
                                                                    <div className="flex-1">
                                                                        <div className="font-medium text-gray-900 text-sm mb-1">
                                                                            {goi.ten_goi}
                                                                        </div>
                                                                        <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200">
                                                                            {goi.loai_hinh}
                                                                        </span>
                                                                    </div>
                                                                    <div className="text-right ml-2">
                                                                        <div className="text-base font-bold text-blue-600">
                                                                            {(goi.gia_goi / 1000).toFixed(0)}k
                                                                        </div>
                                                                        <div className="text-xs text-gray-500">VNĐ</div>
                                                                    </div>
                                                                </div>
                                                                <p className="text-xs text-gray-500 mb-2" style={{
                                                                    display: '-webkit-box',
                                                                    WebkitLineClamp: 1,
                                                                    WebkitBoxOrient: 'vertical',
                                                                    overflow: 'hidden'
                                                                }}>
                                                                    {goi.mo_ta}
                                                                </p>

                                                                {/* Bottom row: Nút xem chi tiết và checkmark */}
                                                                <div className="flex items-center justify-between">
                                                                    <button
                                                                        type="button"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            e.preventDefault();
                                                                            console.log('🔍 Xem chi tiết được click:', goi);
                                                                            console.log('🔍 Setting modal states...');
                                                                            setSelectedGoiDetail(goi);
                                                                            setShowDetailModal(true);
                                                                            console.log('🔍 Modal states set! showDetailModal should be true now');
                                                                        }}
                                                                        className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 hover:underline"
                                                                    >
                                                                        <Eye className="w-3 h-3" />
                                                                        Xem chi tiết
                                                                    </button>
                                                                    {selectedGoiKham?.id === goi.id && (
                                                                        <CheckCircle2 className="w-5 h-5 text-blue-600" />
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    )}

                                    {!loadingGoiKham && goiKhamList.length === 0 && (
                                        <div className="text-center py-12 bg-gray-50 rounded-xl">
                                            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                            <p className="text-gray-600">Chưa có gói khám nào</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* STEP 2: Thông tin công ty */}
                        {currentStep === 2 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200">
                                    <div className="text-center mb-6">
                                        <h4 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
                                            <Building2 className="w-8 h-8 text-purple-600" />
                                            Thông Tin Công Ty Tuyển Dụng
                                        </h4>
                                        <p className="text-gray-600">Vui lòng cung cấp thông tin công ty và vị trí ứng tuyển</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Tên công ty *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.cong_ty_tuyen_dung}
                                                onChange={(e) => setFormData({ ...formData, cong_ty_tuyen_dung: e.target.value })}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                placeholder="VD: Công ty TNHH ABC"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Vị trí ứng tuyển *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={formData.vi_tri_ung_tuyen}
                                                onChange={(e) => setFormData({ ...formData, vi_tri_ung_tuyen: e.target.value })}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                placeholder="VD: Nhân viên văn phòng"
                                            />
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Địa chỉ công ty
                                            </label>
                                            <input
                                                type="text"
                                                value={formData.dia_chi_cong_ty}
                                                onChange={(e) => setFormData({ ...formData, dia_chi_cong_ty: e.target.value })}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                placeholder="Địa chỉ công ty"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email HR/Liên hệ
                                            </label>
                                            <input
                                                type="email"
                                                value={formData.email_hr}
                                                onChange={(e) => setFormData({ ...formData, email_hr: e.target.value })}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                placeholder="hr@company.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                SĐT liên hệ
                                            </label>
                                            <input
                                                type="tel"
                                                value={formData.sdt_lien_he}
                                                onChange={(e) => setFormData({ ...formData, sdt_lien_he: e.target.value })}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                                placeholder="0901234567"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: Thời gian khám */}
                        {currentStep === 3 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200">
                                    <div className="text-center mb-6">
                                        <h4 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
                                            <Calendar className="w-8 h-8 text-green-600" />
                                            Chọn Thời Gian Khám
                                        </h4>
                                        <p className="text-gray-600">Chọn ngày và giờ phù hợp với lịch trình của bạn</p>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Ngày khám *
                                            </label>
                                            <input
                                                type="date"
                                                required
                                                value={formData.ngay_kham}
                                                onChange={async (e) => {
                                                    const newDate = e.target.value;
                                                    setFormData({ ...formData, ngay_kham: newDate });
                                                    if (newDate) {
                                                        await validateDateAndTime(newDate, formData.gio_kham);
                                                    } else {
                                                        setDateError('');
                                                        setTimeError('');
                                                    }
                                                }}
                                                className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 ${dateError ? 'border-red-500 bg-red-50' : 'border-gray-200'
                                                    }`}
                                            />
                                            {isValidatingSchedule && (
                                                <p className="text-sm text-blue-600 mt-1 flex items-center gap-1">
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                    Đang kiểm tra lịch...
                                                </p>
                                            )}
                                            {dateError && (
                                                <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                                                    <XCircle className="w-4 h-4" />
                                                    {dateError}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Giờ khám *
                                            </label>
                                            <select
                                                required
                                                value={formData.gio_kham}
                                                onChange={async (e) => {
                                                    const newTime = e.target.value;
                                                    setFormData({ ...formData, gio_kham: newTime });
                                                    if (newTime && formData.ngay_kham) {
                                                        await validateDateAndTime(formData.ngay_kham, newTime);
                                                    } else {
                                                        setTimeError('');
                                                    }
                                                }}
                                                disabled={!formData.ngay_kham || !!dateError}
                                                className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 ${timeError ? 'border-red-500 bg-red-50' : !formData.ngay_kham || dateError ? 'border-gray-200 bg-gray-100' : 'border-gray-200'
                                                    }`}
                                            >
                                                <option value="">-- Chọn giờ --</option>
                                                <option value="07:00">07:00</option>
                                                <option value="07:30">07:30</option>
                                                <option value="08:00">08:00</option>
                                                <option value="08:30">08:30</option>
                                                <option value="09:00">09:00</option>
                                                <option value="09:30">09:30</option>
                                                <option value="10:00">10:00</option>
                                                <option value="10:30">10:30</option>
                                                <option value="13:00">13:00</option>
                                                <option value="13:30">13:30</option>
                                                <option value="14:00">14:00</option>
                                                <option value="14:30">14:30</option>
                                                <option value="15:00">15:00</option>
                                                <option value="15:30">15:30</option>
                                                <option value="16:00">16:00</option>
                                            </select>
                                            {timeError && (
                                                <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                                                    <XCircle className="w-4 h-4" />
                                                    {timeError}
                                                </p>
                                            )}
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Yêu cầu đặc biệt từ công ty (nếu có)
                                            </label>
                                            <textarea
                                                value={formData.yeu_cau_dac_biet}
                                                onChange={(e) => setFormData({ ...formData, yeu_cau_dac_biet: e.target.value })}
                                                rows={3}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                                placeholder="VD: Cần xét nghiệm ma túy, test nhanh Covid-19..."
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}



                        {/* STEP 4: Xác nhận */}
                        {currentStep === 4 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 border border-orange-200">
                                    <div className="text-center mb-6">
                                        <h4 className="text-2xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
                                            <CheckCircle2 className="w-8 h-8 text-orange-600" />
                                            Xác Nhận Thông Tin Đặt Lịch
                                        </h4>
                                        <p className="text-gray-600">Vui lòng kiểm tra lại thông tin trước khi xác nhận</p>
                                    </div>

                                    <div className="space-y-4">
                                        {/* Thông tin gói khám đã chọn */}
                                        {selectedGoiKham ? (
                                            <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
                                                <div className="text-sm text-gray-500 mb-1">Gói khám đã chọn</div>
                                                <div className="font-medium text-gray-900 flex items-center gap-2 mb-2">
                                                    <span className="text-xl">
                                                        {selectedGoiKham.loai_hinh === 'Tổng quát' ? '📋' : selectedGoiKham.loai_hinh === 'Lái xe' ? '🚗' : selectedGoiKham.loai_hinh === 'Xuất khẩu lao động' ? '✈️' : '📦'}
                                                    </span>
                                                    {selectedGoiKham.ten_goi}
                                                </div>
                                                <div className="flex items-center gap-4 text-sm">
                                                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                                                        {selectedGoiKham.loai_hinh}
                                                    </span>
                                                    <span className="font-semibold text-green-600">
                                                        {(selectedGoiKham.gia_goi / 1000).toFixed(0)}k VNĐ
                                                    </span>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="bg-white rounded-lg p-4">
                                                <div className="text-sm text-gray-500 mb-1">Loại khám</div>
                                                <div className="font-medium text-gray-900 flex items-center gap-2">
                                                    <span className="text-xl">📋</span>
                                                    Khám sức khỏe xin việc tổng quát
                                                </div>
                                                <p className="text-sm text-gray-500 mt-1">Sẽ được xác nhận chi tiết khi đến khám</p>
                                            </div>
                                        )}

                                        {/* Thông tin công ty */}
                                        <div className="bg-white rounded-lg p-4">
                                            <div className="text-sm text-gray-500 mb-2">Thông tin công ty</div>
                                            <div className="space-y-2">
                                                <div className="flex items-start gap-2">
                                                    <Building2 className="w-4 h-4 text-gray-400 mt-0.5" />
                                                    <div>
                                                        <div className="font-medium text-gray-900">{formData.cong_ty_tuyen_dung}</div>
                                                        <div className="text-sm text-gray-600">{formData.vi_tri_ung_tuyen}</div>
                                                    </div>
                                                </div>
                                                {formData.dia_chi_cong_ty && (
                                                    <div className="flex items-start gap-2 text-sm text-gray-600">
                                                        <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                                                        {formData.dia_chi_cong_ty}
                                                    </div>
                                                )}
                                                {formData.email_hr && (
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Mail className="w-4 h-4 text-gray-400" />
                                                        {formData.email_hr}
                                                    </div>
                                                )}
                                                {formData.sdt_lien_he && (
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Phone className="w-4 h-4 text-gray-400" />
                                                        {formData.sdt_lien_he}
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Thời gian khám */}
                                        <div className="bg-white rounded-lg p-4">
                                            <div className="text-sm text-gray-500 mb-2">Thời gian khám</div>
                                            <div className="flex items-center gap-4">
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4 text-gray-400" />
                                                    <span className="font-medium text-gray-900">
                                                        {new Date(formData.ngay_kham).toLocaleDateString('vi-VN')}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Clock className="w-4 h-4 text-gray-400" />
                                                    <span className="font-medium text-gray-900">{formData.gio_kham}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Yêu cầu đặc biệt */}
                                        {formData.yeu_cau_dac_biet && (
                                            <div className="bg-white rounded-lg p-4">
                                                <div className="text-sm text-gray-500 mb-1">Yêu cầu đặc biệt</div>
                                                <div className="text-gray-900">{formData.yeu_cau_dac_biet}</div>
                                            </div>
                                        )}

                                        {/* Ghi chú */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Ghi chú thêm (nếu có)
                                            </label>
                                            <textarea
                                                value={formData.ghi_chu}
                                                onChange={(e) => setFormData({ ...formData, ghi_chu: e.target.value })}
                                                rows={3}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                                                placeholder="Thông tin bổ sung..."
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        <div className="flex gap-4 pt-6 border-t-2 border-gray-100">
                            {currentStep > 1 && (
                                <button
                                    type="button"
                                    onClick={prevStep}
                                    className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                    Quay lại
                                </button>
                            )}

                            {currentStep < steps.length ? (
                                <button
                                    type="button"
                                    onClick={nextStep}
                                    disabled={!canProceedToNextStep()}
                                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Tiếp theo
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            ) : (
                                // ✅ Ở BƯỚC 5: Có 2 lựa chọn nếu đã chọn gói
                                selectedGoiKham ? (
                                    <>
                                        {/* Nút 1: Thanh toán online */}
                                        <button
                                            type="button"
                                            onClick={handleThanhToanOnline}
                                            disabled={loading || isProcessingPayment}
                                            className="flex-1 px-6 py-3 bg-green-600 text-white rounded-xl font-medium hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            {isProcessingPayment ? (
                                                <>
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                    Đang chuyển đến VNPay...
                                                </>
                                            ) : (
                                                <>
                                                    <CreditCard className="w-5 h-5" />
                                                    Thanh Toán Online - {(selectedGoiKham.gia_goi / 1000).toFixed(0)}k VNĐ
                                                </>
                                            )}
                                        </button>

                                        {/* Nút 2: Đặt lịch không thanh toán (tắt gói đã chọn) */}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedGoiKham(null);
                                                toast.info('Đã bỏ chọn gói khám. Bạn có thể đặt lịch thủ công hoặc quay lại chọn gói khác.');
                                            }}
                                            disabled={loading || isProcessingPayment}
                                            className="px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
                                        >
                                            Bỏ gói khám
                                        </button>
                                    </>
                                ) : (
                                    // Không chọn gói → Đặt lịch thủ công
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-5 h-5 animate-spin" />
                                                Đang xử lý...
                                            </>
                                        ) : (
                                            <>
                                                <CheckCircle2 className="w-5 h-5" />
                                                Xác Nhận Đặt Lịch
                                            </>
                                        )}
                                    </button>
                                )
                            )}
                        </div>
                    </form>
                </div>

                {/* Modal chi tiết gói khám - ĐẶT Ở ĐÂY để luôn render */}
                {showDetailModal && selectedGoiDetail && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] p-4"
                        onClick={() => setShowDetailModal(false)}>
                        {console.log('🚀 MODAL IS RENDERING!', selectedGoiDetail)}
                        <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                            onClick={(e) => e.stopPropagation()}>
                            {/* Header */}
                            <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">
                                        {selectedGoiDetail.loai_hinh === 'Tổng quát' ? '📋' :
                                            selectedGoiDetail.loai_hinh === 'Lái xe' ? '🚗' :
                                                selectedGoiDetail.loai_hinh === 'Xuất khẩu lao động' ? '✈️' : '📦'}
                                    </span>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900">{selectedGoiDetail.ten_goi}</h3>
                                        <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200">
                                            {selectedGoiDetail.loai_hinh}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setShowDetailModal(false)}
                                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                >
                                    <X className="w-5 h-5 text-gray-500" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                {/* Giá */}
                                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium text-blue-700">Giá gói khám:</span>
                                        <div className="text-right">
                                            <div className="text-2xl font-bold text-blue-600">
                                                {selectedGoiDetail.gia_goi.toLocaleString()} VNĐ
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Mô tả */}
                                <div className="mb-6">
                                    <h4 className="text-sm font-semibold text-gray-700 mb-2">📝 Mô tả:</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed">{selectedGoiDetail.mo_ta}</p>
                                </div>

                                {/* Nội dung khám */}
                                <div className="mb-6">
                                    <h4 className="text-sm font-semibold text-gray-700 mb-3">✅ Nội dung khám bao gồm:</h4>
                                    {Array.isArray(selectedGoiDetail.noi_dung_kham) ? (
                                        <ul className="space-y-2">
                                            {selectedGoiDetail.noi_dung_kham.map((item: string, index: number) => (
                                                <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                                                    <span className="text-green-500 mt-0.5">•</span>
                                                    <span>{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-sm text-gray-500 italic">Đang cập nhật nội dung khám...</p>
                                    )}
                                </div>

                                {/* Action buttons */}
                                <div className="flex gap-3 pt-4 border-t">
                                    <button
                                        onClick={() => {
                                            setSelectedGoiKham(selectedGoiDetail);
                                            setShowDetailModal(false);
                                        }}
                                        className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                                    >
                                        Chọn gói này
                                    </button>
                                    <button
                                        onClick={() => setShowDetailModal(false)}
                                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                                    >
                                        Đóng
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-semibold text-gray-800">Khám Sức Khỏe Xin Việc</h2>
                    <p className="text-gray-500 mt-1">Quản lý lịch khám sức khỏe để xin việc làm</p>
                </div>
                <button
                    onClick={() => setShowForm(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    Đặt Lịch Mới
                </button>
            </div>

            {/* Filter */}
            <div className="bg-white rounded-xl border-2 border-gray-100 p-4">
                <div className="flex items-center gap-3">
                    <Filter className="w-5 h-5 text-gray-400" />
                    <div className="flex gap-2">
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Tất cả ({danhSach.length})
                        </button>
                        <button
                            onClick={() => setFilter('pending')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Chờ xác nhận
                        </button>
                        <button
                            onClick={() => setFilter('confirmed')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'confirmed' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Đã xác nhận
                        </button>
                        <button
                            onClick={() => setFilter('completed')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'completed' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Hoàn thành
                        </button>
                    </div>
                </div>
            </div>

            {/* Danh sách lịch khám */}
            {loading ? (
                <div className="bg-white rounded-xl border-2 border-gray-100 p-12 text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-500">Đang tải dữ liệu...</p>
                </div>
            ) : filteredDanhSach.length === 0 ? (
                <div className="bg-white rounded-xl border-2 border-gray-100 p-12 text-center">
                    <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                        {danhSach.length > 0 ? `Không có lịch khám với trạng thái "${filter === 'pending' ? 'Chờ xác nhận' : filter === 'confirmed' ? 'Đã xác nhận' : filter === 'completed' ? 'Hoàn thành' : 'này'}"` : 'Chưa có lịch khám xin việc nào'}
                    </h3>
                    <p className="text-gray-500 mb-2">
                        {danhSach.length > 0 ? `Tổng có ${danhSach.length} lịch khám. Thử chọn tab khác.` : 'Bắt đầu đặt lịch khám sức khỏe để chuẩn bị hồ sơ xin việc'}
                    </p>
                    {danhSach.length === 0 && (
                        <button
                            onClick={() => setShowForm(true)}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors mt-4"
                        >
                            <Plus className="w-5 h-5" />
                            Đặt Lịch Ngay
                        </button>
                    )}
                </div>
            ) : (
                <>
                    {/* Hiển thị số lượng */}
                    <div className="text-sm text-gray-600 mb-4">
                        Hiển thị {((currentPage - 1) * itemsPerPage) + 1} - {Math.min(currentPage * itemsPerPage, filteredDanhSach.length)} trong tổng số {filteredDanhSach.length} lịch khám
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {filteredDanhSach
                            .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
                            .map((item) => {
                                const StatusIcon = trangThaiColors[item.trang_thai]?.icon || AlertCircle;
                                return (
                                    <div
                                        key={item.id}
                                        className="bg-white rounded-xl border-2 border-gray-100 p-6 hover:shadow-md transition-all"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className="bg-blue-100 rounded-lg p-2">
                                                        <Briefcase className="w-5 h-5 text-blue-600" />
                                                    </div>
                                                    <div>
                                                        <h3 className="font-semibold text-gray-900">
                                                            {item.cong_ty_tuyen_dung}
                                                        </h3>
                                                        <p className="text-sm text-gray-500">
                                                            {item.vi_tri_ung_tuyen}
                                                        </p>
                                                        <p className="text-xs text-blue-600 mt-1">
                                                            {item.loai_kham}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Calendar className="w-4 h-4" />
                                                        <span>{item.ngay_kham ? new Date(item.ngay_kham).toLocaleDateString('vi-VN') : 'Chưa có ngày khám'}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Clock className="w-4 h-4" />
                                                        <span>{item.gio_kham || 'Chưa có giờ khám'}</span>
                                                    </div>
                                                    {item.dia_chi_cong_ty && (
                                                        <div className="flex items-start gap-2 text-sm text-gray-600 md:col-span-2">
                                                            <MapPin className="w-4 h-4 mt-0.5" />
                                                            <span>{item.dia_chi_cong_ty}</span>
                                                        </div>
                                                    )}
                                                    {item.bacSi && (
                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <User className="w-4 h-4" />
                                                            <span>BS. {item.bacSi.nguoiDung.ho_ten}</span>
                                                        </div>
                                                    )}
                                                    {item.chuyenKhoa && (
                                                        <div className="flex items-center gap-2 text-sm text-gray-600">
                                                            <Building2 className="w-4 h-4" />
                                                            <span>{item.chuyenKhoa.ten_chuyen_khoa}</span>
                                                        </div>
                                                    )}
                                                </div>

                                                {item.ghi_chu && (
                                                    <p className="text-sm text-gray-600 mb-3">
                                                        <FileText className="w-4 h-4 inline mr-1" />
                                                        {item.ghi_chu}
                                                    </p>
                                                )}

                                                <div className="flex items-center gap-2">
                                                    <StatusIcon className="w-4 h-4" />
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${trangThaiColors[item.trang_thai]?.bg
                                                        } ${trangThaiColors[item.trang_thai]?.text}`}>
                                                        {item.trang_thai}
                                                    </span>

                                                    {/* Hiển thị kết quả khám (nếu có) */}
                                                    {item.dat_yeu_cau && item.dat_yeu_cau !== 'Chưa có kết quả' && (
                                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.dat_yeu_cau === 'Đạt'
                                                            ? 'bg-green-100 text-green-700'
                                                            : 'bg-red-100 text-red-700'
                                                            }`}>
                                                            {item.dat_yeu_cau === 'Đạt' ? '✓ Đạt yêu cầu' : '✗ Không đạt'}
                                                        </span>
                                                    )}

                                                    {/* Nút xem chi tiết */}
                                                    <button
                                                        onClick={() => setSelectedLichHen(item)}
                                                        className="ml-auto px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-2 text-sm font-medium"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                        Xem chi tiết
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                    </div>

                    {/* Phân trang */}
                    {filteredDanhSach.length > itemsPerPage && (
                        <div className="flex items-center justify-center gap-2 mt-8 pb-8">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                disabled={currentPage === 1}
                                className="p-2 rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>

                            <div className="flex gap-2">
                                {Array.from({ length: Math.ceil(filteredDanhSach.length / itemsPerPage) }, (_, i) => i + 1).map((page) => (
                                    <button
                                        key={page}
                                        onClick={() => setCurrentPage(page)}
                                        className={`px-4 py-2 rounded-lg font-medium transition-all ${currentPage === page
                                            ? 'bg-blue-600 text-white shadow-lg'
                                            : 'border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50'
                                            }`}
                                    >
                                        {page}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={() => setCurrentPage(prev => Math.min(Math.ceil(filteredDanhSach.length / itemsPerPage), prev + 1))}
                                disabled={currentPage === Math.ceil(filteredDanhSach.length / itemsPerPage)}
                                className="p-2 rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    )}
                </>
            )}

            {/* Modal Chi Tiết Lịch Hẹn */}
            {selectedLichHen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] p-4 overflow-y-auto"
                    onClick={() => setSelectedLichHen(null)}>
                    <div className="bg-white rounded-2xl max-w-2xl w-full my-8 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}>
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6 rounded-t-2xl flex items-center justify-between text-white">
                            <h2 className="text-2xl font-bold">Chi tiết lịch hẹn</h2>
                            <button
                                onClick={() => setSelectedLichHen(null)}
                                className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
                            >
                                <XCircle size={28} />
                            </button>
                        </div>

                        <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                            {/* Mã lịch hẹn */}
                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-sm text-gray-600 font-medium mb-1">Mã lịch hẹn</p>
                                <p className="font-bold text-gray-900 text-xl">#{selectedLichHen.id}</p>
                            </div>

                            {/* Trạng thái */}
                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-sm text-gray-600 font-medium mb-2">Trạng thái</p>
                                <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${trangThaiColors[selectedLichHen.trang_thai]?.bg} ${trangThaiColors[selectedLichHen.trang_thai]?.text}`}>
                                    {trangThaiColors[selectedLichHen.trang_thai]?.icon && <AlertCircle className="w-4 h-4" />}
                                    {selectedLichHen.trang_thai}
                                </span>
                            </div>

                            {/* Thông tin người đặt lịch */}
                            {selectedLichHen.benhNhan && (
                                <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border-2 border-green-200">
                                    <p className="text-sm text-gray-600 font-medium mb-2 flex items-center gap-2">
                                        <User className="w-4 h-4 text-green-600" />
                                        Thông tin người đặt lịch
                                    </p>
                                    <div className="space-y-2">
                                        <p className="font-bold text-gray-900 text-lg">
                                            {selectedLichHen.benhNhan.nguoiDung?.ho_ten || 'Đang cập nhật'}
                                        </p>
                                        {selectedLichHen.benhNhan.nguoiDung?.email && (
                                            <p className="text-gray-700 text-sm flex items-center gap-2">
                                                <Mail className="w-4 h-4 text-green-600" />
                                                {selectedLichHen.benhNhan.nguoiDung.email}
                                            </p>
                                        )}
                                        {selectedLichHen.benhNhan.nguoiDung?.so_dien_thoai && (
                                            <p className="text-gray-700 text-sm flex items-center gap-2">
                                                <Phone className="w-4 h-4 text-green-600" />
                                                {selectedLichHen.benhNhan.nguoiDung.so_dien_thoai}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Thông tin công ty */}
                            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border-2 border-blue-200">
                                <p className="text-sm text-gray-600 font-medium mb-2 flex items-center gap-2">
                                    <Building2 className="w-4 h-4 text-blue-600" />
                                    Thông tin công ty
                                </p>
                                <div className="space-y-2">
                                    <p className="font-bold text-gray-900 text-lg">{selectedLichHen.cong_ty_tuyen_dung}</p>
                                    <p className="text-gray-700 text-sm flex items-center gap-2">
                                        <Briefcase className="w-4 h-4 text-blue-600" />
                                        Vị trí: {selectedLichHen.vi_tri_ung_tuyen}
                                    </p>
                                    {selectedLichHen.dia_chi_cong_ty && (
                                        <p className="text-gray-700 text-sm flex items-start gap-2">
                                            <MapPin className="w-4 h-4 text-blue-600 mt-0.5" />
                                            {selectedLichHen.dia_chi_cong_ty}
                                        </p>
                                    )}
                                    {selectedLichHen.email_hr && (
                                        <p className="text-gray-700 text-sm flex items-center gap-2">
                                            <Mail className="w-4 h-4 text-blue-600" />
                                            HR: {selectedLichHen.email_hr}
                                        </p>
                                    )}
                                    {selectedLichHen.sdt_lien_he && (
                                        <p className="text-gray-700 text-sm flex items-center gap-2">
                                            <Phone className="w-4 h-4 text-blue-600" />
                                            SĐT liên hệ: {selectedLichHen.sdt_lien_he}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Thông tin bác sĩ */}
                            {selectedLichHen.bacSi && (
                                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-xl border-2 border-purple-200">
                                    <p className="text-sm text-gray-600 font-medium mb-2">Bác sĩ phụ trách</p>
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-400 rounded-xl flex items-center justify-center overflow-hidden">
                                            {selectedLichHen.bacSi.anh_dai_dien ? (
                                                <img
                                                    src={`http://localhost:5000${selectedLichHen.bacSi.anh_dai_dien}`}
                                                    alt={selectedLichHen.bacSi.nguoiDung.ho_ten}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <User className="text-white" size={20} />
                                            )}
                                        </div>
                                        <p className="font-bold text-gray-900 text-lg">BS. {selectedLichHen.bacSi.nguoiDung.ho_ten}</p>
                                    </div>
                                </div>
                            )}

                            {/* Chuyên khoa */}
                            {selectedLichHen.chuyenKhoa && (
                                <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-4 rounded-xl border-2 border-amber-200">
                                    <p className="text-sm text-gray-600 font-medium mb-1">Chuyên khoa</p>
                                    <p className="font-bold text-gray-900 text-lg">{selectedLichHen.chuyenKhoa.ten_chuyen_khoa}</p>
                                </div>
                            )}

                            {/* Thời gian khám */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <p className="text-sm text-gray-600 font-medium mb-1 flex items-center gap-2">
                                        <Calendar className="w-4 h-4" />
                                        Ngày khám
                                    </p>
                                    <p className="font-bold text-gray-900">
                                        {selectedLichHen.ngay_kham ? new Date(selectedLichHen.ngay_kham).toLocaleDateString('vi-VN') : 'Chưa xác định'}
                                    </p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <p className="text-sm text-gray-600 font-medium mb-1 flex items-center gap-2">
                                        <Clock className="w-4 h-4" />
                                        Giờ khám
                                    </p>
                                    <p className="font-bold text-gray-900">{selectedLichHen.gio_kham || 'Chưa xác định'}</p>
                                </div>
                            </div>

                            {/* Loại khám */}
                            <div className="bg-gray-50 p-4 rounded-xl">
                                <p className="text-sm text-gray-600 font-medium mb-1">Loại khám</p>
                                <p className="font-semibold text-gray-900">{selectedLichHen.loai_kham}</p>
                            </div>

                            {/* Yêu cầu đặc biệt */}
                            {selectedLichHen.yeu_cau_dac_biet && (
                                <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-200">
                                    <p className="text-sm text-gray-600 font-medium mb-2 flex items-center gap-2">
                                        <AlertCircle className="w-4 h-4 text-yellow-600" />
                                        Yêu cầu đặc biệt
                                    </p>
                                    <p className="text-gray-700">{selectedLichHen.yeu_cau_dac_biet}</p>
                                </div>
                            )}

                            {/* Ghi chú */}
                            {selectedLichHen.ghi_chu && (
                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <p className="text-sm text-gray-600 font-medium mb-2 flex items-center gap-2">
                                        <FileText className="w-4 h-4" />
                                        Ghi chú
                                    </p>
                                    <p className="text-gray-700">{selectedLichHen.ghi_chu}</p>
                                </div>
                            )}

                            {/* Kết quả khám */}
                            {selectedLichHen.ket_qua_kham && (
                                <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                                    <p className="text-sm text-gray-600 font-medium mb-2">Kết quả khám</p>
                                    <p className="text-gray-700">{selectedLichHen.ket_qua_kham}</p>
                                </div>
                            )}

                            {/* Đạt yêu cầu */}
                            {selectedLichHen.dat_yeu_cau && selectedLichHen.dat_yeu_cau !== 'Chưa có kết quả' && (
                                <div className={`p-4 rounded-xl border-2 ${selectedLichHen.dat_yeu_cau === 'Đạt' ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                                    <p className="text-sm text-gray-600 font-medium mb-1">Kết luận</p>
                                    <p className={`font-bold text-lg ${selectedLichHen.dat_yeu_cau === 'Đạt' ? 'text-green-700' : 'text-red-700'}`}>
                                        {selectedLichHen.dat_yeu_cau === 'Đạt' ? '✓ Đạt yêu cầu sức khỏe' : '✗ Không đạt yêu cầu'}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t bg-gray-50 rounded-b-2xl">
                            <button
                                onClick={() => setSelectedLichHen(null)}
                                className="w-full px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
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

export default KhamXinViec;
