import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-blue-600">Bệnh viện Bình Dương</h1>
                    <p className="text-gray-600 mt-2">Hệ thống đặt lịch khám bệnh trực tuyến</p>
                </div>
                <div className="bg-white rounded-lg shadow-xl p-8">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
