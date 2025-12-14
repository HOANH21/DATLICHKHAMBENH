import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import bacSiApi from '@/api/bacSiApi';
import {
    Users,
    Award,
    Star,
    Phone,
    Mail,
    MapPin,
    Calendar,
    Clock,
    DollarSign,
    Heart,
    ArrowLeft,
    CheckCircle,
    Loader2,
    MessageCircle
} from 'lucide-react';

const BacSiDetail = () => {
    const { id } = useParams<{ id: string }>();
    const [bacSi, setBacSi] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBacSiDetail();
    }, [id]);

    const fetchBacSiDetail = async () => {
        try {
            setLoading(true);
            const response: any = await bacSiApi.chiTiet(Number(id));

            let bacSiData = null;
            if (response?.success && response.data) {
                bacSiData = response.data;
            } else if (response) {
                bacSiData = response;
            }

            console.log('BacSi Detail Data:', bacSiData);
            setBacSi(bacSiData);
        } catch (error) {
            console.error('Error fetching doctor details:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
                <div className="text-center">
                    <Loader2 className="text-[#90CAF9] animate-spin mx-auto mb-4" size={48} />
                    <p className="text-[#757575] text-lg">Đang tải thông tin bác sĩ...</p>
                </div>
            </div>
        );
    }

    if (!bacSi) {
        return (
            <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
                <div className="text-center">
                    <Users className="text-[#757575] mx-auto mb-4" size={64} />
                    <h2 className="text-2xl font-semibold text-[#424242] mb-2">
                        Không tìm thấy thông tin bác sĩ
                    </h2>
                    <Link
                        to="/bac-si"
                        className="inline-flex items-center gap-2 text-[#90CAF9] hover:text-[#64B5F6] font-medium mt-4"
                    >
                        <ArrowLeft size={20} />
                        Quay lại danh sách
                    </Link>
                </div>
            </div>
        );
    }

    const hoTen = bacSi.ho_ten || bacSi.nguoiDung?.ho_ten || 'Chưa cập nhật';
    const email = bacSi.nguoiDung?.email || '';
    const sdt = bacSi.nguoiDung?.sdt || '';
    const chuyenKhoa = bacSi.chuyenKhoa?.ten_chuyen_khoa || 'Đa khoa';

    return (
        <div className="min-h-screen bg-[#F5F5F5]">
            {/* Header Section */}
            <section className="bg-gradient-to-br from-[#90CAF9] via-white to-[#A5D6A7] py-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    <Link
                        to="/bac-si"
                        className="inline-flex items-center gap-2 text-[#424242] hover:text-[#90CAF9] font-medium mb-8 transition-colors"
                    >
                        <ArrowLeft size={20} />
                        Quay lại danh sách bác sĩ
                    </Link>
                </div>
            </section>

            {/* Main Content */}
            <section className="container mx-auto max-w-6xl px-4 -mt-8 pb-16">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Sidebar - Doctor Info Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden sticky top-24">
                            {/* Avatar Section */}
                            <div className="relative">
                                {/* Background Header */}
                                <div className="h-56 bg-gradient-to-br from-[#90CAF9] via-[#B39DDB] to-[#A5D6A7] relative overflow-hidden">
                                    {bacSi.anh_dai_dien ? (
                                        <>
                                            {/* Blurred background */}
                                            <div
                                                className="absolute inset-0 bg-cover bg-center filter blur-2xl opacity-50 scale-110"
                                                style={{
                                                    backgroundImage: `url(http://localhost:5000${bacSi.anh_dai_dien})`
                                                }}
                                            />
                                            {/* Gradient overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/80" />
                                        </>
                                    ) : (
                                        <>
                                            <Users className="absolute text-white opacity-10 right-4 bottom-4" size={120} />
                                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/30" />
                                        </>
                                    )}
                                </div>

                                {/* Avatar Circle */}
                                <div className="absolute -bottom-20 left-1/2 transform -translate-x-1/2">
                                    <div className="relative">
                                        {/* Glow effect */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#90CAF9] to-[#A5D6A7] rounded-full blur-xl opacity-40 animate-pulse" />

                                        {/* Main avatar */}
                                        <div className="relative w-40 h-40 rounded-full overflow-hidden border-[6px] border-white shadow-[0_15px_50px_rgba(0,0,0,0.15)] bg-white">
                                            {bacSi.anh_dai_dien ? (
                                                <img
                                                    src={`http://localhost:5000${bacSi.anh_dai_dien}`}
                                                    alt={hoTen}
                                                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#90CAF9] to-[#A5D6A7]">
                                                    <Users className="text-white" size={80} />
                                                </div>
                                            )}
                                        </div>

                                        {/* Status badge */}
                                        <div className="absolute bottom-2 right-2 w-8 h-8 bg-[#4CAF50] rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                                            <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Info Section */}
                            <div className="pt-24 px-6 pb-6 text-center">
                                <h1 className="text-2xl font-bold text-[#424242] mb-1">
                                    {hoTen}
                                </h1>
                                <p className="text-[#90CAF9] font-semibold mb-1">{chuyenKhoa}</p>
                                <p className="text-[#757575] text-sm mb-6">Bệnh viện Bình Dương</p>

                                {/* Rating */}
                                <div className="flex items-center justify-center gap-2 mb-6">
                                    <div className="flex">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star
                                                key={i}
                                                className="text-[#FFB74D] fill-[#FFB74D]"
                                                size={18}
                                            />
                                        ))}
                                    </div>
                                    <span className="font-semibold text-[#424242]">5.0</span>
                                    <span className="text-sm text-[#757575]">(24 đánh giá)</span>
                                </div>

                                {/* Contact Info */}
                                <div className="space-y-4 mb-6">
                                    {sdt && (
                                        <a
                                            href={`tel:${sdt}`}
                                            className="flex items-center gap-3 p-4 bg-[#F5F5F5] rounded-2xl hover:bg-[#90CAF9] hover:bg-opacity-10 transition-all duration-300 group"
                                        >
                                            <div className="w-10 h-10 bg-[#A5D6A7] bg-opacity-20 rounded-full flex items-center justify-center group-hover:bg-[#A5D6A7] group-hover:bg-opacity-100 transition-all">
                                                <Phone className="text-[#A5D6A7] group-hover:text-white" size={20} />
                                            </div>
                                            <span className="text-[#424242] font-medium">{sdt}</span>
                                        </a>
                                    )}
                                    {email && (
                                        <a
                                            href={`mailto:${email}`}
                                            className="flex items-center gap-3 p-4 bg-[#F5F5F5] rounded-2xl hover:bg-[#90CAF9] hover:bg-opacity-10 transition-all duration-300 group"
                                        >
                                            <div className="w-10 h-10 bg-[#90CAF9] bg-opacity-20 rounded-full flex items-center justify-center group-hover:bg-[#90CAF9] group-hover:bg-opacity-100 transition-all">
                                                <Mail className="text-[#90CAF9] group-hover:text-white" size={20} />
                                            </div>
                                            <span className="text-[#424242] font-medium truncate">{email}</span>
                                        </a>
                                    )}
                                </div>

                                {/* Action Buttons */}
                                <div className="space-y-3">
                                    <Link
                                        to={`/dat-lich?bacSiId=${bacSi.id}`}
                                        className="flex items-center justify-center gap-2 w-full bg-[#FFB74D] text-white py-4 rounded-full font-semibold hover:bg-[#FFA726] transition-all duration-300 shadow-[0_8px_20px_rgba(255,183,77,0.3)] hover:shadow-[0_12px_30px_rgba(255,183,77,0.4)] hover:scale-105"
                                    >
                                        <Calendar size={20} />
                                        Đặt lịch khám
                                    </Link>
                                    <button className="flex items-center justify-center gap-2 w-full bg-[#90CAF9] text-white py-4 rounded-full font-semibold hover:bg-[#64B5F6] transition-all duration-300 shadow-[0_8px_20px_rgba(144,202,249,0.3)] hover:shadow-[0_12px_30px_rgba(144,202,249,0.4)] hover:scale-105">
                                        <MessageCircle size={20} />
                                        Nhắn tin
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Overview Card */}
                        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8">
                            <h2 className="text-2xl font-bold text-[#424242] mb-6 flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-[#90CAF9] to-[#A5D6A7] rounded-xl flex items-center justify-center">
                                    <Heart className="text-white" size={20} />
                                </div>
                                Tổng quan
                            </h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                {bacSi.so_nam_kinh_nghiem && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-[#FFB74D] bg-opacity-20 rounded-2xl flex items-center justify-center flex-shrink-0">
                                            <Award className="text-[#FFB74D]" size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-[#757575] mb-1">Kinh nghiệm</p>
                                            <p className="font-semibold text-[#424242] text-lg">
                                                {bacSi.so_nam_kinh_nghiem} năm
                                            </p>
                                        </div>
                                    </div>
                                )}
                                {bacSi.gia_kham && (
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-[#A5D6A7] bg-opacity-20 rounded-2xl flex items-center justify-center flex-shrink-0">
                                            <DollarSign className="text-[#A5D6A7]" size={24} />
                                        </div>
                                        <div>
                                            <p className="text-sm text-[#757575] mb-1">Giá khám</p>
                                            <p className="font-semibold text-[#424242] text-lg">
                                                {Number(bacSi.gia_kham).toLocaleString('vi-VN')} VNĐ
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Specialization Card */}
                        {bacSi.chuyen_mon && (
                            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8">
                                <h2 className="text-2xl font-bold text-[#424242] mb-6 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-[#A5D6A7] to-[#81C784] rounded-xl flex items-center justify-center">
                                        <Award className="text-white" size={20} />
                                    </div>
                                    Chuyên môn
                                </h2>
                                <p className="text-[#424242] leading-relaxed">{bacSi.chuyen_mon}</p>
                            </div>
                        )}

                        {/* Certificates Card */}
                        {bacSi.bang_cap && (
                            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8">
                                <h2 className="text-2xl font-bold text-[#424242] mb-6 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-[#FFB74D] to-[#FFA726] rounded-xl flex items-center justify-center">
                                        <Award className="text-white" size={20} />
                                    </div>
                                    Bằng cấp & Chứng chỉ
                                </h2>
                                <div className="space-y-3">
                                    {bacSi.bang_cap.split(',').map((cert: string, index: number) => (
                                        <div key={index} className="flex items-start gap-3">
                                            <CheckCircle className="text-[#A5D6A7] flex-shrink-0 mt-1" size={20} />
                                            <p className="text-[#424242]">{cert.trim()}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Description Card */}
                        {bacSi.mo_ta && (
                            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8">
                                <h2 className="text-2xl font-bold text-[#424242] mb-6 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] rounded-xl flex items-center justify-center">
                                        <MessageCircle className="text-white" size={20} />
                                    </div>
                                    Giới thiệu
                                </h2>
                                <p className="text-[#424242] leading-relaxed whitespace-pre-line">
                                    {bacSi.mo_ta}
                                </p>
                            </div>
                        )}

                        {/* Schedule Info Card */}
                        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 bg-gradient-to-br from-[#90CAF9] to-[#A5D6A7] text-white">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center flex-shrink-0">
                                    <Clock className="text-white" size={24} />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold mb-2">Thời gian làm việc</h2>
                                    <p className="text-white text-opacity-90">
                                        Thứ 2 - Thứ 6: 8:00 - 17:00<br />
                                        Thứ 7: 8:00 - 12:00
                                    </p>
                                </div>
                            </div>
                            <Link
                                to={`/dat-lich?bacSiId=${bacSi.id}`}
                                className="flex items-center justify-center gap-2 w-full bg-white text-[#90CAF9] py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
                            >
                                <Calendar size={20} />
                                Đặt lịch ngay
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BacSiDetail;
