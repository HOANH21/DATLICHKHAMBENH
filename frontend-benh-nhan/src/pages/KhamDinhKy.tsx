import { useState, useEffect } from 'react';
import {
    Heart, Calendar, Clock, Activity, AlertCircle,
    CheckCircle2, XCircle, Pause, Plus, Edit2,
    Trash2, Bell, Mail, MessageSquare, ChevronRight, ChevronLeft, Check, Stethoscope, User
} from 'lucide-react';
import periodicHealthCheckApi from '@/api/periodicHealthCheckApi';
import axios from 'axios';

interface KhamDinhKyItem {
    id: number;
    loai_kham_dinh_ky: string;
    chu_ky: number;
    ngay_bat_dau: string;
    ngay_ket_thuc: string | null;
    ngay_kham_tiep_theo: string | null;
    trang_thai: string;
    so_lan_da_kham: number;
    ghi_chu: string | null;
    chuyenKhoa?: {
        ten_chuyen_khoa: string;
        icon: string;
    };
    bacSi?: {
        nguoiDung: {
            ho_ten: string;
        };
    };
}

interface BacSi {
    id: number;
    ma_bac_si: string;
    ho_ten: string;
    email: string;
    so_dien_thoai: string;
    avatar: string | null;
    anh_dai_dien: string | null; // ✅ Thêm field này
    hoc_vi: string | null;
    kinh_nghiem: number;
    gia_kham: number | string;
    danh_gia_trung_binh: number | string;
    so_luot_danh_gia: number;
}

interface ChuyenKhoa {
    id: number;
    ten: string;
    mo_ta: string;
}

const KhamDinhKy = () => {
    const [danhSach, setDanhSach] = useState<KhamDinhKyItem[]>([]);
    const [thongKe, setThongKe] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [currentStep, setCurrentStep] = useState(1);

    // ✅ Phân trang
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(5);

    // ✅ State cho bác sĩ và chuyên khoa
    const [chuyenKhoa, setChuyenKhoa] = useState<ChuyenKhoa | null>(null);
    const [danhSachBacSi, setDanhSachBacSi] = useState<BacSi[]>([]);
    const [loadingBacSi, setLoadingBacSi] = useState(false);

    const [formData, setFormData] = useState({
        loai_kham_dinh_ky: 'Khám sức khỏe tổng quát',
        chu_ky: 6,
        ngay_bat_dau: '',
        gio_kham: '08:00', // ✅ THÊM: Cho phép chọn giờ khám
        ngay_ket_thuc: '',
        bac_si_id: '', // ✅ Thay chuyen_khoa_id bằng bac_si_id
        ghi_chu: '',
        nhan_thong_bao: true,
        nhan_email: true
    });

    // ✅ Cập nhật danh sách steps
    const steps = [
        { id: 1, title: 'Loại khám', description: 'Chọn loại khám định kỳ' },
        { id: 2, title: 'Chọn bác sĩ', description: 'Chọn bác sĩ khám' },
        { id: 3, title: 'Chu kỳ & Thời gian', description: 'Chọn chu kỳ và ngày bắt đầu' },
        { id: 4, title: 'Xác nhận', description: 'Xem lại và xác nhận' },
        { id: 5, title: 'Thanh toán', description: 'Thanh toán gói khám' }
    ];

    // ✅ Danh sách loại khám với icon, mô tả và chuyên khoa tương ứng
    const loaiKhamOptions = [
        {
            value: 'Khám sức khỏe tổng quát',
            label: 'Khám sức khỏe tổng quát',
            description: 'Khám tổng quát toàn diện',
            icon: '🏥',
            chuyenKhoa: null
        },
        {
            value: 'Khám tim mạch định kỳ',
            label: 'Khám tim mạch định kỳ',
            description: 'Kiểm tra sức khỏe tim mạch, huyết áp',
            icon: '❤️',
            chuyenKhoa: 'Tim Mạch'
        },
        {
            value: 'Khám tiểu đường định kỳ',
            label: 'Khám tiểu đường định kỳ',
            description: 'Theo dõi đường huyết, biến chứng tiểu đường',
            icon: '💉',
            chuyenKhoa: 'Nội Tiết'
        },
        {
            value: 'Khám gan mật định kỳ',
            label: 'Khám gan mật định kỳ',
            description: 'Kiểm tra chức năng gan, mật',
            icon: '🫀',
            chuyenKhoa: 'Tiêu Hóa'
        },
        {
            value: 'Khám phụ khoa định kỳ',
            label: 'Khám phụ khoa định kỳ',
            description: 'Khám sức khỏe phụ nữ',
            icon: '👩',
            chuyenKhoa: 'Sản Phụ Khoa'
        },
        {
            value: 'Khám nhi định kỳ',
            label: 'Khám nhi định kỳ',
            description: 'Khám sức khỏe trẻ em, theo dõi phát triển',
            icon: '👶',
            chuyenKhoa: 'Nhi Khoa'
        },
        {
            value: 'Khám mắt định kỳ',
            label: 'Khám mắt định kỳ',
            description: 'Kiểm tra thị lực, đo nhãn áp',
            icon: '👁️',
            chuyenKhoa: 'Mắt'
        },
        {
            value: 'Khám răng định kỳ',
            label: 'Khám răng định kỳ',
            description: 'Khám răng miệng, lấy cao răng',
            icon: '🦷',
            chuyenKhoa: 'Răng Hàm Mặt'
        },
        {
            value: 'Khám da liễu định kỳ',
            label: 'Khám da liễu định kỳ',
            description: 'Kiểm tra sức khỏe da',
            icon: '🧴',
            chuyenKhoa: 'Da Liễu'
        },
        {
            value: 'Khám xương khớp định kỳ',
            label: 'Khám xương khớp định kỳ',
            description: 'Kiểm tra xương, khớp, cơ',
            icon: '🦴',
            chuyenKhoa: 'Cơ Xương Khớp'
        },
        {
            value: 'Khám ung thư định kỳ',
            label: 'Khám ung thư định kỳ',
            description: 'Tầm soát, phát hiện sớm ung thư',
            icon: '🎗️',
            chuyenKhoa: 'Ung Bướu'
        }
    ];

    const chuKyOptions = [
        { value: 1, label: '1 tháng/lần', price: '250,000đ', discount: null },
        { value: 3, label: '3 tháng/lần (Quý)', price: '700,000đ', discount: 'Tiết kiệm 7%' },
        { value: 6, label: '6 tháng/lần (Nửa năm)', price: '1,350,000đ', discount: 'Tiết kiệm 10%' },
        { value: 12, label: '12 tháng/lần (Năm)', price: '2,500,000đ', discount: 'Tiết kiệm 17%' }
    ];

    useEffect(() => {
        fetchData();
    }, []);

    // ✅ Effect mới: Load bác sĩ khi chọn loại khám
    useEffect(() => {
        if (formData.loai_kham_dinh_ky) {
            fetchBacSiByLoaiKham(formData.loai_kham_dinh_ky);
        }
    }, [formData.loai_kham_dinh_ky]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [danhSachRes, thongKeRes] = await Promise.all([
                periodicHealthCheckApi.layDanhSach(),
                periodicHealthCheckApi.thongKe()
            ]);

            if (danhSachRes.success) {
                setDanhSach(danhSachRes.data);
            }

            if (thongKeRes.success) {
                setThongKe(thongKeRes.data);
            }
        } catch (error) {
            console.error('Error fetching data:', error);
            alert('Không thể tải dữ liệu');
        } finally {
            setLoading(false);
        }
    };

    // ✅ Hàm mới: Lấy danh sách bác sĩ theo loại khám
    const fetchBacSiByLoaiKham = async (loaiKham: string) => {
        try {
            setLoadingBacSi(true);
            setDanhSachBacSi([]);
            setChuyenKhoa(null);

            const response = await axios.get('http://localhost:5000/api/kham-xin-viec/bac-si', {
                params: { loai_kham: loaiKham }
            });

            if (response.data.success) {
                const { chuyen_khoa, bac_si } = response.data.data;
                setChuyenKhoa(chuyen_khoa);
                setDanhSachBacSi(bac_si);
            }
        } catch (error) {
            console.error('Lỗi load bác sĩ:', error);
            setDanhSachBacSi([]);
        } finally {
            setLoadingBacSi(false);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Form submit chỉ để prevent default, logic xử lý ở nút button
    };

    // ✅ Hàm xử lý thanh toán - CHỈ gọi khi click nút ở step 5
    const handleThanhToan = async () => {
        try {
            setLoading(true);

            // Bước 1: Đăng ký khám định kỳ
            const response = await periodicHealthCheckApi.dangKy(formData);

            if (response.success) {
                const khamDinhKyId = response.data.id;
                const datLichId = response.datLich?.id; // ✅ Lấy dat_lich_id từ response

                // Bước 2: Tạo thanh toán VNPay
                const paymentResponse = await axios.post(
                    'http://localhost:5000/api/kham-dinh-ky/thanh-toan/tao',
                    {
                        kham_dinh_ky_id: khamDinhKyId,
                        dat_lich_id: datLichId // ✅ Gửi dat_lich_id
                    },
                    {
                        headers: {
                            'Authorization': `Bearer ${localStorage.getItem('token')}`
                        }
                    }
                );

                if (paymentResponse.data.success) {
                    // Redirect đến VNPay
                    window.location.href = paymentResponse.data.data.payment_url;
                } else {
                    alert('Lỗi tạo thanh toán: ' + paymentResponse.data.message);
                }
            }
        } catch (error: any) {
            alert(error.response?.data?.message || 'Đăng ký thất bại');
        } finally {
            setLoading(false);
        }
    };

    // ✅ Hàm chuyển step
    const nextStep = () => {
        if (currentStep < steps.length) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    // ✅ Validate từng step
    const canProceedToNextStep = () => {
        switch (currentStep) {
            case 1:
                return formData.loai_kham_dinh_ky !== '';
            case 2:
                return formData.bac_si_id !== ''; // Phải chọn bác sĩ
            case 3:
                return formData.chu_ky > 0 && formData.ngay_bat_dau !== '';
            case 4:
                return true; // Step xác nhận
            case 5:
                return true; // Step thanh toán
            default:
                return false;
        }
    };

    const handleThayDoiTrangThai = async (id: number, trang_thai: string) => {
        try {
            const response = await periodicHealthCheckApi.thayDoiTrangThai(id, trang_thai);

            if (response.success) {
                alert(response.message);
                fetchData();
            }
        } catch (error: any) {
            alert(error.response?.data?.message || 'Thao tác thất bại');
        }
    };

    const resetForm = () => {
        setFormData({
            loai_kham_dinh_ky: 'Khám sức khỏe tổng quát',
            chu_ky: 6,
            ngay_bat_dau: '',
            gio_kham: '08:00', // ✅ THÊM
            ngay_ket_thuc: '',
            bac_si_id: '',
            ghi_chu: '',
            nhan_thong_bao: true,
            nhan_email: true
        });
        setCurrentStep(1);
        setDanhSachBacSi([]);
        setChuyenKhoa(null);
    };

    const getTrangThaiColor = (trang_thai: string) => {
        switch (trang_thai) {
            case 'Đang hoạt động':
                return 'text-green-600 bg-green-50';
            case 'Tạm dừng':
                return 'text-yellow-600 bg-yellow-50';
            case 'Đã hủy':
                return 'text-red-600 bg-red-50';
            case 'Đã hoàn thành':
                return 'text-blue-600 bg-blue-50';
            default:
                return 'text-gray-600 bg-gray-50';
        }
    };

    const getTrangThaiIcon = (trang_thai: string) => {
        switch (trang_thai) {
            case 'Đang hoạt động':
                return <CheckCircle2 className="w-4 h-4" />;
            case 'Tạm dừng':
                return <Pause className="w-4 h-4" />;
            case 'Đã hủy':
                return <XCircle className="w-4 h-4" />;
            case 'Đã hoàn thành':
                return <Activity className="w-4 h-4" />;
            default:
                return <AlertCircle className="w-4 h-4" />;
        }
    };

    return (
        <div className="space-y-6">
            {/* Header with Statistics */}
            {thongKe && (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-blue-600 font-medium">Tổng số chương trình</p>
                                <p className="text-3xl font-bold text-blue-700 mt-2">
                                    {thongKe.thongKe.tongSo}
                                </p>
                            </div>
                            <Heart className="w-12 h-12 text-blue-400" />
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-green-600 font-medium">Đang hoạt động</p>
                                <p className="text-3xl font-bold text-green-700 mt-2">
                                    {thongKe.thongKe.dangHoatDong}
                                </p>
                            </div>
                            <Activity className="w-12 h-12 text-green-400" />
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-purple-600 font-medium">Số lần đã khám</p>
                                <p className="text-3xl font-bold text-purple-700 mt-2">
                                    {thongKe.thongKe.tongLanKham}
                                </p>
                            </div>
                            <CheckCircle2 className="w-12 h-12 text-purple-400" />
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border border-orange-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-orange-600 font-medium">Hoàn thành</p>
                                <p className="text-3xl font-bold text-orange-700 mt-2">
                                    {thongKe.thongKe.daHoanThanh}
                                </p>
                            </div>
                            <Calendar className="w-12 h-12 text-orange-400" />
                        </div>
                    </div>
                </div>
            )}

            {/* Action Button */}
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Chương Trình Khám Định Kỳ</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
                >
                    <Plus className="w-5 h-5" />
                    Đăng ký mới
                </button>
            </div>

            {/* Form đăng ký với Steps */}
            {showForm && (
                <div className="bg-white rounded-2xl border-2 border-gray-100 p-8 shadow-sm">
                    <h3 className="text-xl font-semibold text-gray-800 mb-6">
                        Đăng Ký Khám Định Kỳ
                    </h3>

                    {/* ✅ Stepper Navigation */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between">
                            {steps.map((step, index) => (
                                <div key={step.id} className="flex-1 flex items-center">
                                    <div className="flex flex-col items-center flex-1">
                                        {/* Step Circle */}
                                        <div className={`relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all ${currentStep > step.id
                                            ? 'bg-green-500 border-green-500'
                                            : currentStep === step.id
                                                ? 'bg-blue-600 border-blue-600'
                                                : 'bg-white border-gray-300'
                                            }`}>
                                            {currentStep > step.id ? (
                                                <Check className="w-6 h-6 text-white" />
                                            ) : (
                                                <span className={`text-sm font-semibold ${currentStep === step.id ? 'text-white' : 'text-gray-400'
                                                    }`}>
                                                    {step.id}
                                                </span>
                                            )}
                                        </div>
                                        {/* Step Label */}
                                        <div className="mt-2 text-center">
                                            <p className={`text-sm font-medium ${currentStep >= step.id ? 'text-gray-800' : 'text-gray-400'
                                                }`}>
                                                {step.title}
                                            </p>
                                            <p className="text-xs text-gray-400 mt-0.5 hidden sm:block">
                                                {step.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Connector Line */}
                                    {index < steps.length - 1 && (
                                        <div className={`h-0.5 flex-1 mx-2 -mt-12 transition-all ${currentStep > step.id ? 'bg-green-500' : 'bg-gray-300'
                                            }`} />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* ✅ STEP 1: Loại khám */}
                        {currentStep === 1 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-100">
                                    <h4 className="text-lg font-semibold text-blue-800 mb-4 flex items-center gap-2">
                                        <Heart className="w-5 h-5" />
                                        Chọn loại khám định kỳ
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {loaiKhamOptions.map((option) => (
                                            <button
                                                key={option.value}
                                                type="button"
                                                onClick={() => {
                                                    setFormData({
                                                        ...formData,
                                                        loai_kham_dinh_ky: option.value,
                                                        bac_si_id: '' // Reset bác sĩ khi đổi loại khám
                                                    });
                                                }}
                                                className={`p-4 rounded-xl text-left transition-all border-2 ${formData.loai_kham_dinh_ky === option.value
                                                    ? 'bg-blue-600 border-blue-600 text-white shadow-lg'
                                                    : 'bg-white border-gray-200 hover:border-blue-300 text-gray-700'
                                                    }`}
                                            >
                                                <div className="flex items-start justify-between gap-3">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <span className="text-2xl">{option.icon}</span>
                                                            <span className="font-medium">{option.label}</span>
                                                        </div>
                                                        <p className={`text-sm mt-1 ${formData.loai_kham_dinh_ky === option.value
                                                            ? 'text-blue-100'
                                                            : 'text-gray-500'
                                                            }`}>
                                                            {option.description}
                                                        </p>
                                                    </div>
                                                    {formData.loai_kham_dinh_ky === option.value && (
                                                        <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                                                    )}
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ✅ STEP 2 MỚI: Chọn bác sĩ */}
                        {currentStep === 2 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="bg-green-50 rounded-xl p-6 border-2 border-green-100">
                                    <h4 className="text-lg font-semibold text-green-800 mb-4 flex items-center gap-2">
                                        <Stethoscope className="w-5 h-5" />
                                        Chọn bác sĩ khám
                                    </h4>

                                    {/* Hiển thị chuyên khoa tự động */}
                                    {chuyenKhoa && (
                                        <div className="bg-green-100 border border-green-300 rounded-lg p-4 mb-4">
                                            <div className="flex items-center gap-2 text-green-800">
                                                <CheckCircle2 className="w-5 h-5" />
                                                <span className="font-medium">Chuyên khoa phù hợp:</span>
                                            </div>
                                            <p className="mt-2 text-green-700 font-semibold text-lg">
                                                {chuyenKhoa.ten}
                                            </p>
                                            <p className="text-sm text-green-600 mt-1">
                                                {chuyenKhoa.mo_ta}
                                            </p>
                                        </div>
                                    )}

                                    {loadingBacSi ? (
                                        <div className="text-center py-8">
                                            <div className="inline-block w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
                                            <p className="mt-2 text-gray-600">Đang tải danh sách bác sĩ...</p>
                                        </div>
                                    ) : danhSachBacSi.length === 0 ? (
                                        <div className="text-center py-8 bg-yellow-50 rounded-lg border border-yellow-200">
                                            <AlertCircle className="w-12 h-12 text-yellow-600 mx-auto mb-2" />
                                            <p className="text-yellow-800 font-medium">Chưa có bác sĩ trong chuyên khoa này</p>
                                            <p className="text-sm text-yellow-600 mt-1">Vui lòng liên hệ bệnh viện để biết thêm thông tin</p>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-1 gap-3">
                                            {danhSachBacSi.map((bacSi) => (
                                                <button
                                                    key={bacSi.id}
                                                    type="button"
                                                    onClick={() => setFormData({ ...formData, bac_si_id: bacSi.id.toString() })}
                                                    className={`p-4 rounded-xl text-left transition-all border-2 ${formData.bac_si_id === bacSi.id.toString()
                                                        ? 'bg-green-600 border-green-600 text-white shadow-lg'
                                                        : 'bg-white border-gray-200 hover:border-green-300 text-gray-700'
                                                        }`}
                                                >
                                                    <div className="flex items-start gap-4">
                                                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center flex-shrink-0 overflow-hidden">
                                                            {bacSi.anh_dai_dien ? (
                                                                <img
                                                                    src={`http://localhost:5000${bacSi.anh_dai_dien}`}
                                                                    alt={bacSi.ho_ten}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                            ) : (
                                                                <User className="w-8 h-8 text-white" />
                                                            )}
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="flex items-center justify-between gap-2">
                                                                <h5 className="font-semibold text-lg">{bacSi.ho_ten}</h5>
                                                                {formData.bac_si_id === bacSi.id.toString() && (
                                                                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                                                                )}
                                                            </div>
                                                            <p className={`text-sm mt-1 ${formData.bac_si_id === bacSi.id.toString()
                                                                ? 'text-green-100'
                                                                : 'text-gray-500'
                                                                }`}>
                                                                {bacSi.hoc_vi || 'Bác sĩ'} • {bacSi.kinh_nghiem} năm kinh nghiệm
                                                            </p>
                                                            <div className={`flex items-center gap-4 mt-2 text-sm ${formData.bac_si_id === bacSi.id.toString()
                                                                ? 'text-green-100'
                                                                : 'text-gray-600'
                                                                }`}>
                                                                <span>⭐ {parseFloat(String(bacSi.danh_gia_trung_binh || 0)).toFixed(1)} ({bacSi.so_luot_danh_gia} đánh giá)</span>
                                                                <span>💰 {parseFloat(String(bacSi.gia_kham || 0)).toLocaleString()}đ</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* ✅ STEP 3: Chu kỳ & Thời gian (Step 2 cũ) */}
                        {currentStep === 3 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-100">
                                    <h4 className="text-lg font-semibold text-purple-800 mb-4 flex items-center gap-2">
                                        <Clock className="w-5 h-5" />
                                        Chọn chu kỳ khám và xem giá
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                        {chuKyOptions.map((option) => (
                                            <button
                                                key={option.value}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, chu_ky: option.value })}
                                                className={`relative p-5 rounded-xl transition-all border-2 ${formData.chu_ky === option.value
                                                    ? 'bg-gradient-to-br from-purple-600 to-purple-700 border-purple-600 text-white shadow-xl scale-105'
                                                    : 'bg-white border-gray-200 hover:border-purple-300 hover:shadow-lg text-gray-700'
                                                    }`}
                                            >
                                                {/* Badge giảm giá */}
                                                {option.discount && (
                                                    <div className={`absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-bold shadow-md ${formData.chu_ky === option.value
                                                        ? 'bg-yellow-400 text-purple-900'
                                                        : 'bg-green-500 text-white'
                                                        }`}>
                                                        {option.discount}
                                                    </div>
                                                )}

                                                <div className="text-center">
                                                    <div className={`text-3xl font-bold mb-1 ${formData.chu_ky === option.value ? 'text-white' : 'text-purple-600'
                                                        }`}>
                                                        {option.value}
                                                    </div>
                                                    <div className={`text-xs mb-3 ${formData.chu_ky === option.value ? 'text-purple-100' : 'text-gray-500'
                                                        }`}>
                                                        tháng/lần
                                                    </div>
                                                    <div className={`text-lg font-bold ${formData.chu_ky === option.value ? 'text-yellow-300' : 'text-gray-800'
                                                        }`}>
                                                        {option.price}
                                                    </div>
                                                    {!option.discount && (
                                                        <div className="text-xs mt-1 opacity-70">
                                                            Giá chuẩn
                                                        </div>
                                                    )}
                                                </div>
                                            </button>
                                        ))}
                                    </div>

                                    {/* Thông tin giá được chọn */}
                                    <div className="mt-4 p-4 bg-white rounded-lg border-2 border-purple-200">
                                        <div className="flex items-center justify-between">
                                            <span className="text-gray-700">Chi phí chương trình:</span>
                                            <span className="text-2xl font-bold text-purple-600">
                                                {chuKyOptions.find(opt => opt.value === formData.chu_ky)?.price || '250,000đ'}
                                            </span>
                                        </div>
                                        {chuKyOptions.find(opt => opt.value === formData.chu_ky)?.discount && (
                                            <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                                                <CheckCircle2 className="w-4 h-4" />
                                                {chuKyOptions.find(opt => opt.value === formData.chu_ky)?.discount} so với thanh toán hàng tháng
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                            Ngày bắt đầu khám *
                                            <span className="group relative">
                                                <AlertCircle className="w-4 h-4 text-gray-400 cursor-help" />
                                                <span className="invisible group-hover:visible absolute left-0 top-6 w-64 bg-gray-800 text-white text-xs rounded-lg p-3 shadow-lg z-10">
                                                    Ngày bạn muốn bắt đầu chương trình khám định kỳ. Lịch khám đầu tiên sẽ được tạo vào ngày này.
                                                </span>
                                            </span>
                                        </label>
                                        <input
                                            type="date"
                                            value={formData.ngay_bat_dau}
                                            onChange={(e) => setFormData({ ...formData, ngay_bat_dau: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                            required
                                            min={new Date().toISOString().split('T')[0]}
                                        />
                                        <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5" />
                                            Ngày khám đầu tiên của chương trình
                                        </p>
                                    </div>

                                    {/* ✅ THÊM: Chọn giờ khám */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                            <Clock className="w-4 h-4 text-purple-600" />
                                            Giờ khám
                                        </label>
                                        <select
                                            value={formData.gio_kham}
                                            onChange={(e) => setFormData({ ...formData, gio_kham: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                        >
                                            <option value="07:00">07:00 - 08:00</option>
                                            <option value="08:00">08:00 - 09:00 (Mặc định)</option>
                                            <option value="09:00">09:00 - 10:00</option>
                                            <option value="10:00">10:00 - 11:00</option>
                                            <option value="11:00">11:00 - 12:00</option>
                                            <option value="13:00">13:00 - 14:00</option>
                                            <option value="14:00">14:00 - 15:00</option>
                                            <option value="15:00">15:00 - 16:00</option>
                                            <option value="16:00">16:00 - 17:00</option>
                                        </select>
                                        <p className="text-xs text-gray-500 mt-1.5">
                                            Giờ khám cho lần khám đầu tiên
                                        </p>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                                            Ngày kết thúc (tùy chọn)
                                            <span className="group relative">
                                                <AlertCircle className="w-4 h-4 text-gray-400 cursor-help" />
                                                <span className="invisible group-hover:visible absolute left-0 top-6 w-64 bg-gray-800 text-white text-xs rounded-lg p-3 shadow-lg z-10">
                                                    Ngày kết thúc chương trình. Để trống nếu muốn khám vô thời hạn (có thể dừng bất kỳ lúc nào).
                                                </span>
                                            </span>
                                        </label>
                                        <input
                                            type="date"
                                            value={formData.ngay_ket_thuc}
                                            onChange={(e) => setFormData({ ...formData, ngay_ket_thuc: e.target.value })}
                                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                            min={formData.ngay_bat_dau}
                                        />
                                        <p className="text-xs text-gray-500 mt-1.5 flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5" />
                                            Để trống nếu muốn khám dài hạn
                                        </p>
                                    </div>
                                </div>

                                {/* Thông tin chu kỳ */}
                                {formData.chu_ky && formData.ngay_bat_dau && (
                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                                        <div className="flex items-start gap-3">
                                            <Activity className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                                            <div className="text-sm text-blue-800">
                                                <p className="font-semibold mb-1">📅 Lịch khám định kỳ của bạn:</p>
                                                <ul className="space-y-1 ml-4 list-disc">
                                                    <li>
                                                        <strong>Lần đầu:</strong> {new Date(formData.ngay_bat_dau).toLocaleDateString('vi-VN')}
                                                    </li>
                                                    <li>
                                                        <strong>Chu kỳ:</strong> Mỗi {formData.chu_ky} tháng 1 lần
                                                    </li>
                                                    <li>
                                                        <strong>Lần sau:</strong> {(() => {
                                                            const nextDate = new Date(formData.ngay_bat_dau);
                                                            nextDate.setMonth(nextDate.getMonth() + formData.chu_ky);
                                                            return nextDate.toLocaleDateString('vi-VN');
                                                        })()}
                                                    </li>
                                                    {formData.ngay_ket_thuc ? (
                                                        <li>
                                                            <strong>Kết thúc:</strong> {new Date(formData.ngay_ket_thuc).toLocaleDateString('vi-VN')}
                                                        </li>
                                                    ) : (
                                                        <li>
                                                            <strong>Thời hạn:</strong> Vô thời hạn (có thể tạm dừng/hủy bất kỳ lúc nào)
                                                        </li>
                                                    )}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Thêm phần nhắc nhở */}
                                <div className="bg-white rounded-xl p-6 border-2 border-purple-100">
                                    <h5 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                        <Bell className="w-5 h-5 text-purple-600" />
                                        Nhắc nhở (tùy chọn)
                                    </h5>

                                    <div className="space-y-3">
                                        <label className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-all">
                                            <input
                                                type="checkbox"
                                                checked={formData.nhan_thong_bao}
                                                onChange={(e) => setFormData({ ...formData, nhan_thong_bao: e.target.checked })}
                                                className="w-5 h-5 text-purple-600 mt-0.5"
                                            />
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <Bell className="w-4 h-4 text-purple-600" />
                                                    <span className="font-medium text-gray-800 text-sm">Thông báo hệ thống</span>
                                                </div>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    Nhận thông báo trong ứng dụng trước 3 ngày
                                                </p>
                                            </div>
                                        </label>

                                        <label className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-all">
                                            <input
                                                type="checkbox"
                                                checked={formData.nhan_email}
                                                onChange={(e) => setFormData({ ...formData, nhan_email: e.target.checked })}
                                                className="w-5 h-5 text-purple-600 mt-0.5"
                                            />
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <Mail className="w-4 h-4 text-purple-600" />
                                                    <span className="font-medium text-gray-800 text-sm">Email nhắc lịch</span>
                                                </div>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    Nhận email nhắc nhở trước 7 ngày
                                                </p>
                                            </div>
                                        </label>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Ghi chú (tùy chọn)
                                            </label>
                                            <textarea
                                                value={formData.ghi_chu}
                                                onChange={(e) => setFormData({ ...formData, ghi_chu: e.target.value })}
                                                rows={3}
                                                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                                                placeholder="Nhập ghi chú về tình trạng sức khỏe, yêu cầu đặc biệt..."
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ✅ STEP 4: Xác nhận thông tin */}
                        {currentStep === 4 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-100">
                                    <h4 className="text-lg font-semibold text-blue-800 mb-4 flex items-center gap-2">
                                        <CheckCircle2 className="w-5 h-5" />
                                        Xác nhận thông tin đăng ký
                                    </h4>

                                    {/* Tóm tắt đầy đủ */}
                                    <div className="bg-white rounded-xl p-6 border-2 border-blue-200 space-y-4">
                                        <h5 className="font-semibold text-gray-800 text-lg mb-4 pb-3 border-b-2 border-gray-100">
                                            📋 Thông tin chương trình khám định kỳ
                                        </h5>

                                        {/* Loại khám */}
                                        <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-lg">
                                            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                                                <Heart className="w-6 h-6 text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm text-gray-500 mb-1">Loại khám</p>
                                                <p className="font-semibold text-gray-800 text-lg">{formData.loai_kham_dinh_ky}</p>
                                            </div>
                                        </div>

                                        {/* Chuyên khoa */}
                                        {chuyenKhoa && (
                                            <div className="flex items-start gap-4 p-4 bg-green-50 rounded-lg">
                                                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                                                    <Activity className="w-6 h-6 text-white" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-500 mb-1">Chuyên khoa</p>
                                                    <p className="font-semibold text-gray-800 text-lg">{chuyenKhoa.ten}</p>
                                                    <p className="text-sm text-gray-600 mt-1">{chuyenKhoa.mo_ta}</p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Bác sĩ */}
                                        {formData.bac_si_id && (
                                            <div className="flex items-start gap-4 p-4 bg-purple-50 rounded-lg">
                                                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                                                    <User className="w-6 h-6 text-white" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-500 mb-1">Bác sĩ phụ trách</p>
                                                    <p className="font-semibold text-gray-800 text-lg">
                                                        {danhSachBacSi.find(bs => bs.id === parseInt(formData.bac_si_id))?.ho_ten}
                                                    </p>
                                                    <p className="text-sm text-gray-600 mt-1">
                                                        {danhSachBacSi.find(bs => bs.id === parseInt(formData.bac_si_id))?.kinh_nghiem} năm kinh nghiệm
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Chu kỳ và thời gian */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="p-4 bg-orange-50 rounded-lg">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Clock className="w-5 h-5 text-orange-600" />
                                                    <p className="text-sm text-gray-500">Chu kỳ khám</p>
                                                </div>
                                                <p className="font-semibold text-gray-800 text-lg">{formData.chu_ky} tháng/lần</p>
                                                <p className="text-sm text-gray-600 mt-1">
                                                    {chuKyOptions.find(opt => opt.value === formData.chu_ky)?.label}
                                                </p>
                                            </div>

                                            <div className="p-4 bg-orange-50 rounded-lg">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Calendar className="w-5 h-5 text-orange-600" />
                                                    <p className="text-sm text-gray-500">Ngày bắt đầu</p>
                                                </div>
                                                <p className="font-semibold text-gray-800 text-lg">
                                                    {formData.ngay_bat_dau ? new Date(formData.ngay_bat_dau).toLocaleDateString('vi-VN') : '--'}
                                                </p>
                                            </div>
                                        </div>

                                        {/* 💰 Hiển thị giá gói */}
                                        <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-2 border-green-200">
                                            <div className="flex items-center justify-between mb-3">
                                                <div>
                                                    <p className="text-sm text-gray-600 mb-1">Chi phí chương trình</p>
                                                    <p className="text-3xl font-bold text-green-600">
                                                        {chuKyOptions.find(opt => opt.value === formData.chu_ky)?.price || '250,000đ'}
                                                    </p>
                                                </div>
                                                <div className="text-5xl">💰</div>
                                            </div>
                                            {chuKyOptions.find(opt => opt.value === formData.chu_ky)?.discount && (
                                                <div className="flex items-center gap-2 text-sm text-green-700 bg-green-100 px-3 py-2 rounded-lg">
                                                    <CheckCircle2 className="w-4 h-4" />
                                                    <span className="font-medium">
                                                        {chuKyOptions.find(opt => opt.value === formData.chu_ky)?.discount} so với thanh toán hàng tháng
                                                    </span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Nhắc nhở */}
                                        <div className="p-4 bg-gray-50 rounded-lg">
                                            <p className="text-sm text-gray-500 mb-3">Nhận nhắc nhở qua:</p>
                                            <div className="flex flex-wrap gap-3">
                                                {formData.nhan_thong_bao && (
                                                    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm">
                                                        <Bell className="w-4 h-4" />
                                                        Thông báo hệ thống
                                                    </span>
                                                )}
                                                {formData.nhan_email && (
                                                    <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm">
                                                        <Mail className="w-4 h-4" />
                                                        Email
                                                    </span>
                                                )}
                                                {!formData.nhan_thong_bao && !formData.nhan_email && (
                                                    <span className="text-gray-500 text-sm">Không nhận nhắc nhở</span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Ghi chú */}
                                        {formData.ghi_chu && (
                                            <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
                                                <p className="text-sm text-gray-500 mb-1">Ghi chú</p>
                                                <p className="text-gray-700">{formData.ghi_chu}</p>
                                            </div>
                                        )}

                                        {/* Lưu ý quan trọng */}
                                        <div className="mt-6 p-4 bg-yellow-50 border-2 border-yellow-200 rounded-lg">
                                            <div className="flex items-start gap-3">
                                                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                                                <div className="flex-1">
                                                    <p className="font-medium text-yellow-800 mb-2">Lưu ý quan trọng:</p>
                                                    <ul className="text-sm text-yellow-700 space-y-1 list-disc list-inside">
                                                        <li>Chương trình sẽ được kích hoạt sau khi xác nhận</li>
                                                        <li>Hệ thống sẽ tự động tính toán lịch khám tiếp theo theo chu kỳ</li>
                                                        <li>Bạn sẽ nhận thông báo nhắc nhở trước mỗi lần khám</li>
                                                        <li>Có thể tạm dừng hoặc hủy chương trình bất kỳ lúc nào</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ✅ STEP 5: Thanh toán */}
                        {currentStep === 5 && (
                            <div className="space-y-6 animate-fadeIn">
                                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-blue-200">
                                    <div className="text-center mb-6">
                                        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full mb-4">
                                            <span className="text-4xl">💳</span>
                                        </div>
                                        <h4 className="text-2xl font-bold text-gray-800 mb-2">
                                            Thanh toán gói khám định kỳ
                                        </h4>
                                        <p className="text-gray-600">
                                            Vui lòng thanh toán để kích hoạt chương trình khám định kỳ
                                        </p>
                                    </div>

                                    {/* Thông tin thanh toán */}
                                    <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
                                        <h5 className="font-semibold text-gray-800 mb-4 pb-3 border-b">
                                            📋 Thông tin đơn hàng
                                        </h5>

                                        <div className="space-y-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-600">Loại khám:</span>
                                                <span className="font-medium text-gray-800">{formData.loai_kham_dinh_ky}</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-600">Chu kỳ:</span>
                                                <span className="font-medium text-gray-800">{formData.chu_ky} tháng/lần</span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <span className="text-gray-600">Bác sĩ:</span>
                                                <span className="font-medium text-gray-800">
                                                    {danhSachBacSi.find(bs => bs.id === parseInt(formData.bac_si_id))?.ho_ten || '--'}
                                                </span>
                                            </div>

                                            <div className="border-t-2 border-dashed border-gray-200 my-4"></div>

                                            <div className="flex justify-between items-center text-lg">
                                                <span className="font-semibold text-gray-800">Tổng cộng:</span>
                                                <span className="text-3xl font-bold text-blue-600">
                                                    {(() => {
                                                        const chu_ky = formData.chu_ky;
                                                        if (chu_ky === 1) return '250,000';
                                                        if (chu_ky === 3) return '700,000';
                                                        if (chu_ky === 6) return '1,350,000';
                                                        if (chu_ky === 12) return '2,500,000';
                                                        return '250,000';
                                                    })()}đ
                                                </span>
                                            </div>

                                            {formData.chu_ky > 1 && (
                                                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                                                    <p className="text-sm text-green-700 flex items-center gap-2">
                                                        <CheckCircle2 className="w-4 h-4" />
                                                        <span>
                                                            Tiết kiệm {formData.chu_ky === 3 ? '7%' : formData.chu_ky === 6 ? '10%' : '17%'}
                                                            {' '}so với thanh toán hàng tháng!
                                                        </span>
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Phương thức thanh toán */}
                                    <div className="bg-white rounded-xl p-6 shadow-sm">
                                        <h5 className="font-semibold text-gray-800 mb-4">
                                            💰 Phương thức thanh toán
                                        </h5>

                                        <div className="space-y-3">
                                            <div className="p-4 border-2 border-blue-300 bg-blue-50 rounded-lg">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                                                        <span className="text-2xl">🏦</span>
                                                    </div>
                                                    <div className="flex-1">
                                                        <p className="font-semibold text-gray-800">VNPay</p>
                                                        <p className="text-sm text-gray-600">Thanh toán qua cổng VNPay</p>
                                                    </div>
                                                    <div className="text-blue-600">
                                                        <CheckCircle2 className="w-6 h-6" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                            <div className="flex items-start gap-3">
                                                <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                                                <div className="text-sm text-yellow-800">
                                                    <p className="font-medium mb-1">Lưu ý khi thanh toán:</p>
                                                    <ul className="list-disc list-inside space-y-1 text-yellow-700">
                                                        <li>Bạn sẽ được chuyển đến trang VNPay để thanh toán</li>
                                                        <li>Chương trình khám định kỳ sẽ được kích hoạt sau khi thanh toán thành công</li>
                                                        <li>Vui lòng không đóng trình duyệt trong quá trình thanh toán</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ✅ Navigation Buttons */}
                        <div className="flex gap-4 justify-between pt-4 border-t-2 border-gray-100">
                            {/* Left buttons */}
                            <div className="flex gap-3">
                                {currentStep > 1 ? (
                                    <button
                                        type="button"
                                        onClick={prevStep}
                                        className="flex items-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                        Quay lại
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowForm(false);
                                            resetForm();
                                        }}
                                        className="px-6 py-3 border-2 border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all"
                                    >
                                        Hủy
                                    </button>
                                )}
                            </div>

                            {/* Right buttons */}
                            <div>
                                {currentStep < steps.length ? (
                                    <button
                                        type="button"
                                        onClick={nextStep}
                                        disabled={!canProceedToNextStep()}
                                        className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Tiếp theo
                                        <ChevronRight className="w-5 h-5" />
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleThanhToan}
                                        disabled={loading}
                                        className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all disabled:opacity-50 shadow-lg"
                                    >
                                        {loading ? (
                                            <>
                                                <span className="animate-spin">⏳</span>
                                                Đang xử lý...
                                            </>
                                        ) : (
                                            <>
                                                <span>💳</span>
                                                Thanh toán VNPay
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>
                    </form>
                </div>
            )}

            {/* Danh sách */}
            <div className="space-y-4">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                        <p className="text-gray-500 mt-4">Đang tải...</p>
                    </div>
                ) : danhSach.length === 0 ? (
                    <div className="bg-white rounded-2xl border-2 border-gray-100 p-12 text-center">
                        <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 text-lg">Chưa có chương trình khám định kỳ nào</p>
                        <p className="text-gray-400 text-sm mt-2">Hãy đăng ký để theo dõi sức khỏe định kỳ</p>
                    </div>
                ) : (
                    <>
                        {/* Hiển thị số lượng */}
                        <div className="text-sm text-gray-600 mb-4">
                            Hiển thị {((currentPage - 1) * itemsPerPage) + 1} - {Math.min(currentPage * itemsPerPage, danhSach.length)} trong tổng số {danhSach.length} chương trình
                        </div>

                        {danhSach
                            .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
                            .map((item) => (
                                <div
                                    key={item.id}
                                    className="bg-white rounded-2xl border-2 border-gray-100 p-6 hover:shadow-lg transition-all"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="p-2 bg-blue-50 rounded-xl">
                                                    <Heart className="w-6 h-6 text-blue-600" />
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-semibold text-gray-800">
                                                        {item.loai_kham_dinh_ky}
                                                    </h3>
                                                    <p className="text-sm text-gray-500">
                                                        Chu kỳ: {item.chu_ky} tháng/lần
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4 mt-4">
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>Bắt đầu: {new Date(item.ngay_bat_dau).toLocaleDateString('vi-VN')}</span>
                                                </div>
                                                {item.ngay_kham_tiep_theo && (
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <Clock className="w-4 h-4" />
                                                        <span>Tiếp theo: {new Date(item.ngay_kham_tiep_theo).toLocaleDateString('vi-VN')}</span>
                                                    </div>
                                                )}
                                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Activity className="w-4 h-4" />
                                                    <span>Đã khám: {item.so_lan_da_kham} lần</span>
                                                </div>
                                                {item.chuyenKhoa && (
                                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                                        <span>CK: {item.chuyenKhoa.ten_chuyen_khoa}</span>
                                                    </div>
                                                )}
                                            </div>

                                            {item.ghi_chu && (
                                                <p className="mt-3 text-sm text-gray-500 italic">
                                                    {item.ghi_chu}
                                                </p>
                                            )}
                                        </div>

                                        <div className="flex flex-col items-end gap-3">
                                            <span className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${getTrangThaiColor(item.trang_thai)}`}>
                                                {getTrangThaiIcon(item.trang_thai)}
                                                {item.trang_thai}
                                            </span>

                                            {item.trang_thai === 'Đang hoạt động' && (
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleThayDoiTrangThai(item.id, 'Tạm dừng')}
                                                        className="p-2 text-yellow-600 hover:bg-yellow-50 rounded-lg transition-all"
                                                        title="Tạm dừng"
                                                    >
                                                        <Pause className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleThayDoiTrangThai(item.id, 'Đã hủy')}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                        title="Hủy"
                                                    >
                                                        <XCircle className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            )}

                                            {item.trang_thai === 'Tạm dừng' && (
                                                <button
                                                    onClick={() => handleThayDoiTrangThai(item.id, 'Đang hoạt động')}
                                                    className="px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
                                                >
                                                    Kích hoạt lại
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}

                        {/* Phân trang */}
                        {danhSach.length > itemsPerPage && (
                            <div className="flex items-center justify-center gap-2 mt-8 pb-8">
                                <button
                                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                    disabled={currentPage === 1}
                                    className="p-2 rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>

                                <div className="flex gap-2">
                                    {Array.from({ length: Math.ceil(danhSach.length / itemsPerPage) }, (_, i) => i + 1).map((page) => (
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
                                    onClick={() => setCurrentPage(prev => Math.min(Math.ceil(danhSach.length / itemsPerPage), prev + 1))}
                                    disabled={currentPage === Math.ceil(danhSach.length / itemsPerPage)}
                                    className="p-2 rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default KhamDinhKy;
