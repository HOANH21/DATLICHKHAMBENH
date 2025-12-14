import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

interface RoleRouteProps {
    children: React.ReactNode;
    allowedRoles: string[];
}

const RoleRoute: React.FC<RoleRouteProps> = ({ children, allowedRoles }) => {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/dang-nhap" replace />;
    }

    // Kiểm tra xem vai trò của user có trong danh sách cho phép không
    if (!allowedRoles.includes(user.vai_tro)) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-100">
                <div className="bg-white p-8 rounded-lg shadow-md max-w-md text-center">
                    <div className="text-6xl mb-4">🚫</div>
                    <h1 className="text-2xl font-bold text-gray-800 mb-2">Không có quyền truy cập</h1>
                    <p className="text-gray-600 mb-4">
                        Bạn không có quyền truy cập trang này. Chức năng này chỉ dành cho:
                        <strong> {allowedRoles.join(', ')}</strong>
                    </p>
                    <p className="text-sm text-gray-500">
                        Vai trò của bạn: <strong>{user.vai_tro}</strong>
                    </p>
                    <button
                        onClick={() => window.history.back()}
                        className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                        Quay lại
                    </button>
                </div>
            </div>
        );
    }

    return <>{children}</>;
};

export default RoleRoute;
