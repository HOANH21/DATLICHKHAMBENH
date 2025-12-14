import { useParams, Link, useNavigate } from 'react-router-dom';
import {
    ArrowLeft,
    Calendar,
    Heart,
    Baby,
    Eye,
    Stethoscope,
    Activity,
    User,
    Star,
    Clock,
    Award,
    Phone,
    Brain,
    Bone,
    HeartPulse,
    Users,
    Loader2,
    TrendingUp
} from 'lucide-react';
import { useState, useEffect } from 'react';
import chuyenKhoaApi from '@/api/chuyenKhoaApi';
import bacSiApi from '@/api/bacSiApi';

const ChuyenKhoaDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [chuyenKhoa, setChuyenKhoa] = useState<any>(null);
    const [bacSis, setBacSis] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const iconMap: any = {
        'Heart': Heart,
        'Brain': Brain,
        'Stethoscope': Stethoscope,
        'Activity': Activity,
        'Baby': Baby,
        'Eye': Eye,
        'Bone': Bone,
        'HeartPulse': HeartPulse,
    };

    useEffect(() => {
        if (id) {
            fetchChuyenKhoaDetail();
            fetchBacSis();
        }
    }, [id]);

    const fetchChuyenKhoaDetail = async () => {
        try {
            const response: any = await chuyenKhoaApi.chiTiet(parseInt(id!));
            const data = response?.success ? response.data : response;
            setChuyenKhoa(data);
        } catch (error) {
            console.error('Không thể tải thông tin chuyên khoa:', error);
        }
    };

    const fetchBacSis = async () => {
        try {
            const response: any = await bacSiApi.layDanhSach();
            let bacSiData = [];
            if (response?.success && Array.isArray(response.data)) {
                bacSiData = response.data;
            } else if (Array.isArray(response)) {
                bacSiData = response;
            }

            // Filter doctors by specialty
            const filtered = bacSiData.filter((bs: any) => {
                const ckId = bs.chuyen_khoa_id || bs.chuyenKhoa?.id || bs.ma_chuyen_khoa;
                return ckId && ckId.toString() === id;
            });

            setBacSis(filtered);
        } catch (error) {
            console.error('Lỗi tải bác sĩ:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA]">
                <div className="text-center">
                    <Loader2 className="animate-spin h-12 w-12 text-[#90CAF9] mx-auto mb-4" />
                    <p className="text-[#757575]">Đang tải thông tin chuyên khoa...</p>
                </div>
            </div>
        );
    }

    if (!chuyenKhoa) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA]">
                <div className="text-center">
                    <p className="text-[#757575] mb-4">Không tìm thấy thông tin chuyên khoa</p>
                    <Link to="/chuyen-khoa" className="text-[#90CAF9] hover:underline">
                        Quay lại danh sách chuyên khoa
                    </Link>
                </div>
            </div>
        );
    }

    const IconComponent = iconMap[chuyenKhoa.icon] || Stethoscope;

    return (
        <div className="min-h-screen bg-[#F5F5F5]">
            {/* Header */}
            <div className="bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] text-white">
                <div className="container mx-auto px-4 py-12">
                    <button
                        onClick={() => navigate('/')}
                        className="flex items-center gap-2 text-white/90 hover:text-white mb-8 transition-all duration-300 font-medium text-lg"
                    >
                        <ArrowLeft size={22} />
                        <span>Quay lại</span>
                    </button>

                    <div className="flex items-center gap-8">
                        <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-lg">
                            <IconComponent size={48} className="text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold mb-3">
                                Chuyên Khoa {chuyenKhoa.ten_chuyen_khoa}
                            </h1>
                            <p className="text-white/95 text-xl">
                                {chuyenKhoa.mo_ta}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 py-12">
                {/* Quick Actions */}
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 mb-10">
                    <div className="flex flex-wrap gap-4">
                        <Link
                            to="/dat-lich"
                            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white rounded-2xl hover:shadow-[0_8px_20px_rgba(144,202,249,0.4)] transition-all duration-300 font-semibold hover:-translate-y-0.5"
                        >
                            <Calendar size={22} />
                            Đặt lịch khám ngay
                        </Link>
                        <button className="flex items-center gap-2 px-8 py-4 border-2 border-[#90CAF9] text-[#90CAF9] rounded-2xl hover:bg-[#90CAF9] hover:bg-opacity-10 transition-all duration-300 font-semibold">
                            <Phone size={22} />
                            Liên hệ tư vấn
                        </button>
                    </div>
                </div>

                {/* Doctors List */}
                <div>
                    <h2 className="text-3xl font-bold text-[#424242] mb-8">
                        Đội Ngũ Bác Sĩ ({bacSis.length})
                    </h2>

                    {bacSis.length === 0 ? (
                        <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-16 text-center">
                            <Stethoscope size={64} className="mx-auto text-[#90CAF9] mb-6" />
                            <p className="text-[#757575] mb-6 text-lg">Hiện chưa có bác sĩ cho chuyên khoa này</p>
                            <Link
                                to="/"
                                className="text-[#90CAF9] hover:underline font-semibold text-lg"
                            >
                                Xem chuyên khoa khác
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {bacSis.map((bacSi) => {
                                const hoTen = bacSi.nguoiDung?.ho_ten || bacSi.ho_ten || 'Chưa cập nhật';
                                const anhDaiDien = bacSi.anh_dai_dien;
                                const imageUrl = anhDaiDien
                                    ? `http://localhost:5000/uploads/bacsi/${anhDaiDien}`
                                    : null;

                                return (
                                    <Link
                                        key={bacSi.id}
                                        to={`/bac-si/${bacSi.id}`}
                                        className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.12)] hover:-translate-y-2 transition-all duration-300 overflow-hidden group"
                                    >
                                        {/* Doctor Avatar */}
                                        <div className="relative h-64 overflow-hidden">
                                            {imageUrl ? (
                                                <>
                                                    {/* Blurred background */}
                                                    <div
                                                        className="absolute inset-0 bg-cover bg-center blur-xl scale-110"
                                                        style={{ backgroundImage: `url(${imageUrl})` }}
                                                    />
                                                    {/* Clear avatar */}
                                                    <div className="absolute inset-0 flex items-center justify-center">
                                                        <img
                                                            src={imageUrl}
                                                            alt={hoTen}
                                                            className="w-48 h-48 object-cover rounded-full border-4 border-white shadow-2xl relative z-10 group-hover:scale-105 transition-transform duration-500"
                                                        />
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="h-full bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] flex items-center justify-center">
                                                    <div className="w-48 h-48 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white shadow-2xl group-hover:scale-105 transition-transform duration-500">
                                                        <Users className="text-white" size={80} />
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Doctor Info */}
                                        <div className="p-6">
                                            <h3 className="text-xl font-bold text-[#424242] mb-3 group-hover:text-[#90CAF9] transition-colors">
                                                {hoTen}
                                            </h3>

                                            <div className="space-y-3 mb-4">
                                                <div className="flex items-center gap-2 text-sm text-[#757575]">
                                                    <Award size={18} className="text-[#90CAF9]" />
                                                    <span>{bacSi.hoc_vi || 'Bác sĩ'}</span>
                                                </div>

                                                <div className="flex items-center gap-2 text-sm text-[#757575]">
                                                    <Clock size={18} className="text-[#A5D6A7]" />
                                                    <span>{bacSi.kinh_nghiem || 10}+ năm kinh nghiệm</span>
                                                </div>

                                                <div className="flex items-center gap-2 text-sm">
                                                    <Star size={18} className="text-[#FFB74D] fill-[#FFB74D]" />
                                                    <span className="font-semibold text-[#424242]">
                                                        {bacSi.danh_gia_trung_binh || '4.8'}
                                                    </span>
                                                    <span className="text-[#757575]">
                                                        ({bacSi.so_luot_danh_gia || 0} đánh giá)
                                                    </span>
                                                </div>
                                            </div>

                                            {bacSi.mo_ta && (
                                                <p className="text-sm text-[#757575] mb-4 line-clamp-3">
                                                    {bacSi.mo_ta}
                                                </p>
                                            )}

                                            <div className="flex items-center justify-between pt-4 border-t-2 border-[#F5F5F5]">
                                                <div>
                                                    <p className="text-xs text-[#757575] font-medium">Giá khám</p>
                                                    <p className="text-xl font-bold text-[#A5D6A7]">
                                                        {bacSi.gia_kham ? parseInt(bacSi.gia_kham).toLocaleString('vi-VN') : '200,000'} đ
                                                    </p>
                                                </div>
                                                <button className="px-5 py-2.5 bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white rounded-2xl hover:shadow-[0_4px_15px_rgba(144,202,249,0.4)] transition-all duration-300 text-sm font-bold hover:-translate-y-0.5">
                                                    Xem chi tiết
                                                </button>
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Additional Info */}
                <div className="mt-12 bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] bg-opacity-10 rounded-3xl p-8 border-2 border-[#90CAF9] border-opacity-20">
                    <h3 className="text-2xl font-bold text-[#424242] mb-6">
                        Thông Tin Thêm
                    </h3>
                    <div className="grid md:grid-cols-2 gap-8 text-sm text-[#424242]">
                        <div>
                            <h4 className="font-bold mb-3 text-[#90CAF9] text-base">Thời gian làm việc:</h4>
                            <p className="mb-1">Thứ 2 - Thứ 7: 7:30 - 17:00</p>
                            <p>Chủ nhật: 8:00 - 12:00</p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-3 text-[#90CAF9] text-base">Liên hệ:</h4>
                            <p className="mb-1">Hotline: 1900-1234</p>
                            <p>Email: chuyenkhoa@binhduong.vn</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChuyenKhoaDetail;
