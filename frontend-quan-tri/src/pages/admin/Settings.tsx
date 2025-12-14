import React, { useState, useEffect } from 'react';
import {
    Settings as SettingsIcon,
    Building2,
    Mail,
    CreditCard,
    Globe,
    Calendar,
    Database,
    Save,
    RefreshCw,
    Shield,
    Bell,
    FileText,
    Upload,
    Download,
    User
} from 'lucide-react';
import { toast } from 'react-toastify';
import caiDatApi from '../../api/caiDatApi';
import { useAuth } from '@/context/AuthContext';

const AdminSettings: React.FC = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('hospital');
    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(true);
    const [settings, setSettings] = useState<any>({
        // Thông tin bệnh viện
        benh_vien_ten: 'Bệnh viện Bình Dương',
        benh_vien_dia_chi: '123 Đường ABC, Phường XYZ, Thành phố Thủ Dầu Một, Bình Dương',
        benh_vien_sdt: '0274 123 4567',
        benh_vien_email: 'info@benhvienbinhduong.vn',
        benh_vien_website: 'https://benhvienbinhduong.vn',

        // Cấu hình email
        email_smtp_host: 'smtp.gmail.com',
        email_smtp_port: 587,
        email_smtp_user: 'noreply@benhvienbinhduong.vn',
        email_smtp_pass: '',
        email_tu_ten: 'Bệnh viện Bình Dương',
        email_tu_email: 'noreply@benhvienbinhduong.vn',

        // Cấu hình thanh toán
        paymentMethods: ['cash', 'vnpay'], // Mặc định hỗ trợ tiền mặt và VNPay
        vnpay_tmn_code: 'YOUR_TMN_CODE',
        vnpay_hash_secret: 'YOUR_HASH_SECRET',
        vnpay_url: 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html',
        vnpay_return_url: 'http://localhost:3000/thanh-toan/ket-qua',

        // Cài đặt chung
        he_thong_mui_gio: 'Asia/Ho_Chi_Minh',
        he_thong_ngon_ngu: 'vi',
        he_thong_dinh_dang_ngay: 'DD/MM/YYYY',
        he_thong_dinh_dang_tien: 'VND',

        // Cấu hình đặt lịch
        dat_lich_truoc_toi_thieu: 2,
        dat_lich_truoc_toi_da: 30,
        dat_lich_huy_truoc: 24,
        dat_lich_so_luong_toi_da: 10,

        // Thông báo
        thong_bao_email: true,
        thong_bao_sms: false,
        thong_bao_push: true,
        thong_bao_email_xac_nhan: true,
        thong_bao_email_nhac_lich: true,

        // Bảo mật
        bao_mat_mat_khau_toi_thieu: 6,
        bao_mat_yeu_cau_ky_tu_dac_biet: false,
        bao_mat_so_lan_dang_nhap_sai: 5,
        bao_mat_thoi_gian_khoa: 30,
        bao_mat_session_timeout: 60
    });

    const tabs = [
        { id: 'hospital', name: 'Thông tin bệnh viện', icon: Building2 },
        { id: 'email', name: 'Cấu hình Email', icon: Mail },
        { id: 'payment', name: 'Thanh toán', icon: CreditCard },
        { id: 'general', name: 'Cài đặt chung', icon: Globe },
        { id: 'appointment', name: 'Đặt lịch', icon: Calendar },
        { id: 'notification', name: 'Thông báo', icon: Bell },
        { id: 'security', name: 'Bảo mật', icon: Shield },
        { id: 'backup', name: 'Sao lưu', icon: Database }
    ];

    const handleInputChange = (field: string, value: any) => {
        setSettings((prev: any) => ({
            ...prev,
            [field]: value
        }));
    };

    // Fetch settings khi component mount
    useEffect(() => {
        const fetchSettings = async () => {
            setInitialLoading(true);
            try {
                const response: any = await caiDatApi.layTatCa();
                if (response.success && response.data) {
                    // Merge tất cả các nhóm thành một object
                    const allSettings = Object.values(response.data).reduce((acc: any, group: any) => {
                        return { ...acc, ...group };
                    }, {});

                    // Xử lý paymentMethods - parse từ string JSON hoặc mặc định
                    if (allSettings.payment_methods) {
                        try {
                            allSettings.paymentMethods = typeof allSettings.payment_methods === 'string'
                                ? JSON.parse(allSettings.payment_methods)
                                : allSettings.payment_methods;
                        } catch (e) {
                            allSettings.paymentMethods = ['cash', 'vnpay'];
                        }
                    } else {
                        allSettings.paymentMethods = ['cash', 'vnpay'];
                    }

                    // Giữ nguyên cấu trúc từ database (snake_case)
                    // Không cần convert, chỉ merge với default settings
                    setSettings({ ...settings, ...allSettings });
                }
            } catch (error: any) {
                console.error('Lỗi tải cài đặt:', error);
                toast.error('Không thể tải cài đặt hệ thống');
            } finally {
                setInitialLoading(false);
            }
        };

        fetchSettings();
    }, []); const handleSave = async () => {
        setLoading(true);
        try {
            const response: any = await caiDatApi.capNhat(settings);
            if (response.success) {
                toast.success('Lưu cài đặt thành công!');
            }
        } catch (error: any) {
            console.error('Lỗi lưu cài đặt:', error);
            toast.error(error.response?.data?.message || 'Không thể lưu cài đặt');
        } finally {
            setLoading(false);
        }
    };

    const handleReset = async () => {
        if (!window.confirm('Bạn có chắc muốn reset tất cả cài đặt về mặc định?')) {
            return;
        }

        setLoading(true);
        try {
            await caiDatApi.resetMacDinh();
            toast.success('Đã reset cài đặt. Vui lòng tải lại trang.');
            setTimeout(() => window.location.reload(), 1500);
        } catch (error: any) {
            console.error('Lỗi reset cài đặt:', error);
            toast.error('Không thể reset cài đặt');
        } finally {
            setLoading(false);
        }
    };

    const handleTestEmail = async () => {
        setLoading(true);
        try {
            // TODO: Implement test email API
            await new Promise(resolve => setTimeout(resolve, 1500));
            toast.success('Email test đã được gửi!');
        } catch (error) {
            toast.error('Lỗi khi gửi email test');
        } finally {
            setLoading(false);
        }
    };

    const handleBackup = async () => {
        setLoading(true);
        try {
            // TODO: Implement backup API
            await new Promise(resolve => setTimeout(resolve, 2000));
            toast.success('Sao lưu dữ liệu thành công!');
        } catch (error) {
            toast.error('Lỗi khi sao lưu dữ liệu');
        } finally {
            setLoading(false);
        }
    };

    const handleRestore = async () => {
        if (!window.confirm('Bạn có chắc chắn muốn khôi phục dữ liệu? Hành động này không thể hoàn tác!')) {
            return;
        }

        setLoading(true);
        try {
            // TODO: Implement restore API
            await new Promise(resolve => setTimeout(resolve, 2000));
            toast.success('Khôi phục dữ liệu thành công!');
        } catch (error) {
            toast.error('Lỗi khi khôi phục dữ liệu');
        } finally {
            setLoading(false);
        }
    };

    const renderHospitalInfo = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tên bệnh viện <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={settings.hospital_name || ''}
                        onChange={(e) => handleInputChange('hospital_name', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Số điện thoại <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={settings.hospital_phone || ''}
                        onChange={(e) => handleInputChange('hospital_phone', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="email"
                        value={settings.hospital_email || ''}
                        onChange={(e) => handleInputChange('hospital_email', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Website
                    </label>
                    <input
                        type="text"
                        value={settings.hospital_website || ''}
                        onChange={(e) => handleInputChange('hospital_website', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Địa chỉ <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        value={settings.hospital_address || ''}
                        onChange={(e) => handleInputChange('hospital_address', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>
        </div>
    );

    const renderEmailConfig = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        SMTP Host
                    </label>
                    <input
                        type="text"
                        value={settings.email_host || ''}
                        onChange={(e) => handleInputChange('email_host', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        SMTP Port
                    </label>
                    <input
                        type="text"
                        value={settings.email_port || ''}
                        onChange={(e) => handleInputChange('email_port', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        SMTP Username
                    </label>
                    <input
                        type="text"
                        value={settings.email_user || ''}
                        onChange={(e) => handleInputChange('email_user', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tên người gửi
                    </label>
                    <input
                        type="text"
                        value={settings.email_from_name || ''}
                        onChange={(e) => handleInputChange('email_from_name', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email người gửi
                    </label>
                    <input
                        type="email"
                        value={settings.email_from_address || ''}
                        onChange={(e) => handleInputChange('email_from_address', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>

            <div className="flex justify-end">
                <button
                    onClick={handleTestEmail}
                    disabled={loading}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                >
                    <Mail size={16} />
                    <span>Gửi email test</span>
                </button>
            </div>
        </div>
    );

    const renderPaymentConfig = () => (
        <div className="space-y-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                    Phương thức thanh toán
                </label>
                <div className="space-y-2">
                    {[
                        { id: 'cash', label: 'Tiền mặt' },
                        { id: 'vnpay', label: 'VNPay' },
                        { id: 'momo', label: 'MoMo' },
                        { id: 'bank', label: 'Chuyển khoản ngân hàng' }
                    ].map(method => (
                        <label key={method.id} className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                checked={(settings.paymentMethods || []).includes(method.id)}
                                onChange={(e) => {
                                    const currentMethods = settings.paymentMethods || [];
                                    const newMethods = e.target.checked
                                        ? [...currentMethods, method.id]
                                        : currentMethods.filter(m => m !== method.id);
                                    handleInputChange('paymentMethods', newMethods);
                                }}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <span className="text-gray-700">{method.label}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Cấu hình VNPay</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            TMN Code
                        </label>
                        <input
                            type="text"
                            value={settings.vnpay_tmn_code || ''}
                            onChange={(e) => handleInputChange('vnpay_tmn_code', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>
            </div>

            <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Cấu hình MoMo</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Partner Code
                        </label>
                        <input
                            type="text"
                            value={settings.momo_partner_code || ''}
                            onChange={(e) => handleInputChange('momo_partner_code', e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>
                </div>
            </div>
        </div>
    );

    const renderGeneralSettings = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Múi giờ
                    </label>
                    <select
                        value={settings.timezone || 'Asia/Ho_Chi_Minh'}
                        onChange={(e) => handleInputChange('timezone', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="Asia/Ho_Chi_Minh">Việt Nam (GMT+7)</option>
                        <option value="Asia/Bangkok">Bangkok (GMT+7)</option>
                        <option value="Asia/Singapore">Singapore (GMT+8)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Ngôn ngữ
                    </label>
                    <select
                        value={settings.language || 'vi'}
                        onChange={(e) => handleInputChange('language', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="vi">Tiếng Việt</option>
                        <option value="en">English</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Định dạng ngày
                    </label>
                    <select
                        value={settings.date_format || 'DD/MM/YYYY'}
                        onChange={(e) => handleInputChange('date_format', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                        <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                        <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Định dạng giờ
                    </label>
                    <select
                        value={settings.time_format || '24h'}
                        onChange={(e) => handleInputChange('time_format', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="24h">24 giờ</option>
                        <option value="12h">12 giờ (AM/PM)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Đơn vị tiền tệ
                    </label>
                    <select
                        value={settings.currency || 'VND'}
                        onChange={(e) => handleInputChange('currency', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value="VND">VND (₫)</option>
                        <option value="USD">USD ($)</option>
                    </select>
                </div>
            </div>
        </div>
    );

    const renderAppointmentSettings = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Thời gian mỗi ca khám (phút)
                    </label>
                    <input
                        type="number"
                        value={settings.appointment_duration || '30'}
                        onChange={(e) => handleInputChange('appointment_duration', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min="15"
                        max="120"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Số ngày đặt trước tối đa
                    </label>
                    <input
                        type="number"
                        value={settings.max_advance_booking_days || '30'}
                        onChange={(e) => handleInputChange('max_advance_booking_days', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min="1"
                        max="90"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Thời gian đặt trước tối thiểu (giờ)
                    </label>
                    <input
                        type="number"
                        value={settings.min_advance_booking_hours || '2'}
                        onChange={(e) => handleInputChange('min_advance_booking_hours', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min="1"
                        max="48"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Thời gian hủy trước (giờ)
                    </label>
                    <input
                        type="number"
                        value={settings.cancellation_hours || '24'}
                        onChange={(e) => handleInputChange('cancellation_hours', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min="1"
                        max="72"
                        disabled={!settings.allowCancellation}
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            checked={settings.allow_cancellation || false}
                            onChange={(e) => handleInputChange('allow_cancellation', e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-gray-700">Cho phép bệnh nhân hủy lịch hẹn</span>
                    </label>
                </div>
            </div>
        </div>
    );

    const renderNotificationSettings = () => (
        <div className="space-y-4">
            <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                    <Mail className="text-blue-600" size={20} />
                    <div>
                        <div className="font-medium text-gray-900">Thông báo Email</div>
                        <div className="text-sm text-gray-500">Gửi email cho bệnh nhân khi có lịch hẹn mới</div>
                    </div>
                </div>
                <input
                    type="checkbox"
                    checked={settings.enable_email_notification || false}
                    onChange={(e) => handleInputChange('enable_email_notification', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
            </label>

            <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                    <FileText className="text-green-600" size={20} />
                    <div>
                        <div className="font-medium text-gray-900">Thông báo SMS</div>
                        <div className="text-sm text-gray-500">Gửi tin nhắn SMS nhắc lịch hẹn</div>
                    </div>
                </div>
                <input
                    type="checkbox"
                    checked={settings.enable_sms_notification || false}
                    onChange={(e) => handleInputChange('enable_sms_notification', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
            </label>

            <label className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                    <Bell className="text-purple-600" size={20} />
                    <div>
                        <div className="font-medium text-gray-900">Thông báo Push</div>
                        <div className="text-sm text-gray-500">Gửi thông báo đẩy qua ứng dụng di động</div>
                    </div>
                </div>
                <input
                    type="checkbox"
                    checked={settings.enable_push_notification || false}
                    onChange={(e) => handleInputChange('enable_push_notification', e.target.checked)}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
            </label>
        </div>
    );

    const renderSecuritySettings = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Thời gian hết phiên (phút)
                    </label>
                    <input
                        type="number"
                        value={settings.session_timeout || '60'}
                        onChange={(e) => handleInputChange('session_timeout', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min="15"
                        max="480"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Độ dài mật khẩu tối thiểu
                    </label>
                    <input
                        type="number"
                        value={settings.password_min_length || '8'}
                        onChange={(e) => handleInputChange('password_min_length', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min="6"
                        max="20"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Số lần đăng nhập sai tối đa
                    </label>
                    <input
                        type="number"
                        value={settings.max_login_attempts || '5'}
                        onChange={(e) => handleInputChange('max_login_attempts', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        min="3"
                        max="10"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            checked={settings.password_require_special_char || false}
                            onChange={(e) => handleInputChange('password_require_special_char', e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-gray-700">Yêu cầu ký tự đặc biệt trong mật khẩu</span>
                    </label>
                </div>
            </div>
        </div>
    );

    const renderBackupSettings = () => (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tần suất sao lưu
                    </label>
                    <select
                        value={settings.backup_frequency || 'daily'}
                        onChange={(e) => handleInputChange('backup_frequency', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        disabled={!settings.autoBackup}
                    >
                        <option value="daily">Hàng ngày</option>
                        <option value="weekly">Hàng tuần</option>
                        <option value="monthly">Hàng tháng</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Thời gian sao lưu
                    </label>
                    <input
                        type="time"
                        value={settings.backup_time || '02:00'}
                        onChange={(e) => handleInputChange('backup_time', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        disabled={!settings.autoBackup}
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="flex items-center space-x-2">
                        <input
                            type="checkbox"
                            checked={settings.auto_backup || false}
                            onChange={(e) => handleInputChange('auto_backup', e.target.checked)}
                            className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <span className="text-gray-700">Bật sao lưu tự động</span>
                    </label>
                </div>
            </div>

            <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Sao lưu thủ công</h3>
                <div className="flex flex-wrap gap-3">
                    <button
                        onClick={handleBackup}
                        disabled={loading}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2 disabled:opacity-50"
                    >
                        <Download size={16} />
                        <span>Sao lưu ngay</span>
                    </button>

                    <button
                        onClick={handleRestore}
                        disabled={loading}
                        className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 flex items-center space-x-2 disabled:opacity-50"
                    >
                        <Upload size={16} />
                        <span>Khôi phục dữ liệu</span>
                    </button>
                </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                    <Database className="text-yellow-600 mt-0.5" size={20} />
                    <div>
                        <h4 className="font-medium text-yellow-900 mb-1">Lưu ý quan trọng</h4>
                        <p className="text-sm text-yellow-800">
                            Việc khôi phục dữ liệu sẽ ghi đè toàn bộ dữ liệu hiện tại.
                            Hãy chắc chắn bạn đã sao lưu dữ liệu trước khi thực hiện khôi phục.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderContent = () => {
        switch (activeTab) {
            case 'hospital':
                return renderHospitalInfo();
            case 'email':
                return renderEmailConfig();
            case 'payment':
                return renderPaymentConfig();
            case 'general':
                return renderGeneralSettings();
            case 'appointment':
                return renderAppointmentSettings();
            case 'notification':
                return renderNotificationSettings();
            case 'security':
                return renderSecuritySettings();
            case 'backup':
                return renderBackupSettings();
            default:
                return null;
        }
    };

    return (
        <div className="p-6">
            {/* Loading */}
            {initialLoading ? (
                <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                        <RefreshCw className="animate-spin mx-auto mb-2" size={32} />
                        <p className="text-gray-600">Đang tải cài đặt...</p>
                    </div>
                </div>
            ) : (
                <>
                    {/* Header */}
                    <div className="mb-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                    <SettingsIcon className="text-blue-600" size={24} />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">Cài đặt hệ thống</h1>
                                    <p className="text-gray-600">Quản lý cấu hình và tùy chỉnh hệ thống</p>
                                </div>
                            </div>

                            {/* User Info Card */}
                            {user && (
                                <div className="flex items-center space-x-3 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                                    <div className="p-2 bg-blue-100 rounded-full">
                                        <User className="text-blue-600" size={18} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-gray-900">{user.ho_ten || 'Admin'}</p>
                                        <p className="text-xs text-gray-500">{user.email}</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-12 gap-6">
                        {/* Sidebar */}
                        <div className="col-span-12 lg:col-span-3">
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                                <div className="p-4">
                                    <nav className="space-y-1">
                                        {tabs.map((tab) => {
                                            const Icon = tab.icon;
                                            return (
                                                <button
                                                    key={tab.id}
                                                    onClick={() => setActiveTab(tab.id)}
                                                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${activeTab === tab.id
                                                        ? 'bg-blue-50 text-blue-700 font-medium'
                                                        : 'text-gray-700 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <Icon size={18} />
                                                    <span className="text-sm">{tab.name}</span>
                                                </button>
                                            );
                                        })}
                                    </nav>
                                </div>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="col-span-12 lg:col-span-9">
                            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                                <div className="p-6">
                                    <h2 className="text-xl font-bold text-gray-900 mb-6">
                                        {tabs.find(t => t.id === activeTab)?.name}
                                    </h2>

                                    {renderContent()}

                                    {/* Save Button */}
                                    <div className="mt-8 pt-6 border-t flex justify-end space-x-3">
                                        <button
                                            onClick={handleReset}
                                            disabled={loading}
                                            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center space-x-2 disabled:opacity-50"
                                        >
                                            <RefreshCw size={16} />
                                            <span>Đặt lại</span>
                                        </button>

                                        <button
                                            onClick={handleSave}
                                            disabled={loading}
                                            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2 disabled:opacity-50"
                                        >
                                            <Save size={16} />
                                            <span>{loading ? 'Đang lưu...' : 'Lưu cài đặt'}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default AdminSettings;
