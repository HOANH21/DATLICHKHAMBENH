import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import authApi from '@/api/authApi';
import { toast } from 'react-toastify';

interface User {
    id: number;
    ho_ten: string;
    email: string;
    so_dien_thoai?: string;
    dia_chi?: string;
    avatar?: string;
    vai_tro: string;
    vai_tro_id: number;
    xac_thuc_email: boolean;
    chuyen_khoa_id?: number | null;
    ngay_sinh?: string;
    gioi_tinh?: string;
    benhNhan?: {
        nhom_mau?: string;
        tien_su_benh?: string;
        di_ung?: string;
    };
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (email: string, mat_khau: string, vai_tro_chon?: string) => Promise<void>; // ✅ Thêm vai_tro_chon
    logout: () => void;
    updateUser: (updatedUser: User) => void;
    isAuthenticated: boolean;
    loading: boolean;
    hasRole: (roles: number[]) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
    children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Kiểm tra token trong localStorage khi khởi động
        const storedToken = localStorage.getItem('admin_token');
        const storedUser = localStorage.getItem('admin_user');

        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email: string, mat_khau: string, vai_tro_chon?: string) => {
        try {
            // ✅ Gửi vai_tro_chon lên backend
            const response: any = await authApi.dangNhap({
                email,
                mat_khau,
                ...(vai_tro_chon && { vai_tro_chon }) // Chỉ gửi nếu có
            });

            console.log('Login response:', response);

            if (response.success || response.data?.success) {
                const data = response.data || response;
                const { token, nguoi_dung } = data.data || data;

                // Kiểm tra vai trò (chỉ cho phép vai trò quản trị)
                const allowedRoles = [2, 3, 4, 5, 6, 7, 8]; // Không bao gồm bệnh nhân (1)
                if (!allowedRoles.includes(nguoi_dung.vai_tro_id)) {
                    toast.error('Bạn không có quyền truy cập vào hệ thống quản trị!', {
                        position: 'top-center',
                        autoClose: 5000,
                    });
                    throw new Error('Không có quyền truy cập');
                }

                // Lưu vào state
                setToken(token);
                setUser(nguoi_dung);

                // Lưu vào localStorage
                localStorage.setItem('admin_token', token);
                localStorage.setItem('admin_user', JSON.stringify(nguoi_dung));

                toast.success('Đăng nhập thành công!');
            } else {
                // Response không thành công
                const errorMessage = response.message || 'Đăng nhập thất bại';
                toast.error(errorMessage, {
                    position: 'top-center',
                    autoClose: 5000,
                });
                throw new Error(errorMessage);
            }
        } catch (error: any) {
            console.error('Login error:', error);
            console.error('Error response:', error.response);

            // Xử lý các loại lỗi khác nhau
            let errorMessage = 'Đăng nhập thất bại';

            if (error.response) {
                // Lỗi từ server (401, 403, 500...)
                const responseData = error.response.data;
                errorMessage = responseData?.message || responseData?.error || 'Email hoặc mật khẩu không đúng';
                console.log('Server error message:', errorMessage);
            } else if (error.message && error.message !== 'Không có quyền truy cập') {
                // Lỗi từ code (nhưng không phải lỗi quyền truy cập)
                errorMessage = error.message;
            }

            // Chỉ hiển thị toast nếu chưa hiển thị trước đó
            if (error.message !== 'Không có quyền truy cập') {
                toast.error(errorMessage, {
                    position: 'top-center',
                    autoClose: 5000,
                });
            }

            throw error;
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        toast.info('Đã đăng xuất');
    };

    const updateUser = (updatedUser: User) => {
        setUser(updatedUser);
        localStorage.setItem('admin_user', JSON.stringify(updatedUser));
    };

    const hasRole = (roles: number[]): boolean => {
        if (!user) return false;
        return roles.includes(user.vai_tro_id);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                login,
                logout,
                updateUser,
                isAuthenticated: !!token,
                loading,
                hasRole
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
