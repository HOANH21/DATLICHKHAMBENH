import { useNavigate, Link } from 'react-router-dom';
import {
    Shield,
    Stethoscope,
    Users,
    UserCog,
    Calendar,
    ClipboardList,
    TrendingUp,
    Activity,
    Heart,
    CheckCircle2,
    BarChart3,
    UserPlus
} from 'lucide-react';

const RoleSelection = () => {
    const navigate = useNavigate();

    const roles = [
        {
            id: 'admin',
            title: 'Quản trị viên',
            subtitle: 'Complete system access and management',
            description: 'Quản lý toàn bộ hệ thống, người dùng và phân quyền',
            icon: Shield,
            color: 'red',
            bgColor: 'bg-red-100',
            iconColor: 'text-red-600',
            borderColor: 'border-red-200 hover:border-red-500'
        },
        {
            id: 'doctor',
            title: 'Bác sĩ',
            subtitle: 'Patient care and medical records',
            description: 'Khám bệnh, kê đơn thuốc và quản lý bệnh nhân',
            icon: Stethoscope,
            color: 'blue',
            bgColor: 'bg-blue-100',
            iconColor: 'text-blue-600',
            borderColor: 'border-blue-200 hover:border-blue-500'
        },
        {
            id: 'reception',
            title: 'Lễ tân',
            subtitle: 'Patient services and administration',
            description: 'Tiếp nhận bệnh nhân, đặt lịch và thanh toán',
            icon: Users,
            color: 'green',
            bgColor: 'bg-green-100',
            iconColor: 'text-green-600',
            borderColor: 'border-green-200 hover:border-green-500'
        },
        {
            id: 'manager',
            title: 'Trưởng khoa',
            subtitle: 'Department management',
            description: 'Quản lý bác sĩ và hoạt động chuyên khoa',
            icon: UserCog,
            color: 'purple',
            bgColor: 'bg-purple-100',
            iconColor: 'text-purple-600',
            borderColor: 'border-purple-200 hover:border-purple-500'
        },
        {
            id: 'hr',
            title: 'Phòng nhân sự',
            subtitle: 'Employee management',
            description: 'Quản lý nhân viên và lịch làm việc',
            icon: Calendar,
            color: 'orange',
            bgColor: 'bg-orange-100',
            iconColor: 'text-orange-600',
            borderColor: 'border-orange-200 hover:border-orange-500'
        },
        {
            id: 'director',
            title: 'Ban giám đốc',
            subtitle: 'Executive reporting and analytics',
            description: 'Xem báo cáo tổng hợp và thống kê hệ thống',
            icon: TrendingUp,
            color: 'indigo',
            bgColor: 'bg-indigo-100',
            iconColor: 'text-indigo-600',
            borderColor: 'border-indigo-200 hover:border-indigo-500'
        }
    ];

    const features = [
        {
            icon: Activity,
            title: 'Real-time Monitoring',
            description: 'Live patient status and vital signs',
            color: 'text-blue-600'
        },
        {
            icon: Calendar,
            title: 'Smart Scheduling',
            description: 'Automated appointment management',
            color: 'text-green-600'
        },
        {
            icon: Heart,
            title: 'Patient Care',
            description: 'Comprehensive medical records',
            color: 'text-red-600'
        },
        {
            icon: CheckCircle2,
            title: 'Quality Assurance',
            description: 'Advanced reporting and analytics',
            color: 'text-purple-600'
        }
    ];

    const handleRoleSelect = (roleId: string) => {
        // Lưu role đã chọn vào localStorage để hiển thị đúng form đăng nhập
        localStorage.setItem('selectedRole', roleId);
        navigate('/dang-nhap', { state: { selectedRole: roleId } });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
            {/* Header */}
            <div className="bg-white shadow-sm sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                                <Stethoscope className="w-7 h-7 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">
                                    Bệnh viện Bình Dương
                                </h1>
                                <p className="text-sm text-gray-600">
                                    Hệ thống quản lý phòng khám hiện đại
                                </p>
                            </div>
                        </div>

                        {/* Nút đăng ký */}
                        <Link
                            to="/dang-ky"
                            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all font-semibold shadow-md hover:shadow-lg flex items-center gap-2"
                        >
                            <UserPlus className="w-5 h-5" />
                            Đăng ký tài khoản
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Features Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-300"
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`${feature.color}`}>
                                        <Icon className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-gray-900 mb-1">
                                            {feature.title}
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Role Selection Section */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">
                        Chọn vai trò của bạn
                    </h2>
                    <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                        Chọn vai trò để truy cập vào dashboard phù hợp với công việc của bạn
                    </p>
                </div>

                {/* Roles Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {roles.map((role) => {
                        const Icon = role.icon;
                        return (
                            <div
                                key={role.id}
                                onClick={() => handleRoleSelect(role.id)}
                                className={`bg-white rounded-2xl shadow-md p-8 cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-2 ${role.borderColor}`}
                            >
                                <div className="text-center">
                                    <div className={`w-20 h-20 ${role.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                                        <Icon className={`w-10 h-10 ${role.iconColor}`} />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        {role.title}
                                    </h3>
                                    <p className="text-sm text-gray-500 italic mb-3">
                                        {role.subtitle}
                                    </p>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {role.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Footer Info */}
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center">
                            <BarChart3 className="w-12 h-12 mx-auto mb-3" />
                            <h3 className="text-2xl font-bold mb-2">6</h3>
                            <p className="text-blue-100">Vai trò quản lý</p>
                        </div>
                        <div className="text-center">
                            <Users className="w-12 h-12 mx-auto mb-3" />
                            <h3 className="text-2xl font-bold mb-2">156+</h3>
                            <p className="text-blue-100">Nhân viên y tế</p>
                        </div>
                        <div className="text-center">
                            <Heart className="w-12 h-12 mx-auto mb-3" />
                            <h3 className="text-2xl font-bold mb-2">24/7</h3>
                            <p className="text-blue-100">Phục vụ bệnh nhân</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoleSelection;
