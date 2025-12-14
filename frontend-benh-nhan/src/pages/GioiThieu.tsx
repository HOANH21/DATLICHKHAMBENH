import {
    Building2,
    Users,
    Award,
    Heart,
    Target,
    Eye,
    Sparkles,
    Shield,
    Clock,
    TrendingUp,
    CheckCircle,
    Star,
    Calendar,
    Stethoscope,
    Activity,
    Phone,
    Mail,
    MapPin,
    Microscope,
    Zap,
    Wifi,
    Truck,
    Pill,
    HeartPulse,
    Baby,
    Brain,
    Bone,
    Syringe,
    ClipboardCheck,
    FileText,
    Bed,
    Cpu
} from 'lucide-react';

const GioiThieu = () => {
    const stats = [
        { icon: Building2, value: '30+', label: 'Năm hoạt động', color: 'from-blue-400 to-blue-600' },
        { icon: Users, value: '200+', label: 'Bác sĩ chuyên khoa', color: 'from-green-400 to-green-600' },
        { icon: Calendar, value: '50K+', label: 'Bệnh nhân/năm', color: 'from-orange-400 to-orange-600' },
        { icon: Star, value: '4.9/5', label: 'Đánh giá dịch vụ', color: 'from-purple-400 to-purple-600' },
    ];

    const values = [
        {
            icon: Heart,
            title: 'Tận tâm',
            description: 'Luôn đặt sức khỏe và sự hài lòng của bệnh nhân lên hàng đầu',
            color: 'from-pink-400 to-red-400'
        },
        {
            icon: Shield,
            title: 'Chuyên nghiệp',
            description: 'Đội ngũ y bác sĩ giàu kinh nghiệm, được đào tạo bài bản',
            color: 'from-blue-400 to-cyan-400'
        },
        {
            icon: Award,
            title: 'Chất lượng',
            description: 'Trang thiết bị hiện đại, quy trình điều trị chuẩn quốc tế',
            color: 'from-yellow-400 to-orange-400'
        },
        {
            icon: TrendingUp,
            title: 'Đổi mới',
            description: 'Không ngừng cải tiến, ứng dụng công nghệ y tế tiên tiến',
            color: 'from-purple-400 to-pink-400'
        },
    ];

    const achievements = [
        {
            year: '1995',
            title: 'Thành lập',
            description: 'Bệnh viện Bình Dương chính thức đi vào hoạt động'
        },
        {
            year: '2005',
            title: 'Mở rộng',
            description: 'Nâng cấp cơ sở hạ tầng, tăng quy mô lên 500 giường bệnh'
        },
        {
            year: '2015',
            title: 'Công nghệ',
            description: 'Đầu tư hệ thống máy móc hiện đại, ứng dụng AI trong chẩn đoán'
        },
        {
            year: '2025',
            title: 'Chuyển đổi số',
            description: 'Ra mắt hệ thống đặt lịch trực tuyến, hồ sơ bệnh án điện tử'
        },
    ];

    const departments = [
        { icon: Heart, name: 'Tim mạch', count: '25 BS' },
        { icon: Activity, name: 'Thần kinh', count: '20 BS' },
        { icon: Stethoscope, name: 'Nội khoa', count: '30 BS' },
        { icon: Users, name: 'Ngoại khoa', count: '28 BS' },
        { icon: Eye, name: 'Mắt', count: '15 BS' },
        { icon: Award, name: 'Nhi khoa', count: '22 BS' },
    ];

    const facilities = [
        {
            icon: Microscope,
            title: 'Phòng xét nghiệm',
            description: 'Hệ thống máy xét nghiệm tự động hiện đại, kết quả nhanh chóng và chính xác',
            color: 'from-blue-400 to-blue-600'
        },
        {
            icon: Bed,
            title: '500 Giường bệnh',
            description: 'Phòng bệnh tiện nghi, thoáng mát, đầy đủ tiện ích hiện đại',
            color: 'from-green-400 to-green-600'
        },
        {
            icon: Cpu,
            title: 'Máy CT, MRI',
            description: 'Thiết bị chẩn đoán hình ảnh thế hệ mới, độ phân giải cao',
            color: 'from-purple-400 to-purple-600'
        },
        {
            icon: HeartPulse,
            title: 'Phòng cấp cứu',
            description: 'Hoạt động 24/7 với đội ngũ bác sĩ chuyên khoa sẵn sàng',
            color: 'from-red-400 to-red-600'
        },
        {
            icon: Truck,
            title: 'Xe cứu thương',
            description: 'Đội xe cứu thương hiện đại, trang bị đầy đủ thiết bị cấp cứu',
            color: 'from-orange-400 to-orange-600'
        },
        {
            icon: Wifi,
            title: 'Hệ thống điện tử',
            description: 'Quản lý bệnh án điện tử, thanh toán không tiền mặt',
            color: 'from-cyan-400 to-cyan-600'
        },
    ];

    const services = [
        {
            icon: ClipboardCheck,
            title: 'Khám tổng quát',
            description: 'Gói khám sức khỏe toàn diện với các xét nghiệm cơ bản và chuyên sâu'
        },
        {
            icon: Syringe,
            title: 'Tiêm chủng',
            description: 'Dịch vụ tiêm phòng vaccine cho trẻ em và người lớn theo khuyến cáo'
        },
        {
            icon: Baby,
            title: 'Sản khoa',
            description: 'Chăm sóc thai sản an toàn, đội ngũ bác sĩ giàu kinh nghiệm'
        },
        {
            icon: Brain,
            title: 'Phẫu thuật',
            description: 'Phòng mổ vô trùng chuẩn quốc tế, kỹ thuật phẫu thuật tiên tiến'
        },
        {
            icon: Pill,
            title: 'Điều trị nội trú',
            description: 'Phòng bệnh hiện đại, chế độ dinh dưỡng khoa học'
        },
        {
            icon: FileText,
            title: 'Tư vấn y tế',
            description: 'Tư vấn sức khỏe trực tuyến, hỗ trợ 24/7'
        },
    ];

    const commitments = [
        {
            title: 'Chất lượng điều trị',
            points: [
                'Áp dụng quy trình điều trị chuẩn quốc tế',
                'Bác sĩ có chứng chỉ hành nghề hợp lệ',
                'Thuốc có nguồn gốc xuất xứ rõ ràng',
                'Theo dõi sát sao quá trình điều trị'
            ]
        },
        {
            title: 'An toàn bệnh nhân',
            points: [
                'Kiểm soát nhiễm khuẩn nghiêm ngặt',
                'Thiết bị y tế được khử trùng đúng quy định',
                'Hệ thống báo động khẩn cấp',
                'Bảo mật thông tin bệnh nhân tuyệt đối'
            ]
        },
        {
            title: 'Dịch vụ khách hàng',
            points: [
                'Thái độ phục vụ tận tình, chu đáo',
                'Hỗ trợ thanh toán linh hoạt',
                'Hướng dẫn sử dụng dịch vụ rõ ràng',
                'Giải đáp thắc mắc nhanh chóng'
            ]
        },
    ];

    return (
        <div className="bg-gradient-to-b from-white via-[#F8FFF9] to-white">
            {/* Hero Section - Gradient xanh lá nhạt như design */}
            <section className="relative overflow-hidden bg-gradient-to-br from-[#C8E6C9] via-[#E8F5E9] to-white py-16 md:py-24 px-4">
                {/* Decorative circles */}
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-[#81C784] opacity-5 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-[#66BB6A] opacity-5 rounded-full blur-3xl"></div>

                <div className="container mx-auto max-w-7xl relative z-10">
                    <div className="text-center space-y-8">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-[0_4px_20px_rgba(129,199,132,0.15)]">
                            <Sparkles className="text-[#66BB6A]" size={20} />
                            <span className="text-sm font-semibold text-[#2E7D32]">Hơn 30 năm phục vụ cộng đồng</span>
                        </div>

                        {/* Main heading */}
                        <div>
                            <h1 className="text-5xl md:text-7xl font-bold text-[#1B5E20] leading-tight mb-6">
                                Bệnh viện Bình Dương
                            </h1>
                            <p className="text-xl md:text-2xl text-[#4CAF50] font-medium mb-4">
                                Chăm sóc sức khỏe của bạn
                            </p>
                        </div>

                        <p className="text-lg md:text-xl text-[#616161] max-w-4xl mx-auto leading-relaxed">
                            Nơi sức khỏe được chăm sóc bởi đội ngũ y bác sĩ tận tâm,
                            trang thiết bị hiện đại và quy trình điều trị chuẩn quốc tế
                        </p>

                        {/* Stats Grid - Card style đẹp hơn */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-8 max-w-5xl mx-auto">
                            {stats.map((stat, index) => (
                                <div
                                    key={index}
                                    className="group bg-white rounded-2xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(76,175,80,0.15)] transition-all duration-300 hover:-translate-y-1 border border-gray-50"
                                >
                                    <div className={`w-14 h-14 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                                        <stat.icon className="text-white" size={26} />
                                    </div>
                                    <div className="text-3xl md:text-4xl font-bold bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] bg-clip-text text-transparent mb-2">
                                        {stat.value}
                                    </div>
                                    <div className="text-sm text-[#757575] font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section - Thông tin tổng quan */}
            <section className="py-16 md:py-24 px-4 bg-white">
                <div className="container mx-auto max-w-7xl">
                    <div className="text-center mb-16">
                        <div className="inline-block mb-4">
                            <span className="px-4 py-2 bg-gradient-to-r from-[#E8F5E9] to-[#C8E6C9] text-[#2E7D32] text-sm font-semibold rounded-full">
                                VỀ CHÚNG TÔI
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#1B5E20] mb-6">
                            Bệnh viện Bình Dương
                        </h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <div className="flex items-start gap-4 p-6 rounded-2xl hover:bg-gradient-to-r hover:from-[#F1F8E9] hover:to-white transition-all duration-300 group">
                                <div className="w-14 h-14 bg-gradient-to-br from-[#66BB6A] to-[#43A047] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <Building2 className="text-white" size={26} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-[#1B5E20] mb-2">Quy mô lớn</h3>
                                    <p className="text-[#616161] leading-relaxed">
                                        Với tổng diện tích hơn 20,000m², 500 giường bệnh, 15 khoa phòng chuyên sâu
                                        và hơn 200 bác sĩ giàu kinh nghiệm
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-6 rounded-2xl hover:bg-gradient-to-r hover:from-[#F1F8E9] hover:to-white transition-all duration-300 group">
                                <div className="w-14 h-14 bg-gradient-to-br from-[#FFA726] to-[#FB8C00] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <Award className="text-white" size={26} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-[#1B5E20] mb-2">Đạt chuẩn quốc tế</h3>
                                    <p className="text-[#616161] leading-relaxed">
                                        Được công nhận Bệnh viện hạng I, đạt chứng chỉ ISO 9001:2015 về quản lý chất lượng
                                        và nhiều giải thưởng y tế uy tín
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-6 rounded-2xl hover:bg-gradient-to-r hover:from-[#F1F8E9] hover:to-white transition-all duration-300 group">
                                <div className="w-14 h-14 bg-gradient-to-br from-[#42A5F5] to-[#1E88E5] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                                    <Users className="text-white" size={26} />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-[#1B5E20] mb-2">Phục vụ cộng đồng</h3>
                                    <p className="text-[#616161] leading-relaxed">
                                        Hơn 50,000 lượt bệnh nhân được khám và điều trị mỗi năm, với tỷ lệ hài lòng
                                        cao từ người bệnh và gia đình
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="bg-gradient-to-br from-[#C8E6C9] to-[#A5D6A7] rounded-3xl p-8 shadow-2xl">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                        <div className="text-5xl font-bold bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] bg-clip-text text-transparent mb-2">30+</div>
                                        <div className="text-sm text-[#424242] font-medium">Năm kinh nghiệm</div>
                                    </div>
                                    <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                        <div className="text-5xl font-bold bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] bg-clip-text text-transparent mb-2">500</div>
                                        <div className="text-sm text-[#424242] font-medium">Giường bệnh</div>
                                    </div>
                                    <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                        <div className="text-5xl font-bold bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] bg-clip-text text-transparent mb-2">15</div>
                                        <div className="text-sm text-[#424242] font-medium">Khoa phòng</div>
                                    </div>
                                    <div className="bg-white bg-opacity-90 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                        <div className="text-5xl font-bold bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] bg-clip-text text-transparent mb-2">200+</div>
                                        <div className="text-sm text-[#424242] font-medium">Bác sĩ</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-[#F1F8E9] to-white">
                <div className="container mx-auto max-w-7xl">
                    <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                        {/* Vision */}
                        <div className="group bg-white rounded-3xl p-10 md:p-12 shadow-[0_8px_30px_rgba(76,175,80,0.1)] hover:shadow-[0_12px_40px_rgba(76,175,80,0.2)] transition-all duration-300 hover:-translate-y-2 border border-green-50">
                            <div className="w-16 h-16 bg-gradient-to-br from-[#66BB6A] to-[#43A047] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                <Eye className="text-white" size={32} />
                            </div>
                            <h2 className="text-3xl font-bold text-[#1B5E20] mb-6">Tầm nhìn</h2>
                            <p className="text-[#616161] leading-relaxed text-lg">
                                Trở thành bệnh viện đa khoa hàng đầu tại khu vực miền Nam,
                                đạt chuẩn chất lượng quốc tế, cung cấp dịch vụ y tế toàn diện
                                với công nghệ hiện đại và đội ngũ chuyên môn cao.
                            </p>
                        </div>

                        {/* Mission */}
                        <div className="group bg-white rounded-3xl p-10 md:p-12 shadow-[0_8px_30px_rgba(76,175,80,0.1)] hover:shadow-[0_12px_40px_rgba(76,175,80,0.2)] transition-all duration-300 hover:-translate-y-2 border border-green-50">
                            <div className="w-16 h-16 bg-gradient-to-br from-[#FFA726] to-[#FB8C00] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                <Target className="text-white" size={32} />
                            </div>
                            <h2 className="text-3xl font-bold text-[#1B5E20] mb-6">Sứ mệnh</h2>
                            <p className="text-[#616161] leading-relaxed text-lg">
                                Chăm sóc sức khỏe cộng đồng với tinh thần "Lấy người bệnh làm trung tâm",
                                không ngừng nâng cao chất lượng dịch vụ, đào tạo nhân lực y tế chất lượng cao
                                và đóng góp vào sự phát triển y tế của đất nước.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Facilities Section - Cơ sở vật chất */}
            <section className="py-16 md:py-24 px-4 bg-white">
                <div className="container mx-auto max-w-7xl">
                    <div className="text-center mb-16">
                        <div className="inline-block mb-4">
                            <span className="px-4 py-2 bg-gradient-to-r from-[#E8F5E9] to-[#C8E6C9] text-[#2E7D32] text-sm font-semibold rounded-full">
                                CƠ SỞ VẬT CHẤT
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#1B5E20] mb-6">
                            Trang thiết bị hiện đại
                        </h2>
                        <p className="text-[#616161] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                            Đầu tư trang thiết bị y tế tiên tiến, đáp ứng mọi nhu cầu khám chữa bệnh
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {facilities.map((facility, index) => (
                            <div
                                key={index}
                                className="group bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(76,175,80,0.15)] transition-all duration-300 hover:-translate-y-2 border border-gray-50"
                            >
                                <div className={`w-16 h-16 bg-gradient-to-br ${facility.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                                    <facility.icon className="text-white" size={28} />
                                </div>
                                <h3 className="text-xl font-bold text-[#1B5E20] mb-3">
                                    {facility.title}
                                </h3>
                                <p className="text-[#616161] leading-relaxed">
                                    {facility.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 bg-gradient-to-br from-[#C8E6C9] to-[#E8F5E9] rounded-3xl p-8 md:p-12 shadow-lg">
                        <div className="grid md:grid-cols-3 gap-8 text-center">
                            <div className="group">
                                <div className="text-5xl font-bold bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">100%</div>
                                <p className="text-[#424242] font-medium">Thiết bị được bảo trì định kỳ</p>
                            </div>
                            <div className="group">
                                <div className="text-5xl font-bold bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">24/7</div>
                                <p className="text-[#424242] font-medium">Phòng cấp cứu hoạt động</p>
                            </div>
                            <div className="group">
                                <div className="text-5xl font-bold bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform duration-300">10+</div>
                                <p className="text-[#424242] font-medium">Phòng mổ vô trùng hiện đại</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section - Dịch vụ nổi bật */}
            <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-[#F1F8E9] to-white">
                <div className="container mx-auto max-w-7xl">
                    <div className="text-center mb-16">
                        <div className="inline-block mb-4">
                            <span className="px-4 py-2 bg-gradient-to-r from-[#E8F5E9] to-[#C8E6C9] text-[#2E7D32] text-sm font-semibold rounded-full">
                                DỊCH VỤ
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#1B5E20] mb-6">
                            Dịch vụ y tế toàn diện
                        </h2>
                        <p className="text-[#616161] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                            Đa dạng dịch vụ từ khám sức khỏe đến điều trị chuyên sâu
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className="group bg-white rounded-2xl p-8 border-2 border-green-50 hover:border-green-200 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(76,175,80,0.15)] hover:-translate-y-1"
                            >
                                <div className="w-14 h-14 bg-gradient-to-br from-[#66BB6A] to-[#43A047] rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                    <service.icon className="text-white" size={26} />
                                </div>
                                <h3 className="text-xl font-bold text-[#1B5E20] mb-3 group-hover:text-[#2E7D32] transition-colors">
                                    {service.title}
                                </h3>
                                <p className="text-[#616161] leading-relaxed">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-16 md:py-24 px-4 bg-white">
                <div className="container mx-auto max-w-7xl">
                    <div className="text-center mb-16">
                        <div className="inline-block mb-4">
                            <span className="px-4 py-2 bg-gradient-to-r from-[#E8F5E9] to-[#C8E6C9] text-[#2E7D32] text-sm font-semibold rounded-full">
                                GIÁ TRỊ CỐT LÕI
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#1B5E20] mb-6">
                            Giá trị định hướng
                        </h2>
                        <p className="text-[#616161] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                            Những giá trị cốt lõi định hướng mọi hoạt động của chúng tôi
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="group bg-white rounded-2xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(76,175,80,0.15)] transition-all duration-300 hover:-translate-y-2 border border-gray-50"
                            >
                                <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                                    <value.icon className="text-white" size={30} />
                                </div>
                                <h3 className="text-xl font-bold text-[#1B5E20] mb-3">
                                    {value.title}
                                </h3>
                                <p className="text-[#616161] leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-[#F1F8E9] to-white">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <div className="inline-block mb-4">
                            <span className="px-4 py-2 bg-gradient-to-r from-[#E8F5E9] to-[#C8E6C9] text-[#2E7D32] text-sm font-semibold rounded-full">
                                HÀNH TRÌNH
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#1B5E20] mb-6">
                            30 năm phát triển
                        </h2>
                        <p className="text-[#616161] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                            Những cột mốc quan trọng đánh dấu sự trưởng thành của chúng tôi
                        </p>
                    </div>

                    <div className="relative">
                        {/* Vertical line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#66BB6A] via-[#81C784] to-[#A5D6A7]"></div>

                        <div className="space-y-12">
                            {achievements.map((achievement, index) => (
                                <div
                                    key={index}
                                    className={`flex items-center gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                                        }`}
                                >
                                    <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                                        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(76,175,80,0.15)] transition-all duration-300 hover:-translate-y-1 border border-green-50">
                                            <div className="text-3xl font-bold bg-gradient-to-br from-[#2E7D32] to-[#66BB6A] bg-clip-text text-transparent mb-3">
                                                {achievement.year}
                                            </div>
                                            <h3 className="text-xl md:text-2xl font-bold text-[#1B5E20] mb-3">
                                                {achievement.title}
                                            </h3>
                                            <p className="text-[#616161] leading-relaxed">
                                                {achievement.description}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="relative z-10">
                                        <div className="w-8 h-8 bg-gradient-to-br from-[#66BB6A] to-[#43A047] rounded-full border-4 border-white shadow-lg"></div>
                                    </div>

                                    <div className="flex-1"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Departments */}
            <section className="py-16 md:py-24 px-4 bg-white">
                <div className="container mx-auto max-w-7xl">
                    <div className="text-center mb-16">
                        <div className="inline-block mb-4">
                            <span className="px-4 py-2 bg-gradient-to-r from-[#E8F5E9] to-[#C8E6C9] text-[#2E7D32] text-sm font-semibold rounded-full">
                                CHUYÊN KHOA
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-[#1B5E20] mb-6">
                            Các khoa phòng
                        </h2>
                        <p className="text-[#616161] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                            Đội ngũ bác sĩ chuyên môn cao tại các chuyên khoa
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
                        {departments.map((dept, index) => (
                            <div
                                key={index}
                                className="group bg-gradient-to-br from-white to-[#F8FFF9] rounded-2xl p-6 text-center shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(76,175,80,0.15)] transition-all duration-300 hover:-translate-y-2 cursor-pointer border border-green-50"
                            >
                                <div className="w-16 h-16 bg-gradient-to-br from-[#66BB6A] to-[#43A047] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                                    <dept.icon className="text-white" size={28} />
                                </div>
                                <h3 className="font-bold text-[#1B5E20] mb-2">
                                    {dept.name}
                                </h3>
                                <p className="text-sm text-[#66BB6A] font-medium">{dept.count}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Commitments Section - Cam kết chất lượng */}
            <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-[#F5F7FA] to-[#E3F2FD]">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#424242] mb-4">
                            Cam kết chất lượng
                        </h2>
                        <p className="text-[#757575] text-lg max-w-2xl mx-auto">
                            Những cam kết của chúng tôi đối với mỗi bệnh nhân
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {commitments.map((commitment, index) => (
                            <div key={index} className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] rounded-xl flex items-center justify-center">
                                        <CheckCircle className="text-white" size={24} />
                                    </div>
                                    <h3 className="text-xl font-bold text-[#424242]">
                                        {commitment.title}
                                    </h3>
                                </div>
                                <ul className="space-y-3">
                                    {commitment.points.map((point, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <CheckCircle className="text-[#A5D6A7] flex-shrink-0 mt-1" size={18} />
                                            <span className="text-[#757575] leading-relaxed">{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    {/* Additional commitment highlights */}
                    <div className="mt-12 grid md:grid-cols-4 gap-6">
                        <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300">
                            <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Shield className="text-white" size={28} />
                            </div>
                            <h4 className="font-bold text-[#424242] mb-2">Bảo hiểm y tế</h4>
                            <p className="text-sm text-[#757575]">Chấp nhận mọi loại BHYT</p>
                        </div>

                        <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300">
                            <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Clock className="text-white" size={28} />
                            </div>
                            <h4 className="font-bold text-[#424242] mb-2">Hỗ trợ 24/7</h4>
                            <p className="text-sm text-[#757575]">Luôn sẵn sàng phục vụ</p>
                        </div>

                        <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300">
                            <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Zap className="text-white" size={28} />
                            </div>
                            <h4 className="font-bold text-[#424242] mb-2">Nhanh chóng</h4>
                            <p className="text-sm text-[#757575]">Quy trình tối ưu hóa</p>
                        </div>

                        <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300">
                            <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <Heart className="text-white" size={28} />
                            </div>
                            <h4 className="font-bold text-[#424242] mb-2">Tận tâm</h4>
                            <p className="text-sm text-[#757575]">Chăm sóc như người thân</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Certifications */}
            <section className="py-16 md:py-24 px-4 bg-white">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#424242] mb-4">
                            Chứng nhận & Giải thưởng
                        </h2>
                        <p className="text-[#757575] text-lg">
                            Những thành tựu và sự công nhận từ các tổ chức uy tín
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-3xl p-8 text-center text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <Award className="mx-auto mb-4" size={48} />
                            <h3 className="text-xl font-bold mb-2">Bệnh viện hạng I</h3>
                            <p className="text-white text-opacity-90">Công nhận từ Bộ Y tế</p>
                        </div>

                        <div className="bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] rounded-3xl p-8 text-center text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <Shield className="mx-auto mb-4" size={48} />
                            <h3 className="text-xl font-bold mb-2">ISO 9001:2015</h3>
                            <p className="text-white text-opacity-90">Chứng nhận quản lý chất lượng</p>
                        </div>

                        <div className="bg-gradient-to-br from-[#A5D6A7] to-[#81C784] rounded-3xl p-8 text-center text-white shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                            <Star className="mx-auto mb-4" size={48} />
                            <h3 className="text-xl font-bold mb-2">Top 10 Bệnh viện</h3>
                            <p className="text-white text-opacity-90">Khu vực miền Nam</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="py-16 md:py-24 px-4 bg-gradient-to-br from-[#90CAF9] via-[#A5D6A7] to-[#FFB74D]">
                <div className="container mx-auto max-w-4xl text-center">
                    <div className="bg-white bg-opacity-95 backdrop-blur-sm rounded-3xl p-12 shadow-2xl">
                        <CheckCircle className="text-[#A5D6A7] mx-auto mb-6" size={48} />
                        <h2 className="text-3xl md:text-4xl font-bold text-[#424242] mb-6">
                            Liên hệ với chúng tôi
                        </h2>
                        <p className="text-lg text-[#757575] mb-8">
                            Chúng tôi luôn sẵn sàng lắng nghe và hỗ trợ bạn
                        </p>

                        <div className="grid md:grid-cols-3 gap-6 mb-8">
                            <div className="flex flex-col items-center gap-2">
                                <div className="w-12 h-12 bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] rounded-xl flex items-center justify-center">
                                    <Phone className="text-white" size={24} />
                                </div>
                                <div className="font-semibold text-[#424242]">Hotline</div>
                                <a href="tel:19002115" className="text-[#90CAF9] hover:text-[#64B5F6]">
                                    1900 2115
                                </a>
                            </div>

                            <div className="flex flex-col items-center gap-2">
                                <div className="w-12 h-12 bg-gradient-to-br from-[#A5D6A7] to-[#81C784] rounded-xl flex items-center justify-center">
                                    <Mail className="text-white" size={24} />
                                </div>
                                <div className="font-semibold text-[#424242]">Email</div>
                                <a href="mailto:contact@benhvienbinhduong.vn" className="text-[#A5D6A7] hover:text-[#81C784]">
                                    contact@benhvienbinhduong.vn
                                </a>
                            </div>

                            <div className="flex flex-col items-center gap-2">
                                <div className="w-12 h-12 bg-gradient-to-br from-[#FFB74D] to-[#FFA726] rounded-xl flex items-center justify-center">
                                    <MapPin className="text-white" size={24} />
                                </div>
                                <div className="font-semibold text-[#424242]">Địa chỉ</div>
                                <p className="text-[#757575]">Bình Dương, Việt Nam</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default GioiThieu;
