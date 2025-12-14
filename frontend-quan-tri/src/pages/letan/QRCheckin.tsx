import React, { useState, useEffect, useRef } from 'react';
import { toast } from 'react-toastify';
import checkinApi from '../../api/checkinApi';
import {
    QrCodeIcon,
    CheckCircleIcon,
    UserIcon,
    CalendarIcon,
    ClockIcon,
    PhoneIcon,
    CameraIcon,
    PhotoIcon,
} from '@heroicons/react/24/outline';

// Sử dụng html5-qrcode để quét QR từ camera
import { Html5Qrcode } from 'html5-qrcode';
// Sử dụng jsqr để decode QR từ ảnh
import jsQR from 'jsqr';

interface PatientInfo {
    lich_kham: {
        id: number;
        ma_dat_lich: string;
        ngay_kham: string;
        gio_kham: string;
        trang_thai: string;
        ly_do_kham: string;
        loai_dich_vu: string;
    };
    benh_nhan: {
        id: number;
        ho_ten: string;
        so_dien_thoai: string;
        ngay_sinh: string;
        gioi_tinh: string;
    };
    bac_si: {
        id: number;
        ho_ten: string;
        chuyen_khoa: string;
    };
    is_today: boolean;
    can_checkin: boolean;
}

const QRCheckin: React.FC = () => {
    const [patientInfo, setPatientInfo] = useState<PatientInfo | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [ghiChu, setGhiChu] = useState('');
    const [loading, setLoading] = useState(false);
    const [manualInput, setManualInput] = useState('');
    const [inputMode, setInputMode] = useState<'camera' | 'manual' | 'upload'>('upload');
    const [isScanning, setIsScanning] = useState(false);
    const html5QrCodeRef = useRef<Html5Qrcode | null>(null);

    // Cleanup khi component unmount
    useEffect(() => {
        return () => {
            stopScanning();
        };
    }, []);

    // Bắt đầu quét QR bằng camera
    const startScanning = async () => {
        try {
            const html5QrCode = new Html5Qrcode('qr-reader');
            html5QrCodeRef.current = html5QrCode;

            await html5QrCode.start(
                { facingMode: 'environment' },
                {
                    fps: 10,
                    qrbox: { width: 250, height: 250 },
                },
                (decodedText) => {
                    console.log('QR Code detected:', decodedText);
                    stopScanning();
                    verifyQRData(decodedText);
                },
                (errorMessage) => {
                    // Lỗi quét (bình thường khi chưa thấy QR)
                }
            );

            setIsScanning(true);
            toast.success('📷 Đã bật camera. Đưa mã QR vào khung hình.');
        } catch (err: any) {
            console.error('Lỗi khi bật camera:', err);
            toast.error('Không thể truy cập camera. Vui lòng kiểm tra quyền truy cập hoặc dùng "Tải ảnh".');
        }
    };

    // Dừng quét
    const stopScanning = async () => {
        if (html5QrCodeRef.current && isScanning) {
            try {
                await html5QrCodeRef.current.stop();
                html5QrCodeRef.current = null;
                setIsScanning(false);
            } catch (err) {
                console.error('Lỗi khi dừng camera:', err);
            }
        }
    };

    // Xác thực dữ liệu QR với backend
    const verifyQRData = async (qrData: string) => {
        console.log('📥 === BẮT ĐẦU VERIFY QR ===');
        console.log('📦 Raw qrData:', qrData);
        console.log('📏 Độ dài:', qrData.length);
        console.log('🔤 Type:', typeof qrData);

        // Thử parse JSON
        try {
            const parsed = JSON.parse(qrData);
            console.log('✅ Parse JSON thành công:', parsed);
            console.log('   - ma_dat_lich:', parsed.ma_dat_lich);
            console.log('   - benh_nhan_id:', parsed.benh_nhan_id);
        } catch (e) {
            console.error('❌ KHÔNG PARSE ĐƯỢC JSON!');
            console.log('📝 QR chứa text thuần:', qrData);
        }

        console.log('🔑 Token:', localStorage.getItem('admin_token')?.substring(0, 20) + '...');
        console.log('👤 User:', localStorage.getItem('admin_user'));

        try {
            setLoading(true);
            const response = await checkinApi.verifyQRCode(qrData);
            console.log('Verify QR response:', response);

            if (response.success) {
                setPatientInfo(response.data);
                // Luôn hiển thị thông tin bệnh nhân, không quan tâm ngày
                toast.success(`✅ Tìm thấy thông tin: ${response.data.benh_nhan.ho_ten}`);

                // Cảnh báo nếu không phải hôm nay
                if (!response.data.is_today) {
                    setTimeout(() => {
                        toast.warning('⚠️ Lịch khám không phải hôm nay, chỉ xem thông tin');
                    }, 500);
                }
            } else {
                toast.error(response.message || 'Mã QR không hợp lệ');
            }
        } catch (error: any) {
            console.error('Lỗi xác thực QR:', error);

            // Xử lý lỗi 401 Unauthorized
            if (error.response?.status === 401) {
                toast.error('Token đã hết hạn. Vui lòng đăng nhập lại.');
                setTimeout(() => {
                    localStorage.removeItem('admin_token');
                    localStorage.removeItem('admin_user');
                    window.location.href = '/dang-nhap';
                }, 2000);
                return;
            }

            const errorMsg = error.response?.data?.message || error.message || 'Lỗi xác thực QR';
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    // Xác nhận check-in
    const handleConfirmCheckIn = async () => {
        if (!patientInfo) return;

        try {
            setLoading(true);
            const response = await checkinApi.confirmCheckIn(
                patientInfo.lich_kham.ma_dat_lich,
                patientInfo.benh_nhan.id,
                ghiChu
            );

            if (response.success) {
                toast.success('✅ Check-in thành công!');
                setShowModal(false);
                setPatientInfo(null);
                setGhiChu('');
                setManualInput('');
            } else {
                toast.error(response.message || 'Lỗi khi check-in');
            }
        } catch (error: any) {
            console.error('Lỗi check-in:', error);
            const errorMsg = error.response?.data?.message || error.message || 'Lỗi xác nhận check-in';
            toast.error(errorMsg);
        } finally {
            setLoading(false);
        }
    };

    // Xử lý nhập thủ công
    const handleManualVerify = () => {
        if (!manualInput.trim()) {
            toast.warning('Vui lòng nhập mã đặt lịch');
            return;
        }

        console.log('Manual input:', manualInput);

        // Tạo JSON data từ mã đặt lịch
        const qrData = JSON.stringify({
            ma_dat_lich: manualInput.trim()
        });

        verifyQRData(qrData);
    };

    // Xử lý upload ảnh QR
    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        console.log('handleFileUpload called');
        const file = event.target.files?.[0];
        if (!file) {
            console.log('Không có file nào được chọn');
            toast.warning('Vui lòng chọn một file ảnh');
            return;
        }

        console.log('File được chọn:', file.name, file.type, file.size);

        // Kiểm tra file có phải ảnh không
        if (!file.type.startsWith('image/')) {
            toast.error('Vui lòng chỉ chọn file ảnh (JPG, PNG, etc.)');
            return;
        }

        try {
            setLoading(true);
            toast.info('Đang xử lý ảnh...');

            // Đọc file thành image
            const img = new Image();
            const reader = new FileReader();

            reader.onload = (e) => {
                console.log('File đã được đọc thành công');
                img.onload = () => {
                    console.log('Image loaded, kích thước:', img.width, 'x', img.height);
                    // Tạo canvas để decode
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');

                    if (!ctx) {
                        console.error('Không lấy được canvas context');
                        toast.error('Không thể xử lý ảnh');
                        setLoading(false);
                        return;
                    }

                    canvas.width = img.width;
                    canvas.height = img.height;
                    ctx.drawImage(img, 0, 0);

                    // Lấy image data
                    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

                    // Thử decode với nhiều cách khác nhau
                    console.log('Bắt đầu decode QR code... Kích thước:', canvas.width, 'x', canvas.height);

                    // Cách 1: Decode trực tiếp
                    let code = jsQR(imageData.data, imageData.width, imageData.height, {
                        inversionAttempts: "dontInvert",
                    });

                    // Cách 2: Thử với inverted colors
                    if (!code) {
                        console.log('Thử decode với inverted colors...');
                        code = jsQR(imageData.data, imageData.width, imageData.height, {
                            inversionAttempts: "invertFirst",
                        });
                    }

                    // Cách 3: Thử với attempted inversion
                    if (!code) {
                        console.log('Thử decode với attempted inversion...');
                        code = jsQR(imageData.data, imageData.width, imageData.height, {
                            inversionAttempts: "attemptBoth",
                        });
                    }

                    if (code) {
                        console.log('✅ Đã decode thành công! Raw data:', code.data);
                        toast.success('Đã tìm thấy mã QR!');
                        // GỬI NGAY, KHÔNG VALIDATION
                        verifyQRData(code.data);
                    } else {
                        console.warn('⚠️ Không tìm thấy QR code trong ảnh');
                        toast.error('Không tìm thấy mã QR trong ảnh. Vui lòng thử ảnh khác hoặc nhập thủ công.');
                    }
                    setLoading(false);
                };

                img.src = e.target?.result as string;
            };

            reader.readAsDataURL(file);
        } catch (error) {
            console.error('Lỗi xử lý ảnh:', error);
            toast.error('Lỗi khi xử lý ảnh');
            setLoading(false);
        }
    };

    // Xử lý upload ảnh QR lên server (phương án dự phòng)
    const handleFileUploadServer = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            toast.warning('Vui lòng chọn một file ảnh');
            return;
        }

        if (!file.type.startsWith('image/')) {
            toast.error('Vui lòng chỉ chọn file ảnh (JPG, PNG, etc.)');
            return;
        }

        try {
            setLoading(true);
            toast.info('Đang upload và xử lý ảnh...');

            const response = await checkinApi.verifyQRCodeImage(file);

            if (response.success) {
                setPatientInfo(response.data);
                toast.success(`✅ Tìm thấy thông tin: ${response.data.benh_nhan.ho_ten}`);

                if (!response.data.is_today) {
                    setTimeout(() => {
                        toast.warning('⚠️ Lịch khám không phải hôm nay, chỉ xem thông tin');
                    }, 500);
                }
            } else {
                toast.error(response.message || 'Không thể đọc QR từ ảnh');
            }
        } catch (error: any) {
            console.error('Lỗi upload ảnh QR:', error);
            const errorMsg = error.response?.data?.message || error.message || 'Lỗi khi xử lý ảnh QR';
            toast.error(errorMsg);
        } finally {
            setLoading(false);
            event.target.value = '';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-primary-teal bg-opacity-20 p-4 rounded-2xl">
                            <QrCodeIcon className="text-primary-teal w-12 h-12" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-800">Check-in bằng QR Code</h1>
                            <p className="text-gray-600 mt-1">
                                Quét mã QR từ email hoặc tin nhắn của bệnh nhân để check-in nhanh chóng
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Scanner Section */}
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-gray-800">Quét / Nhập mã QR</h2>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => {
                                        stopScanning();
                                        setInputMode('upload');
                                    }}
                                    className={`text-sm px-3 py-2 rounded-lg transition-colors flex items-center gap-1 ${inputMode === 'upload'
                                        ? ''
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                    style={inputMode === 'upload' ? { background: '#0d9488', color: '#ffffff' } : {}}
                                >
                                    <PhotoIcon className="w-4 h-4" />
                                    Tải ảnh
                                </button>
                                <button
                                    onClick={() => {
                                        stopScanning();
                                        setInputMode('camera');
                                    }}
                                    className={`text-sm px-3 py-2 rounded-lg transition-colors flex items-center gap-1 ${inputMode === 'camera'
                                        ? ''
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                    style={inputMode === 'camera' ? { background: '#0d9488', color: '#ffffff' } : {}}
                                >
                                    <CameraIcon className="w-4 h-4" />
                                    Camera
                                </button>
                                <button
                                    onClick={() => {
                                        stopScanning();
                                        setInputMode('manual');
                                    }}
                                    className={`text-sm px-3 py-2 rounded-lg transition-colors ${inputMode === 'manual'
                                        ? ''
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                    style={inputMode === 'manual' ? { background: '#0d9488', color: '#ffffff' } : {}}
                                >
                                    📝 Nhập
                                </button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {inputMode === 'upload' ? (
                                <div>
                                    <label className="block cursor-pointer">
                                        <div className="border-2 border-dashed border-primary-teal rounded-xl p-8 text-center hover:bg-primary-50 transition-colors">
                                            <PhotoIcon className="w-20 h-20 mx-auto text-primary-teal mb-4" />
                                            <p className="text-lg font-semibold text-gray-800 mb-2">
                                                Tải ảnh QR Code lên
                                            </p>
                                            <p className="text-sm text-gray-500 mb-3">
                                                Chụp ảnh màn hình email hoặc chọn ảnh QR từ thiết bị
                                            </p>
                                            <div className="inline-block bg-primary-teal text-white px-6 py-2 rounded-lg font-medium">
                                                Chọn ảnh từ máy
                                            </div>
                                        </div>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={handleFileUploadServer}
                                            className="hidden"
                                            disabled={loading}
                                            onClick={(e) => {
                                                console.log('Input file clicked');
                                                // Reset value để có thể chọn lại cùng file
                                                (e.target as HTMLInputElement).value = '';
                                            }}
                                        />
                                    </label>

                                    <div className="mt-4 bg-green-50 border-l-4 border-green-400 p-4 rounded">
                                        <h3 className="font-semibold text-green-800 mb-2">✨ Cách dễ nhất!</h3>
                                        <ul className="text-sm text-green-700 space-y-1">
                                            <li>• Bệnh nhân mở email trên điện thoại</li>
                                            <li>• Chụp màn hình phần có mã QR</li>
                                            <li>• Gửi ảnh cho lễ tân (Zalo/Email)</li>
                                            <li>• Lễ tân tải ảnh lên → Tự động check-in!</li>
                                        </ul>
                                    </div>

                                    <div className="mt-4 bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                                        <h3 className="font-semibold text-blue-800 mb-2">💡 Lưu ý</h3>
                                        <ul className="text-sm text-blue-700 space-y-1">
                                            <li>• Ảnh phải rõ nét, không bị mờ</li>
                                            <li>• Mã QR phải hiện đầy đủ trong ảnh</li>
                                            <li>• Hỗ trợ: JPG, PNG, JPEG</li>
                                        </ul>
                                    </div>
                                </div>
                            ) : inputMode === 'camera' ? (
                                <div>
                                    {/* Vùng hiển thị camera */}
                                    <div
                                        id="qr-reader"
                                        className="rounded-xl overflow-hidden border-2 border-gray-300"
                                        style={{ width: '100%' }}
                                    ></div>

                                    <div className="mt-4 flex gap-3">
                                        {!isScanning ? (
                                            <button
                                                onClick={startScanning}
                                                disabled={loading}
                                                className="flex-1 bg-gradient-to-r from-primary-cyan to-primary-teal text-white py-3 rounded-xl font-semibold hover:shadow-[0_8px_20px_rgba(125,211,192,0.4)] transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                                            >
                                                <CameraIcon className="w-5 h-5" />
                                                Bật camera
                                            </button>
                                        ) : (
                                            <button
                                                onClick={stopScanning}
                                                className="flex-1 bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition-colors"
                                            >
                                                Dừng quét
                                            </button>
                                        )}
                                    </div>

                                    <div className="mt-4 bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                                        <h3 className="font-semibold text-blue-800 mb-2">📷 Hướng dẫn quét</h3>
                                        <ul className="text-sm text-blue-700 space-y-1">
                                            <li>• Nhấn "Bật camera" để bắt đầu</li>
                                            <li>• Đưa mã QR vào khung hình màu đỏ</li>
                                            <li>• Giữ camera ổn định, không rung lắc</li>
                                            <li>• Hệ thống tự động nhận diện và check-in</li>
                                        </ul>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Nhập mã QR hoặc mã đặt lịch
                                            </label>
                                            <input
                                                type="text"
                                                value={manualInput}
                                                onChange={(e) => setManualInput(e.target.value)}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter') handleManualVerify();
                                                }}
                                                placeholder="Ví dụ: DL-202312-0001"
                                                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-teal focus:border-transparent"
                                                disabled={loading}
                                            />
                                        </div>

                                        <button
                                            onClick={handleManualVerify}
                                            disabled={loading || !manualInput.trim()}
                                            className="w-full bg-gradient-to-r from-primary-cyan to-primary-teal text-white py-3 rounded-xl font-semibold hover:shadow-[0_8px_20px_rgba(125,211,192,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {loading ? 'Đang xử lý...' : '🔍 Kiểm tra'}
                                        </button>
                                    </div>

                                    <div className="mt-4 bg-amber-50 border-l-4 border-amber-400 p-4 rounded">
                                        <h3 className="font-semibold text-amber-800 mb-2">💡 Gợi ý</h3>
                                        <ul className="text-sm text-amber-700 space-y-1">
                                            <li>• Bệnh nhân có thể đọc mã từ email</li>
                                            <li>• Hoặc nhập số điện thoại tìm kiếm</li>
                                            <li>• Mã có dạng: DL-YYYYMM-XXXX</li>
                                        </ul>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Patient Info Display */}
                    <div className="bg-white rounded-2xl shadow-lg p-6">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Thông tin bệnh nhân</h2>

                        {patientInfo ? (
                            <div className="space-y-4">
                                {/* MÃ ĐẶT LỊCH - HIỂN THỊ ĐẦU TIÊN */}
                                <div className="p-5 rounded-xl text-center shadow-lg" style={{ background: 'linear-gradient(to right, #0d9488, #0891b2)' }}>
                                    <p className="text-sm mb-2 font-medium" style={{ color: '#ffffff' }}>Mã đặt lịch của bạn</p>
                                    <p className="text-3xl font-bold tracking-widest" style={{ color: '#ffffff' }}>
                                        {patientInfo.lich_kham.ma_dat_lich}
                                    </p>
                                </div>

                                <div className="bg-gradient-to-r from-primary-50 to-primary-100 p-4 rounded-xl">
                                    <div className="flex items-center gap-3 mb-3">
                                        <UserIcon className="w-6 h-6 text-primary-teal" />
                                        <div>
                                            <p className="text-xs text-gray-600">Họ tên bệnh nhân</p>
                                            <p className="font-bold text-lg text-gray-800">
                                                {patientInfo.benh_nhan.ho_ten}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 mb-3">
                                        <PhoneIcon className="w-6 h-6 text-primary-teal" />
                                        <div>
                                            <p className="text-xs text-gray-600">Số điện thoại</p>
                                            <p className="font-semibold text-gray-800">
                                                {patientInfo.benh_nhan.so_dien_thoai}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3 mb-3">
                                        <CalendarIcon className="w-6 h-6 text-primary-teal" />
                                        <div>
                                            <p className="text-xs text-gray-600">Ngày khám</p>
                                            <p className="font-semibold text-gray-800">
                                                {new Date(patientInfo.lich_kham.ngay_kham).toLocaleDateString('vi-VN')}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <ClockIcon className="w-6 h-6 text-primary-teal" />
                                        <div>
                                            <p className="text-xs text-gray-600">Giờ khám</p>
                                            <p className="font-semibold text-gray-800">
                                                {patientInfo.lich_kham.gio_kham}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gray-50 p-4 rounded-xl">
                                    <p className="text-sm text-gray-600 mb-1">Bác sĩ khám</p>
                                    <p className="font-semibold text-gray-800">{patientInfo.bac_si.ho_ten}</p>
                                    {patientInfo.bac_si.chuyen_khoa && patientInfo.bac_si.chuyen_khoa !== 'Chưa có' && (
                                        <p className="text-sm text-primary-teal">{patientInfo.bac_si.chuyen_khoa}</p>
                                    )}
                                </div>

                                {!patientInfo.is_today && (
                                    <div className="bg-red-50 border-2 border-red-500 p-4 rounded-xl">
                                        <p className="text-base text-red-700 font-bold text-center">
                                            🚫 LỊCH KHÁM KHÔNG PHẢI HÔM NAY
                                        </p>
                                        <p className="text-sm text-red-600 text-center mt-1">
                                            Ngày khám: {new Date(patientInfo.lich_kham.ngay_kham).toLocaleDateString('vi-VN')}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                                <QrCodeIcon className="w-20 h-20 mb-4 opacity-50" />
                                <p className="text-lg">Chưa có thông tin bệnh nhân</p>
                                <p className="text-sm">Vui lòng quét mã QR hoặc nhập thủ công</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Modal xác nhận */}
            {showModal && patientInfo && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <CheckCircleIcon className="w-10 h-10 text-primary-teal" />
                            <div>
                                <h3 className="text-xl font-bold text-gray-800">Xác nhận Check-in</h3>
                                <p className="text-sm text-gray-600">
                                    {patientInfo.benh_nhan.ho_ten}
                                </p>
                                <p className="text-xs text-gray-500">
                                    Mã đặt lịch: <span className="font-semibold">{patientInfo.lich_kham.ma_dat_lich}</span>
                                </p>
                            </div>
                        </div>

                        {!patientInfo.can_checkin ? (
                            <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded mb-4">
                                <p className="text-sm text-red-700 font-medium">
                                    {!patientInfo.is_today
                                        ? '⚠️ Không thể check-in: Lịch khám không phải hôm nay'
                                        : '⚠️ Lịch khám không ở trạng thái có thể check-in'}
                                </p>
                            </div>
                        ) : (
                            <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded mb-4">
                                <p className="text-sm text-green-700 font-medium">
                                    ✅ Sẵn sàng check-in
                                </p>
                            </div>
                        )}

                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    setPatientInfo(null);
                                    setGhiChu('');
                                }}
                                className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                            >
                                Hủy
                            </button>
                            {patientInfo.can_checkin && (
                                <button
                                    onClick={handleConfirmCheckIn}
                                    disabled={loading}
                                    className="flex-1 px-4 py-3 bg-gradient-to-r from-primary-cyan to-primary-teal text-white rounded-xl font-semibold hover:shadow-[0_8px_20px_rgba(125,211,192,0.4)] transition-all duration-300 disabled:opacity-50"
                                >
                                    {loading ? 'Đang xử lý...' : '✅ Xác nhận'}
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default QRCheckin;
