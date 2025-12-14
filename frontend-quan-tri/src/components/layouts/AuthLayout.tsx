import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-blue-700 mb-2">
                        🏥 Bệnh viện Bình Dương
                    </h1>
                    <p className="text-gray-700 text-lg font-medium">Hệ thống quản trị</p>
                </div>

                <Outlet />
            </div>
        </div>
    );
};

export default AuthLayout;
