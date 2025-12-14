import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import RoleRoute from './RoleRoute';

// Import layouts
import MainLayout from '@/components/layouts/MainLayout';
import AuthLayout from '@/components/layouts/AuthLayout';

// Import pages
import RoleSelection from '@/pages/auth/RoleSelection';
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import Dashboard from '@/pages/Dashboard';
import DatLich from '@/pages/DatLich';
import NotFound from '@/pages/NotFound';

// Bác sĩ pages
import {
    LichLamViec as LichLamViecBacSi,
    BenhNhan as BenhNhanBacSi,
    ThongKe as ThongKeBacSi,
    TaiKhoan as TaiKhoanBacSi
} from '@/pages/bacsi';
import DeXuatTaiKham from '@/pages/bacsi/DeXuatTaiKham';

// Lễ tân pages
import DashboardLeTan from '@/pages/letan/Dashboard';
import QuanLyLichKham from '@/pages/letan/LichKham';
import QuanLyHoaDon from '@/pages/letan/HoaDon';
import ThanhToanLeTan from '@/pages/letan/ThanhToan';
import TaiKhoanLeTan from '@/pages/letan/TaiKhoan';
import BenhNhanLeTan from '@/pages/letan/BenhNhan'; // ✅ Import trang bệnh nhân lễ tân
import QRCheckin from '@/pages/letan/QRCheckin'; // ✅ Import trang quét QR check-in

// Admin pages
import AdminUsers from '@/pages/admin/Users';
import AdminRoles from '@/pages/admin/Roles';
import AdminSettings from '@/pages/admin/Settings';
import PhanHoiPage from '@/pages/admin/PhanHoi';
import AdminActivityLog from '@/pages/admin/ActivityLog';
import AdminProfile from '@/pages/admin/Profile';

// Trưởng khoa pages
import ManagerDoctors from '@/pages/manager/Doctors';
import ManagerDepartments from '@/pages/manager/Departments';
import {
    BacSi as TruongKhoaBacSi,
    ChuyenKhoa as TruongKhoaChuyenKhoa,
    DichVu as TruongKhoaDichVu,
    BaoCao as TruongKhoaBaoCao
} from '@/pages/truongkhoa';
import TaiKhoanTruongKhoa from '@/pages/truongkhoa/TaiKhoan';
import TatCaChuyenKhoa from '@/pages/truongkhoa/TatCaChuyenKhoa';

// Phòng nhân sự pages
import HRDashboard from '@/pages/hr/Dashboard';
import HREmployees from '@/pages/hr/Employees';
import HRCertificates from '@/pages/hr/Certificates';
import HRSchedules from '@/pages/hr/Schedules';
import HRRewards from '@/pages/hr/Rewards';
import HRProfile from '@/pages/hr/Profile';

// Ban giám đốc pages
import DirectorDashboard from '@/pages/director/Dashboard';
import DirectorReports from '@/pages/director/Reports';
import DirectorStatistics from '@/pages/director/Statistics';
import DirectorProfile from '@/pages/director/Profile';

const AppRoutes = () => {
    return (
        <Routes>
            {/* Landing page - Role Selection */}
            <Route path="/" element={<RoleSelection />} />

            {/* Auth routes */}
            <Route element={<AuthLayout />}>
                <Route path="/dang-nhap" element={<Login />} />
                <Route path="/dang-ky" element={<Register />} />
            </Route>

            {/* Protected routes */}
            <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
                {/* Dashboard chung - redirect về dashboard riêng của từng role */}
                <Route path="/dashboard" element={<Dashboard />} />

                {/* Đặt lịch - chỉ admin và lễ tân */}
                <Route path="/dat-lich" element={<RoleRoute allowedRoles={['Quản trị viên (Admin)', 'Lễ tân']}><DatLich /></RoleRoute>} />

                {/* Bác sĩ routes */}
                <Route path="/bac-si">
                    <Route path="lich-lam-viec" element={<RoleRoute allowedRoles={['Bác sĩ']}><LichLamViecBacSi /></RoleRoute>} />
                    <Route path="benh-nhan" element={<RoleRoute allowedRoles={['Bác sĩ']}><BenhNhanBacSi /></RoleRoute>} />
                    <Route path="de-xuat-tai-kham" element={<RoleRoute allowedRoles={['Bác sĩ']}><DeXuatTaiKham /></RoleRoute>} />
                    <Route path="thong-ke" element={<RoleRoute allowedRoles={['Bác sĩ']}><ThongKeBacSi /></RoleRoute>} />
                    <Route path="tai-khoan" element={<RoleRoute allowedRoles={['Bác sĩ']}><TaiKhoanBacSi /></RoleRoute>} />
                </Route>

                {/* Lễ tân routes */}
                <Route path="/le-tan">
                    <Route path="dashboard" element={<RoleRoute allowedRoles={['Lễ tân']}><DashboardLeTan /></RoleRoute>} />
                    <Route path="lich-kham" element={<RoleRoute allowedRoles={['Lễ tân']}><QuanLyLichKham /></RoleRoute>} />
                    <Route path="qr-checkin" element={<RoleRoute allowedRoles={['Lễ tân']}><QRCheckin /></RoleRoute>} /> {/* ✅ Route quét QR */}
                    <Route path="benh-nhan" element={<RoleRoute allowedRoles={['Lễ tân']}><BenhNhanLeTan /></RoleRoute>} /> {/* ✅ Thêm route bệnh nhân */}
                    <Route path="hoa-don" element={<RoleRoute allowedRoles={['Lễ tân']}><QuanLyHoaDon /></RoleRoute>} />
                    <Route path="thanh-toan" element={<RoleRoute allowedRoles={['Lễ tân']}><ThanhToanLeTan /></RoleRoute>} />
                    <Route path="tai-khoan" element={<RoleRoute allowedRoles={['Lễ tân']}><TaiKhoanLeTan /></RoleRoute>} />
                </Route>

                {/* Admin routes */}
                <Route path="/quan-tri">
                    <Route path="dashboard" element={<RoleRoute allowedRoles={['Quản trị viên (Admin)']}><Dashboard /></RoleRoute>} />
                    <Route path="nguoi-dung" element={<RoleRoute allowedRoles={['Quản trị viên (Admin)']}><AdminUsers /></RoleRoute>} />
                    <Route path="phan-quyen" element={<RoleRoute allowedRoles={['Quản trị viên (Admin)']}><AdminRoles /></RoleRoute>} />
                    <Route path="cai-dat" element={<RoleRoute allowedRoles={['Quản trị viên (Admin)']}><AdminSettings /></RoleRoute>} />
                    <Route path="nhat-ky" element={<RoleRoute allowedRoles={['Quản trị viên (Admin)']}><AdminActivityLog /></RoleRoute>} />
                    <Route path="tai-khoan" element={<RoleRoute allowedRoles={['Quản trị viên (Admin)']}><AdminProfile /></RoleRoute>} />
                </Route>

                {/* Trưởng khoa routes */}
                <Route path="/truong-khoa">
                    <Route path="bac-si" element={<RoleRoute allowedRoles={['Trưởng khoa']}><TruongKhoaBacSi /></RoleRoute>} />
                    <Route path="chuyen-khoa" element={<RoleRoute allowedRoles={['Trưởng khoa']}><TruongKhoaChuyenKhoa /></RoleRoute>} />
                    <Route path="tat-ca-chuyen-khoa" element={<RoleRoute allowedRoles={['Trưởng khoa']}><TatCaChuyenKhoa /></RoleRoute>} />
                    <Route path="dich-vu" element={<RoleRoute allowedRoles={['Trưởng khoa']}><TruongKhoaDichVu /></RoleRoute>} />
                    <Route path="bao-cao" element={<RoleRoute allowedRoles={['Trưởng khoa']}><TruongKhoaBaoCao /></RoleRoute>} />
                    <Route path="thong-tin-ca-nhan" element={<RoleRoute allowedRoles={['Trưởng khoa']}><TaiKhoanTruongKhoa /></RoleRoute>} />
                </Route>

                {/* Phòng nhân sự routes */}
                <Route path="/nhan-su">
                    <Route path="dashboard" element={<RoleRoute allowedRoles={['Phòng nhân sự']}><HRDashboard /></RoleRoute>} />
                    <Route path="nhan-vien" element={<RoleRoute allowedRoles={['Phòng nhân sự']}><HREmployees /></RoleRoute>} />
                    <Route path="ho-so-chung-chi" element={<RoleRoute allowedRoles={['Phòng nhân sự']}><HRCertificates /></RoleRoute>} />
                    <Route path="lich-lam-viec" element={<RoleRoute allowedRoles={['Phòng nhân sự']}><HRSchedules /></RoleRoute>} />

                    <Route path="khen-thuong-ky-luat" element={<RoleRoute allowedRoles={['Phòng nhân sự']}><HRRewards /></RoleRoute>} />
                    <Route path="thong-tin-ca-nhan" element={<RoleRoute allowedRoles={['Phòng nhân sự']}><HRProfile /></RoleRoute>} />
                </Route>

                {/* Ban giám đốc routes */}
                <Route path="/giam-doc">
                    <Route path="dashboard" element={<RoleRoute allowedRoles={['Ban giám đốc']}><DirectorDashboard /></RoleRoute>} />
                    <Route path="bao-cao" element={<RoleRoute allowedRoles={['Ban giám đốc']}><DirectorReports /></RoleRoute>} />
                    <Route path="thong-ke" element={<RoleRoute allowedRoles={['Ban giám đốc']}><DirectorStatistics /></RoleRoute>} />
                    <Route path="thong-tin-ca-nhan" element={<RoleRoute allowedRoles={['Ban giám đốc']}><DirectorProfile /></RoleRoute>} />
                </Route>
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
};

export default AppRoutes;
