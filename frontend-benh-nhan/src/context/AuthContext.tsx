import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import authApi from '@/api/authApi';
import { toast } from 'react-toastify';

interface User {
    id: number;
    ho_ten: string;
    email: string;
    avatar?: string;
    vai_tro: string;
    xac_thuc_email: boolean;
    ngay_tao?: string;
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (email: string, mat_khau: string) => Promise<void>;
    logout: () => void;
    updateUser: (userData: Partial<User>) => void;
    isAuthenticated: boolean;
    loading: boolean;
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
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email: string, mat_khau: string) => {
        try {
            const response: any = await authApi.dangNhap({ email, mat_khau });

            console.log('Login response:', response);

            if (response.success || response.data?.success) {
                const data = response.data || response;
                const { token, nguoi_dung } = data.data || data;

                // Lưu vào state
                setToken(token);
                setUser(nguoi_dung);

                // Lưu vào localStorage
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(nguoi_dung));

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
            } else if (error.message) {
                // Lỗi từ code
                errorMessage = error.message;
            }

            toast.error(errorMessage, {
                position: 'top-center',
                autoClose: 5000,
            });

            throw error;
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        toast.info('Đã đăng xuất');
    };

    const updateUser = (userData: Partial<User>) => {
        if (user) {
            const updatedUser = { ...user, ...userData };
            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser));
        }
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
                loading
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
