import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

// Import layouts
import MainLayout from '@/components/layouts/MainLayout';
import PublicLayout from '@/components/layouts/PublicLayout';
import AuthLayout from '@/components/layouts/AuthLayout';

// Import pages
import HomePage from '@/pages/HomePage';
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import ResetPassword from '@/pages/auth/ResetPassword';
import Dashboard from '@/pages/Dashboard';
import DatLich from '@/pages/DatLich';
import LichSuDatLich from '@/pages/LichSuDatLich';
import HoSoBenhAn from '@/pages/HoSoBenhAn';
import TaiKham from '@/pages/TaiKham';
import DatLichTaiKham from '@/pages/DatLichTaiKham';
import TaiKhamMaBenhNhan from '@/pages/TaiKhamMaBenhNhan';
import ThanhToan from '@/pages/ThanhToan';
import ThongTinCaNhan from '@/pages/ThongTinCaNhan';
import NguoiThan from '@/pages/NguoiThan';
import ChuyenKhoa from '@/pages/ChuyenKhoa';
import ChuyenKhoaDetail from '@/pages/ChuyenKhoaDetail';
import BacSi from '@/pages/BacSi';
import BacSiDetail from '@/pages/BacSiDetail';
import DichVu from '@/pages/DichVu';
import GioiThieu from '@/pages/GioiThieu';
import TestAPI from '@/pages/TestAPI';
import NotFound from '@/pages/NotFound';
import ThanhToanKetQua from '@/pages/ThanhToanKetQua'; // ✅ Trang kết quả thanh toán
import MockVNPayPayment from '@/pages/MockVNPayPayment'; // ✅ Mock VNPay payment page
import GoiKhamXinViec from '@/pages/GoiKhamXinViec'; // ✅ Trang gói khám xin việc
import KhamDinhKyCallback from '@/pages/KhamDinhKyCallback'; // ✅ Callback thanh toán khám định kỳ

const AppRoutes = () => {
    return (
        <Routes>
            {/* Public routes với PublicLayout */}
            <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/gioi-thieu" element={<GioiThieu />} />
                <Route path="/chuyen-khoa" element={<ChuyenKhoa />} />
                <Route path="/chuyen-khoa/:id" element={<ChuyenKhoaDetail />} />
                <Route path="/bac-si" element={<BacSi />} />
                <Route path="/bac-si/:id" element={<BacSiDetail />} />
                <Route path="/dich-vu" element={<DichVu />} />
                <Route path="/goi-kham-xin-viec" element={<GoiKhamXinViec />} /> {/* ✅ Gói khám xin việc */}
                <Route path="/thanh-toan-ket-qua" element={<ThanhToanKetQua />} /> {/* ✅ Callback từ VNPay */}
                <Route path="/kham-dinh-ky" element={<KhamDinhKyCallback />} /> {/* ✅ Callback thanh toán khám định kỳ */}

                {/* Development-only routes */}
                {import.meta.env.DEV && (
                    <>
                        <Route path="/mock-vnpay" element={<MockVNPayPayment />} /> {/* ✅ Mock payment (dev only) */}
                        <Route path="/test-api" element={<TestAPI />} /> {/* ✅ API testing (dev only) */}
                    </>
                )}
            </Route>

            {/* Auth routes */}
            <Route element={<AuthLayout />}>
                <Route path="/dang-nhap" element={<Login />} />
                <Route path="/dang-ky" element={<Register />} />
                <Route path="/quen-mat-khau" element={<ForgotPassword />} />
                <Route path="/dat-lai-mat-khau" element={<ResetPassword />} />
            </Route>

            {/* Protected routes */}
            <Route element={
                <ProtectedRoute>
                    <MainLayout />
                </ProtectedRoute>
            }>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/dat-lich" element={<DatLich />} />
                <Route path="/lich-su-dat-lich" element={<LichSuDatLich />} />
                <Route path="/ho-so-benh-an" element={<HoSoBenhAn />} />
                <Route path="/nguoi-than" element={<NguoiThan />} />
                <Route path="/tai-kham" element={<TaiKham />} />
                <Route path="/tai-kham/dat-lich/:deXuatId" element={<DatLichTaiKham />} />
                <Route path="/tai-kham/ma-benh-nhan" element={<TaiKhamMaBenhNhan />} />
                <Route path="/thanh-toan" element={<ThanhToan />} />
                <Route path="/thong-tin-ca-nhan" element={<ThongTinCaNhan />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};

export default AppRoutes;
