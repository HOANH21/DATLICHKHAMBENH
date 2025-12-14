import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Calendar, User, Stethoscope, Clock, Check, ChevronLeft, ChevronRight, Home, Star, Award, Users, FileText, AlertCircle, X } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { vi } from 'date-fns/locale';
import appointmentApi, { type KhungGioSlot } from '@/api/appointmentApi';
import chuyenKhoaApi from '@/api/chuyenKhoaApi';
import bacSiApi from '@/api/bacSiApi';
import axiosClient from '@/api/axiosClient';
import userApi from '@/api/userApi';
import validationApi from '@/api/validationApi';

const DatLichKham = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [chuyenKhoas, setChuyenKhoas] = useState<any[]>([]);
    const [allBacSis, setAllBacSis] = useState<any[]>([]);
    const [bacSis, setBacSis] = useState<any[]>([]);
    const [step, setStep] = useState(1);
    const [nguoiThans, setNguoiThans] = useState<any[]>([]);
    const [datChoAi, setDatChoAi] = useState<'chinh-toi' | 'nguoi-than'>('chinh-toi');
    const [selectedNguoiThanId, setSelectedNguoiThanId] = useState<string>('');
    const [userInfo, setUserInfo] = useState<any>(null);

    // ===== STATE MỚI: Lưu thông tin khung giờ từ API =====
    const [khungGioSlots, setKhungGioSlots] = useState<KhungGioSlot[]>([]);
    const [maxBenhNhan, setMaxBenhNhan] = useState<number>(3);

    // ===== STATE VALIDATION =====
    const [ngayNghiList, setNgayNghiList] = useState<string[]>([]); // Danh sách ngày nghỉ để disable trong calendar
    const [dateValidationError, setDateValidationError] = useState<string>(''); // Lỗi validation ngày
    const [doctorValidationError, setDoctorValidationError] = useState<string>(''); // Lỗi validation bác sĩ

    const [formData, setFormData] = useState({
        chuyen_khoa_id: '',
        bac_si_id: '',
        ngay_kham: '',
        gio_kham: '',
        ly_do_kham: '',
        // Thông tin bệnh nhân
        benh_nhan_ho_ten: '',
        benh_nhan_ngay_sinh: '',
        benh_nhan_gioi_tinh: '',
        benh_nhan_so_dien_thoai: '',
        benh_nhan_dia_chi: '',
        benh_nhan_cccd: '', // Không bắt buộc
        benh_nhan_ma_bhyt: '', // Không bắt buộc
        // Thông tin người thân (KHI ĐẶT CHO NGƯỜI THÂN)
        nguoi_than_ho_ten: '',
        nguoi_than_so_dien_thoai: '',
        nguoi_than_quan_he: '',
        // Thông tin liên hệ khẩn cấp (KHI ĐẶT CHO BẢN THÂN - không bắt buộc)
        lien_he_khan_cap_ho_ten: '',
        lien_he_khan_cap_so_dien_thoai: '',
        lien_he_khan_cap_quan_he: ''
    });

    const gioKhamOptions = [
        '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
        '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
        '16:00', '16:30'
    ];

    useEffect(() => {
        fetchChuyenKhoas();
        fetchBacSis();
        fetchNguoiThans();
        fetchUserInfo();
        loadNgayNghi(); // ✅ Load danh sách ngày nghỉ
    }, []);

    // ===== LOAD NGÀY NGHỈ =====
    const loadNgayNghi = async () => {
        try {
            const response = await validationApi.layDanhSachNgayNghi();
            if (response.success && response.data) {
                // Chuyển đổi sang mảng string ngày - FIX: Dùng ngay_nghi thay vì ngay
                const ngayNghiDates = response.data.map((item: any) => item.ngay_nghi);
                setNgayNghiList(ngayNghiDates);
                console.log('✅ Đã load', ngayNghiDates.length, 'ngày nghỉ:', ngayNghiDates.slice(0, 5));
            }
        } catch (error) {
            console.error('❌ Lỗi load ngày nghỉ:', error);
        }
    };

    useEffect(() => {
        if (formData.chuyen_khoa_id) {
            const filtered = allBacSis.filter(
                (bs) => bs.chuyen_khoa_id === parseInt(formData.chuyen_khoa_id)
            );
            setBacSis(filtered);
        } else {
            setBacSis([]);
        }
    }, [formData.chuyen_khoa_id, allBacSis]);

    const fetchChuyenKhoas = async () => {
        try {
            // Chỉ lấy chuyên khoa dành cho khám bệnh thường
            const response: any = await chuyenKhoaApi.layDanhSach('kham_benh');
            if (response.success && response.data) {
                setChuyenKhoas(response.data);
            }
        } catch (error) {
            console.error('Lỗi tải chuyên khoa:', error);
        }
    };

    const fetchBacSis = async () => {
        try {
            const response: any = await bacSiApi.layDanhSach();
            if (response.success && response.data) {
                setAllBacSis(response.data);
            }
        } catch (error) {
            console.error('Lỗi tải bác sĩ:', error);
        }
    };

    const fetchNguoiThans = async () => {
        try {
            const response: any = await axiosClient.get('/nguoi-than');
            if (response.success) {
                setNguoiThans(response.data);
            }
        } catch (error) {
            console.error('Lỗi tải danh sách người thân:', error);
        }
    };

    const fetchUserInfo = async () => {
        try {
            const response: any = await userApi.layThongTin();
            if (response.success) {
                setUserInfo(response.data);
            }
        } catch (error) {
            console.error('Lỗi tải thông tin người dùng:', error);
        }
    };

    // Auto-fill form when selecting family member or self
    useEffect(() => {
        if (datChoAi === 'chinh-toi' && userInfo) {
            // ✅ Auto-fill CHỈ thông tin bệnh nhân, KHÔNG điền người thân
            const benhNhan = userInfo.benhNhan || {};
            console.log('Auto-fill userInfo:', userInfo);
            console.log('Auto-fill benhNhan:', benhNhan);

            // Format ngày sinh từ DD/MM/YYYY hoặc ISO sang YYYY-MM-DD
            let ngaySinhFormatted = '';
            if (userInfo.ngay_sinh) {
                const ngaySinhStr = userInfo.ngay_sinh.toString();
                if (ngaySinhStr.includes('-')) {
                    // Đã là định dạng YYYY-MM-DD
                    ngaySinhFormatted = ngaySinhStr.split('T')[0];
                } else if (ngaySinhStr.includes('/')) {
                    // Định dạng DD/MM/YYYY
                    const parts = ngaySinhStr.split('/');
                    if (parts.length === 3) {
                        ngaySinhFormatted = `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
                    }
                }
            }
            console.log('📅 Ngày sinh formatted:', ngaySinhFormatted);

            setFormData(prev => ({
                ...prev,
                benh_nhan_ho_ten: userInfo.ho_ten || '',
                benh_nhan_ngay_sinh: ngaySinhFormatted || userInfo.ngay_sinh || '',
                benh_nhan_gioi_tinh: userInfo.gioi_tinh || '',
                benh_nhan_so_dien_thoai: userInfo.so_dien_thoai || '',
                benh_nhan_dia_chi: userInfo.dia_chi || '',
                benh_nhan_cccd: userInfo.cccd || '',
                benh_nhan_ma_bhyt: benhNhan.bao_hiem_y_te || '',
                // ✅ Clear thông tin người thân khi đặt cho chính mình
                nguoi_than_ho_ten: '',
                nguoi_than_so_dien_thoai: '',
                nguoi_than_quan_he: '',
                // ✅ Clear thông tin liên hệ khẩn cấp (để người dùng nhập mới nếu muốn)
                lien_he_khan_cap_ho_ten: '',
                lien_he_khan_cap_so_dien_thoai: '',
                lien_he_khan_cap_quan_he: '',
            }));
        } else if (datChoAi === 'nguoi-than') {
            // Clear form để nhập mới cho người thân
            setFormData(prev => ({
                ...prev,
                benh_nhan_ho_ten: '',
                benh_nhan_ngay_sinh: '',
                benh_nhan_gioi_tinh: '',
                benh_nhan_so_dien_thoai: '',
                benh_nhan_dia_chi: '',
                benh_nhan_cccd: '',
                benh_nhan_ma_bhyt: '',
                nguoi_than_ho_ten: '',
                nguoi_than_so_dien_thoai: '',
                nguoi_than_quan_he: '',
                // ✅ Clear thông tin liên hệ khẩn cấp (không dùng khi đặt cho người thân)
                lien_he_khan_cap_ho_ten: '',
                lien_he_khan_cap_so_dien_thoai: '',
                lien_he_khan_cap_quan_he: '',
            }));
        }
    }, [datChoAi, userInfo]);

    // ===== USEEFFECT: Validate ngày khám không được trong quá khứ =====
    useEffect(() => {
        if (formData.ngay_kham) {
            const selectedDate = new Date(formData.ngay_kham);
            selectedDate.setHours(0, 0, 0, 0);

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                console.log('⚠️ Ngày đã chọn nằm trong quá khứ, reset về rỗng');
                toast.warning('Ngày đã chọn không hợp lệ. Vui lòng chọn lại.', {
                    position: "top-center",
                    autoClose: 3000,
                });
                setFormData(prev => ({ ...prev, ngay_kham: '', gio_kham: '' }));
            }
        }
    }, [formData.ngay_kham]);

    // ===== USEEFFECT MỚI: Auto-clear giờ đã chọn nếu giờ đó đã qua =====
    useEffect(() => {
        if (formData.gio_kham && formData.ngay_kham) {
            const selectedDate = new Date(formData.ngay_kham);
            selectedDate.setHours(0, 0, 0, 0);

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            // Chỉ kiểm tra nếu là ngày hôm nay
            if (selectedDate.getTime() === today.getTime()) {
                const [hours, minutes] = formData.gio_kham.split(':').map(Number);
                const slotTotalMinutes = hours * 60 + minutes;
                const now = new Date();
                const currentTotalMinutes = now.getHours() * 60 + now.getMinutes();

                // Nếu giờ đã qua (cần trước 30 phút)
                if (slotTotalMinutes <= currentTotalMinutes + 30) {
                    console.log(`⚠️ Giờ ${formData.gio_kham} đã qua, tự động xóa`);
                    toast.error('⏰ Giờ khám đã chọn đã qua! Vui lòng chọn giờ khác.', {
                        position: "top-center",
                        autoClose: 4000,
                    });
                    setFormData(prev => ({ ...prev, gio_kham: '' }));
                }
            }
        }
    }, [formData.gio_kham, formData.ngay_kham]);

    // ===== USEEFFECT MỚI: Fetch khung giờ khả dụng khi chọn bác sĩ và ngày =====
    useEffect(() => {
        const fetchAvailableSlots = async () => {
            if (!formData.bac_si_id || !formData.ngay_kham) {
                console.log('⚠️ Chưa chọn bác sĩ hoặc ngày khám, không fetch slots');
                setKhungGioSlots([]);
                return;
            }

            console.log(`🔄 Fetching slots cho bác sĩ ${formData.bac_si_id} - ngày ${formData.ngay_kham}`);

            try {
                setLoadingSlots(true);
                const response = await appointmentApi.layKhungGioKhaDung(
                    parseInt(formData.bac_si_id),
                    formData.ngay_kham
                );

                console.log('✅ API Response:', response);
                console.log('✅ Response data:', response.data);

                if (response && response.data && response.data.khung_gio) {
                    setKhungGioSlots(response.data.khung_gio);
                    setMaxBenhNhan(response.data.max_benh_nhan_moi_khung_gio);
                    console.log(`📊 Đã load ${response.data.khung_gio.length} khung giờ`);
                    console.log('📋 Chi tiết slots:', response.data.khung_gio.slice(0, 3)); // Log 3 slots đầu
                }
            } catch (error: any) {
                console.error('❌ Lỗi tải khung giờ:', error);
                console.error('❌ Error response:', error.response);
                console.error('❌ Error message:', error.message);

                // Nếu lỗi, dùng danh sách mặc định (không có thông tin slot)
                setKhungGioSlots([]);

                // Hiển thị thông báo lỗi cho user nếu là lỗi từ server
                if (error.response?.data?.message) {
                    toast.error(`Lỗi: ${error.response.data.message}`, {
                        position: "top-center",
                        autoClose: 3000,
                    });
                }
            } finally {
                setLoadingSlots(false);
            }
        };

        fetchAvailableSlots();
    }, [formData.bac_si_id, formData.ngay_kham]);

    // ===== VALIDATE NGÀY KHÁM =====
    const validateNgayKham = async (ngay: string) => {
        try {
            console.log('🔍 Validating ngày:', ngay);
            const response = await validationApi.checkNgayKham(ngay);
            console.log('✅ Response:', response);

            if (!response || typeof response.valid === 'undefined') {
                console.error('❌ Invalid response structure:', response);
                return true; // Fail-safe
            }

            if (!response.valid) {
                setDateValidationError(response.message);
                toast.error(`❌ ${response.message}`, {
                    position: "top-center",
                    autoClose: 4000,
                });
                return false;
            } else {
                setDateValidationError('');
                return true;
            }
        } catch (error: any) {
            console.error('❌ Lỗi validate ngày:', error);
            console.error('❌ Error details:', error.response?.data);
            setDateValidationError('');
            return true; // Nếu API lỗi, cho phép tiếp tục (fail-safe)
        }
    };

    // ===== VALIDATE BÁC SĨ LÀM VIỆC =====
    const validateBacSiLamViec = async (bacSiId: string, ngay: string) => {
        try {
            console.log('🔍 Validating bác sĩ:', bacSiId, 'ngày:', ngay);
            const response = await validationApi.checkBacSiLamViec(parseInt(bacSiId), ngay);
            console.log('✅ Response:', response);

            if (!response || typeof response.valid === 'undefined') {
                console.error('❌ Invalid response structure:', response);
                return true; // Fail-safe
            }

            if (!response.valid) {
                setDoctorValidationError(response.message);
                toast.error(`❌ ${response.message}`, {
                    position: "top-center",
                    autoClose: 4000,
                });
                return false;
            } else {
                setDoctorValidationError('');
                return true;
            }
        } catch (error: any) {
            console.error('❌ Lỗi validate bác sĩ:', error);
            console.error('❌ Error details:', error.response?.data);
            setDoctorValidationError('');
            return true; // Fail-safe
        }
    };

    const handleSubmit = async () => {
        // ===== VALIDATION BƯỚC 1: Kiểm tra đầy đủ thông tin =====
        if (!formData.chuyen_khoa_id || !formData.bac_si_id || !formData.ngay_kham || !formData.gio_kham) {
            toast.error('Vui lòng điền đầy đủ thông tin');
            return;
        }

        // ===== VALIDATION BƯỚC 2: KIỂM TRA CHẶT CHẼ NGÀY GIỜ =====
        const selectedDate = new Date(formData.ngay_kham);
        selectedDate.setHours(0, 0, 0, 0);

        const now = new Date();
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // 2.1: Không được chọn ngày quá khứ
        if (selectedDate < today) {
            toast.error('❌ Không thể đặt lịch cho ngày đã qua!');
            return;
        }

        // 2.2: Nếu chọn hôm nay, kiểm tra giờ khám
        if (selectedDate.getTime() === today.getTime()) {
            const [selectedHour, selectedMinute] = formData.gio_kham.split(':').map(Number);
            const selectedTotalMinutes = selectedHour * 60 + selectedMinute;
            const currentTotalMinutes = now.getHours() * 60 + now.getMinutes();

            // Phải đặt trước ít nhất 30 phút
            if (selectedTotalMinutes <= currentTotalMinutes + 30) {
                toast.error('❌ Giờ khám phải sau thời điểm hiện tại ít nhất 30 phút!');
                return;
            }
        }

        // 2.3: Kiểm tra giờ khám có nằm trong danh sách cho phép không
        if (!gioKhamOptions.includes(formData.gio_kham)) {
            toast.error('❌ Giờ khám không hợp lệ!');
            return;
        }

        setLoading(true);
        try {
            // Nếu đặt cho người thân, lưu thông tin người thân vào DB trước
            if (datChoAi === 'nguoi-than') {
                try {
                    const nguoiThanData = {
                        ho_ten: formData.benh_nhan_ho_ten,
                        ngay_sinh: formData.benh_nhan_ngay_sinh,
                        gioi_tinh: formData.benh_nhan_gioi_tinh,
                        so_dien_thoai: formData.benh_nhan_so_dien_thoai,
                        dia_chi: formData.benh_nhan_dia_chi,
                        cccd: formData.benh_nhan_cccd,
                        quan_he: formData.nguoi_than_quan_he || 'Khác',
                        ghi_chu: `Đã từng đặt lịch khám ngày ${new Date().toLocaleDateString('vi-VN')}`
                    };
                    await axiosClient.post('/nguoi-than', nguoiThanData);
                    console.log('✅ Đã lưu thông tin người thân vào DB');
                } catch (error) {
                    console.log('⚠️ Không thể lưu người thân (có thể đã tồn tại):', error);
                    // Không dừng flow, vẫn tiếp tục đặt lịch
                }
            }

            // ✅ Chuẩn bị data để gửi lên backend
            const datLichPayload: any = {
                chuyen_khoa_id: parseInt(formData.chuyen_khoa_id),
                bac_si_id: parseInt(formData.bac_si_id),
                ngay_kham: formData.ngay_kham,
                gio_kham: formData.gio_kham,
                ly_do_kham: formData.ly_do_kham,
                benh_nhan_ho_ten: formData.benh_nhan_ho_ten,
                benh_nhan_ngay_sinh: formData.benh_nhan_ngay_sinh,
                benh_nhan_gioi_tinh: formData.benh_nhan_gioi_tinh,
                benh_nhan_so_dien_thoai: formData.benh_nhan_so_dien_thoai,
                benh_nhan_dia_chi: formData.benh_nhan_dia_chi,
                benh_nhan_cccd: formData.benh_nhan_cccd,
                benh_nhan_ma_bhyt: formData.benh_nhan_ma_bhyt,
            };

            // ✅ CHỈ GỬI thông tin người thân KHI thực sự đặt cho người thân
            if (datChoAi === 'nguoi-than') {
                datLichPayload.nguoi_than_ho_ten = formData.nguoi_than_ho_ten;
                datLichPayload.nguoi_than_so_dien_thoai = formData.nguoi_than_so_dien_thoai;
                datLichPayload.nguoi_than_quan_he = formData.nguoi_than_quan_he || 'Khác';
            }

            // ✅ GỬI thông tin liên hệ khẩn cấp (nếu có nhập) - CHO CẢ 2 TRƯỜNG HỢP
            console.log('🔍 DEBUG - datChoAi:', datChoAi);
            console.log('🔍 DEBUG - lien_he_khan_cap_ho_ten:', formData.lien_he_khan_cap_ho_ten);
            console.log('🔍 DEBUG - lien_he_khan_cap_so_dien_thoai:', formData.lien_he_khan_cap_so_dien_thoai);

            // Chỉ gửi khi có nhập thông tin liên hệ khẩn cấp
            if (formData.lien_he_khan_cap_ho_ten && formData.lien_he_khan_cap_so_dien_thoai) {
                console.log('✅ Đang gửi thông tin liên hệ khẩn cấp!');
                datLichPayload.nguoi_lien_he_khan_cap = formData.lien_he_khan_cap_ho_ten;
                datLichPayload.sdt_lien_he_khan_cap = formData.lien_he_khan_cap_so_dien_thoai;
                datLichPayload.quan_he_nguoi_lien_he = formData.lien_he_khan_cap_quan_he || '';
            } else {
                console.log('⚠️ KHÔNG có thông tin liên hệ khẩn cấp - Backend sẽ fallback về người đặt lịch');
            }

            console.log('📤 Payload gửi lên:', datLichPayload);

            // Đặt lịch khám
            const response: any = await appointmentApi.datLich(datLichPayload);

            if (response.success) {
                toast.success('✅ Đặt lịch khám thành công!');
                navigate('/lich-su-dat-lich');
            }
        } catch (error: any) {
            console.error('❌ Lỗi đặt lịch:', error);

            // Xử lý error message từ backend
            let errorMessage = 'Đặt lịch thất bại. Vui lòng thử lại.';

            if (error.response?.data?.message) {
                // Backend trả về message rõ ràng
                errorMessage = error.response.data.message;
            } else if (error.response?.data?.error) {
                errorMessage = error.response.data.error;
            } else if (error.message) {
                errorMessage = error.message;
            }

            // Hiển thị toast error với icon
            toast.error(errorMessage, {
                position: "top-center",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
            });

            // Nếu là lỗi khung giờ đầy, refresh lại slots
            if (errorMessage.includes('đầy') || errorMessage.includes('đã đặt')) {
                // Trigger refresh slots
                const tempDate = formData.ngay_kham;
                setFormData({ ...formData, ngay_kham: '', gio_kham: '' });
                setTimeout(() => {
                    setFormData({ ...formData, ngay_kham: tempDate, gio_kham: '' });
                }, 100);
            }
        } finally {
            setLoading(false);
        }
    };

    const handleNext = async () => {
        // ===== STEP 1: Validate chuyên khoa =====
        if (step === 1 && !formData.chuyen_khoa_id) {
            toast.error('⚠️ Vui lòng chọn chuyên khoa!', { position: 'top-center' });
            return;
        }

        // ===== STEP 2: Validate bác sĩ =====
        if (step === 2) {
            if (!formData.bac_si_id) {
                toast.error('⚠️ Vui lòng chọn bác sĩ!', { position: 'top-center' });
                return;
            }
        }

        // ===== STEP 3: Validate ngày giờ khám =====
        if (step === 3) {
            if (!formData.ngay_kham || !formData.gio_kham) {
                toast.error('⚠️ Vui lòng chọn ngày và giờ khám!', { position: 'top-center' });
                return;
            }

            // Validate ngày không được trong quá khứ
            const selectedDate = new Date(formData.ngay_kham);
            selectedDate.setHours(0, 0, 0, 0);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                toast.error('❌ Không thể chọn ngày đã qua!', { position: 'top-center' });
                return;
            }

            // ✅ VALIDATE BÁC SĨ CÓ LÀM VIỆC NGÀY ĐÃ CHỌN KHÔNG
            const isValidDoctor = await validateBacSiLamViec(formData.bac_si_id, formData.ngay_kham);
            if (!isValidDoctor) {
                toast.error('❌ Bác sĩ không làm việc vào ngày này! Vui lòng chọn ngày khác hoặc bác sĩ khác.', {
                    position: 'top-center',
                    autoClose: 5000
                });
                return;
            }
        }

        // ===== STEP 4: Validate thông tin bệnh nhân và người thân =====
        if (step === 4) {
            // 4.1: Validate thông tin bệnh nhân (bắt buộc cho cả 2 trường hợp)
            if (!formData.benh_nhan_ho_ten || !formData.benh_nhan_ngay_sinh ||
                !formData.benh_nhan_gioi_tinh || !formData.benh_nhan_so_dien_thoai ||
                !formData.benh_nhan_dia_chi) {
                toast.error('⚠️ Vui lòng điền đầy đủ thông tin bệnh nhân!\n(Họ tên, ngày sinh, giới tính, SĐT, địa chỉ là bắt buộc)', {
                    position: 'top-center',
                    autoClose: 5000
                });
                return;
            }

            // 4.2: Validate RIÊNG cho trường hợp đặt cho người thân
            if (datChoAi === 'nguoi-than') {
                // Validate thông tin người đại diện (người đặt lịch)
                if (!formData.nguoi_than_ho_ten || !formData.nguoi_than_so_dien_thoai || !formData.nguoi_than_quan_he) {
                    toast.error('⚠️ Khi đặt lịch cho người thân, vui lòng điền đầy đủ:\n• Họ tên người đại diện (bạn)\n• Số điện thoại\n• Quan hệ với bệnh nhân', {
                        position: 'top-center',
                        autoClose: 6000
                    });
                    return;
                }

                // Validate số điện thoại định dạng Việt Nam
                const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
                if (!phoneRegex.test(formData.nguoi_than_so_dien_thoai)) {
                    toast.error('❌ Số điện thoại người đại diện không hợp lệ!\nVD: 0912345678 hoặc +84912345678', {
                        position: 'top-center',
                        autoClose: 5000
                    });
                    return;
                }
            }

            // 4.3: Validate số điện thoại bệnh nhân
            const phoneRegex = /^(0|\+84)[0-9]{9,10}$/;
            if (!phoneRegex.test(formData.benh_nhan_so_dien_thoai)) {
                toast.error('❌ Số điện thoại bệnh nhân không hợp lệ!\nVD: 0912345678 hoặc +84912345678', {
                    position: 'top-center',
                    autoClose: 5000
                });
                return;
            }

            // 4.4: Validate ngày sinh (không được lớn hơn ngày hiện tại)
            const birthDate = new Date(formData.benh_nhan_ngay_sinh);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (birthDate > today) {
                toast.error('❌ Ngày sinh không hợp lệ!', { position: 'top-center' });
                return;
            }

            // 4.5: Validate tuổi hợp lý (phải >= 1 tuổi và <= 150 tuổi)
            const age = today.getFullYear() - birthDate.getFullYear();
            if (age < 1 || age > 150) {
                toast.error('❌ Tuổi bệnh nhân không hợp lệ!', { position: 'top-center' });
                return;
            }
        }

        setStep(step + 1);
    };

    const handleBack = () => {
        if (step > 1) setStep(step - 1);
    };

    const selectedChuyenKhoa = chuyenKhoas.find(ck => ck.id === parseInt(formData.chuyen_khoa_id));
    const selectedBacSi = bacSis.find(bs => bs.id === parseInt(formData.bac_si_id));

    // ==================== LOGIC XỬ LÝ NGÀY GIỜ CHẶT CHẼ ====================
    const now = new Date();
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();
    const currentTotalMinutes = currentHour * 60 + currentMinute;

    // Xác định ngày hôm nay (00:00:00) - SỬ DỤNG LOCAL TIMEZONE
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    // ✅ FIX: Sử dụng local timezone thay vì UTC
    const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    // Xác định ngày mai
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowString = `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, '0')}-${String(tomorrow.getDate()).padStart(2, '0')}`;

    // Giờ khám cuối cùng trong ngày
    const lastTimeSlot = gioKhamOptions[gioKhamOptions.length - 1]; // '16:30'
    const [lastHour, lastMinute] = lastTimeSlot.split(':').map(Number);
    const lastSlotTotalMinutes = lastHour * 60 + lastMinute;

    // ===== LOGIC CHẶT CHẼ: Xác định ngày tối thiểu có thể đặt =====
    // Nếu hiện tại > giờ khám cuối cùng + 30 phút, BẮT BUỘC chuyển sang ngày mai
    const canBookToday = currentTotalMinutes < (lastSlotTotalMinutes - 30);

    const minDateString = canBookToday ? todayString : tomorrowString;
    const minDateObj = new Date(minDateString);
    minDateObj.setHours(0, 0, 0, 0);

    // Kiểm tra xem ngày được chọn có phải hôm nay không
    const isToday = formData.ngay_kham === todayString;

    // ===== HÀM KIỂM TRA GIỜ ĐÃ QUA =====
    const isTimePassed = (gioKham: string): boolean => {
        if (!isToday) return false; // Nếu không phải hôm nay, giờ nào cũng OK

        const [hours, minutes] = gioKham.split(':').map(Number);
        const slotTotalMinutes = hours * 60 + minutes;

        // Giờ đã qua nếu <= hiện tại + 30 phút
        const isPast = slotTotalMinutes <= currentTotalMinutes + 30;

        return isPast;
    };

    // ===== HÀM LỌC GIỜ KHÁM (Hiển thị TẤT CẢ, không lọc gì) =====
    const getAvailableTimeSlots = () => {
        // Nếu KHÔNG có data từ API
        if (khungGioSlots.length === 0) {
            return gioKhamOptions; // Hiển thị TẤT CẢ giờ
        }

        // Nếu CÓ data từ API → Hiển thị TẤT CẢ
        return khungGioSlots.map(s => s.gio_kham);
    };

    const availableTimeSlots = getAvailableTimeSlots();

    // ===== HÀM LẤY THÔNG TIN SLOT (Để hiển thị badge số lượng) =====
    const getSlotInfo = (gioKham: string): KhungGioSlot | null => {
        return khungGioSlots.find(slot => slot.gio_kham === gioKham) || null;
    }; return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-[#424242]">Đặt Lịch Khám Bệnh</h1>
                    <p className="text-[#757575] mt-2 text-lg">Đặt lịch hẹn với bác sĩ chuyên khoa</p>
                </div>
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-2 px-5 py-3 bg-[#F5F5F5] text-[#424242] rounded-2xl hover:bg-[#90CAF9] hover:text-white transition-all duration-300 shadow-md hover:shadow-lg"
                >
                    <Home size={20} />
                    <span className="hidden sm:inline font-medium">Về trang chủ</span>
                </button>
            </div>

            {/* Selector: Đặt lịch cho ai? */}
            <div className="bg-gradient-to-br from-purple-50 to-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 border-2 border-purple-100">
                <h3 className="text-lg font-bold text-[#424242] mb-4 flex items-center gap-2">
                    <Users className="text-purple-600" size={24} />
                    Người tới khám
                </h3>

                <div className="flex flex-col sm:flex-row gap-4">
                    <button
                        type="button"
                        onClick={() => {
                            setDatChoAi('chinh-toi');
                            setSelectedNguoiThanId('');
                            // ✅ XÓA thông tin người thân khi chuyển về "Chính tôi"
                            setFormData(prev => ({
                                ...prev,
                                nguoi_than_ho_ten: '',
                                nguoi_than_so_dien_thoai: '',
                                nguoi_than_quan_he: '',
                                lien_he_khan_cap_ho_ten: '',
                                lien_he_khan_cap_so_dien_thoai: '',
                                lien_he_khan_cap_quan_he: ''
                            }));
                        }}
                        className={`flex-1 flex items-center gap-3 p-5 rounded-2xl border-2 transition-all duration-300 ${datChoAi === 'chinh-toi'
                            ? 'border-purple-500 bg-purple-50 shadow-lg'
                            : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50/50'
                            }`}
                    >
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${datChoAi === 'chinh-toi' ? 'border-purple-500' : 'border-gray-300'
                            }`}>
                            {datChoAi === 'chinh-toi' && (
                                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            <User size={20} className={datChoAi === 'chinh-toi' ? 'text-purple-600' : 'text-gray-500'} />
                            <span className={`font-semibold ${datChoAi === 'chinh-toi' ? 'text-purple-700' : 'text-gray-600'}`}>
                                Khám cho bản thân
                            </span>
                        </div>
                    </button>

                    <button
                        type="button"
                        onClick={() => setDatChoAi('nguoi-than')}
                        className={`flex-1 flex items-center gap-3 p-5 rounded-2xl border-2 transition-all duration-300 ${datChoAi === 'nguoi-than'
                            ? 'border-purple-500 bg-purple-50 shadow-lg'
                            : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50/50'
                            }`}
                    >
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${datChoAi === 'nguoi-than' ? 'border-purple-500' : 'border-gray-300'
                            }`}>
                            {datChoAi === 'nguoi-than' && (
                                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                            )}
                        </div>
                        <div className="flex items-center gap-2">
                            <Users size={20} className={datChoAi === 'nguoi-than' ? 'text-purple-600' : 'text-gray-500'} />
                            <span className={`font-semibold ${datChoAi === 'nguoi-than' ? 'text-purple-700' : 'text-gray-600'}`}>
                                Khám cho người thân
                            </span>
                        </div>
                    </button>
                </div>

                {datChoAi === 'chinh-toi' && (
                    <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
                        <p className="text-sm text-blue-800">
                            ℹ️ Thông tin của bạn sẽ được tự động điền vào form đặt lịch
                        </p>
                    </div>
                )}

                {datChoAi === 'nguoi-than' && (
                    <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-100">
                        <p className="text-sm text-amber-800">
                            ⚠️ Vui lòng điền đầy đủ thông tin người thân khi đặt lịch. Thông tin này sẽ được lưu để sử dụng lại lần sau.
                        </p>
                    </div>
                )}
            </div>

            <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8">
                <div className="flex items-center justify-between max-w-4xl mx-auto">
                    {[
                        { num: 1, label: 'Chọn chuyên khoa', icon: Stethoscope },
                        { num: 2, label: 'Chọn bác sĩ', icon: User },
                        { num: 3, label: 'Chọn lịch', icon: Calendar },
                        { num: 4, label: 'Thông tin', icon: FileText },
                        { num: 5, label: 'Xác nhận', icon: Check }
                    ].map((s, i) => (
                        <div key={s.num} className="flex items-center flex-1">
                            <div className="flex flex-col items-center flex-1">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-semibold transition-all duration-300 ${step >= s.num
                                    ? 'bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] text-white shadow-[0_4px_15px_rgba(144,202,249,0.4)]'
                                    : 'bg-[#F5F5F5] text-[#757575]'
                                    }`}>
                                    {step > s.num ? <Check size={18} /> : <s.icon size={18} />}
                                </div>
                                <span className={`text-xs mt-2 font-semibold text-center ${step >= s.num ? 'text-[#424242]' : 'text-[#757575]'
                                    }`}>
                                    {s.label}
                                </span>
                            </div>
                            {i < 4 && (
                                <div className={`h-1 flex-1 mx-2 transition-all duration-300 rounded-full ${step > s.num ? 'bg-gradient-to-r from-[#90CAF9] to-[#64B5F6]' : 'bg-[#F5F5F5]'
                                    }`} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {step === 1 && (
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold text-[#424242] mb-6 flex items-center gap-3">
                            <div className="bg-[#90CAF9] bg-opacity-20 p-2 rounded-2xl">
                                <Stethoscope className="text-[#90CAF9]" size={28} />
                            </div>
                            Chọn Chuyên Khoa
                        </h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {chuyenKhoas.map(ck => (
                                <button
                                    key={ck.id}
                                    type="button"
                                    onClick={() => {
                                        setFormData({ ...formData, chuyen_khoa_id: ck.id.toString(), bac_si_id: '' });
                                    }}
                                    className={`p-5 rounded-2xl border-2 transition-all duration-300 text-center hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:-translate-y-1 ${formData.chuyen_khoa_id === ck.id.toString()
                                        ? 'border-[#90CAF9] bg-[#90CAF9] bg-opacity-10 shadow-[0_8px_20px_rgba(144,202,249,0.3)]'
                                        : 'border-[#F5F5F5] hover:border-[#90CAF9]'
                                        }`}
                                >
                                    <div className="text-4xl mb-3">{ck.icon || '🏥'}</div>
                                    <div className="font-bold text-[#424242] text-sm">{ck.ten_chuyen_khoa}</div>
                                    {ck.mo_ta && (
                                        <div className="text-xs text-[#757575] mt-2 line-clamp-2">{ck.mo_ta}</div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold text-[#424242] mb-6 flex items-center gap-3">
                            <div className="bg-[#A5D6A7] bg-opacity-20 p-2 rounded-2xl">
                                <User className="text-[#A5D6A7]" size={28} />
                            </div>
                            Chọn Bác Sĩ
                        </h2>
                        {bacSis.length === 0 ? (
                            <p className="text-[#757575] text-center py-12 text-lg">Chưa có bác sĩ cho chuyên khoa này</p>
                        ) : (
                            <div className="grid md:grid-cols-2 gap-5">
                                {bacSis.map(bs => {
                                    const isNghiPhep = bs.trang_thai === 'Nghỉ phép';
                                    return (
                                        <button
                                            key={bs.id}
                                            type="button"
                                            onClick={() => !isNghiPhep && setFormData({ ...formData, bac_si_id: bs.id.toString() })}
                                            disabled={isNghiPhep}
                                            className={`p-5 rounded-2xl border-2 transition-all duration-300 text-left relative ${isNghiPhep
                                                ? 'opacity-60 cursor-not-allowed bg-gray-50 border-gray-200'
                                                : 'hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:-translate-y-1'
                                                } ${formData.bac_si_id === bs.id.toString() && !isNghiPhep
                                                    ? 'border-[#A5D6A7] bg-[#A5D6A7] bg-opacity-10 shadow-[0_8px_20px_rgba(165,214,167,0.3)]'
                                                    : 'border-[#F5F5F5] hover:border-[#A5D6A7]'
                                                }`}
                                        >
                                            <div className="flex items-start gap-4">
                                                <div className="w-16 h-16 bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg overflow-hidden">
                                                    {bs.anh_dai_dien ? (
                                                        <img
                                                            src={`http://localhost:5000${bs.anh_dai_dien}`}
                                                            alt={bs.ho_ten}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <Stethoscope size={28} className="text-white" />
                                                    )}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <h3 className="font-bold text-[#424242] text-lg">{bs.ho_ten}</h3>
                                                        {isNghiPhep && (
                                                            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-lg whitespace-nowrap">
                                                                Nghỉ phép
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-[#757575] mt-1">{selectedChuyenKhoa?.ten_chuyen_khoa}</p>
                                                    <div className="flex items-center gap-4 mt-2 text-sm">
                                                        <span className="flex items-center gap-1 text-[#FFB74D]">
                                                            <Star size={14} fill="currentColor" />
                                                            <span className="font-semibold">4.8</span>
                                                        </span>
                                                        <span className="flex items-center gap-1 text-[#757575]">
                                                            <Award size={14} />
                                                            <span>10+ năm KN</span>
                                                        </span>
                                                    </div>
                                                    {bs.hoc_van && (
                                                        <p className="text-xs text-[#757575] mt-2 line-clamp-2">{bs.hoc_van}</p>
                                                    )}
                                                </div>
                                            </div>
                                            {isNghiPhep && (
                                                <div className="absolute inset-0 flex items-center justify-center bg-white/70 rounded-2xl backdrop-blur-sm">
                                                    <div className="text-center px-4">
                                                        <AlertCircle className="text-red-500 mx-auto mb-2" size={24} />
                                                        <p className="text-sm font-semibold text-red-700">Bác sĩ đang nghỉ phép</p>
                                                        <p className="text-xs text-gray-600 mt-1">Không thể đặt lịch</p>
                                                    </div>
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 space-y-8">
                    <h2 className="text-2xl font-bold text-[#424242] mb-6 flex items-center gap-3">
                        <div className="bg-[#FFB74D] bg-opacity-20 p-2 rounded-2xl">
                            <Calendar className="text-[#FFB74D]" size={28} />
                        </div>
                        Chọn Ngày & Giờ Khám
                    </h2>

                    {/* Thông báo động dựa trên thời gian thực */}
                    {!canBookToday && (
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300 rounded-2xl p-5 flex items-start gap-4 shadow-lg">
                            <div className="bg-red-100 p-3 rounded-xl">
                                <Clock size={28} className="text-red-600 flex-shrink-0" />
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-red-700 text-xl mb-2">
                                    ⚠️ Đã quá giờ đặt lịch hôm nay
                                </p>
                                <p className="text-gray-700 leading-relaxed">
                                    Hiện tại là <strong className="text-red-600">{now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</strong>.
                                    Bạn chỉ có thể đặt lịch từ <strong className="text-blue-600">{minDateObj.toLocaleDateString('vi-VN')}</strong> trở đi.
                                </p>
                                <p className="text-sm text-gray-600 mt-2">
                                    💡 Giờ khám cuối trong ngày: <strong>{lastTimeSlot}</strong>
                                </p>
                            </div>
                        </div>
                    )}

                    {canBookToday && isToday && availableTimeSlots.length < gioKhamOptions.length && (
                        <div className="bg-gradient-to-r from-yellow-50 to-amber-50 border-2 border-yellow-400 rounded-2xl p-5 flex items-start gap-4">
                            <div className="bg-yellow-100 p-3 rounded-xl">
                                <Clock size={28} className="text-yellow-700 flex-shrink-0" />
                            </div>
                            <div className="flex-1">
                                <p className="font-bold text-yellow-800 text-lg mb-2">
                                    ⏰ Một số khung giờ đã qua
                                </p>
                                <p className="text-gray-700">
                                    Hiện tại là <strong className="text-yellow-700">{now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</strong>.
                                    Chỉ hiển thị các khung giờ từ <strong className="text-blue-600">
                                        {now.getHours()}:{String(now.getMinutes() + 30).padStart(2, '0')}</strong> trở đi.
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="grid md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-semibold text-[#424242] mb-3">
                                Ngày Khám <span className="text-[#EF9A9A]">*</span>
                            </label>

                            {/* ⚠️ CẢNH BÁO NẾU BÁC SĨ KHÔNG LÀM VIỆC */}
                            {doctorValidationError && (
                                <div className="mb-3 p-4 bg-red-50 border-2 border-red-300 rounded-xl">
                                    <div className="flex items-start gap-3">
                                        <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-red-800 mb-1">
                                                ❌ Không thể đặt lịch
                                            </p>
                                            <p className="text-xs text-red-700">
                                                {doctorValidationError}
                                            </p>
                                            <p className="text-xs text-red-600 mt-2 font-medium">
                                                → Vui lòng quay lại bước 2 chọn bác sĩ khác hoặc chọn ngày khác
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <DatePicker
                                selected={formData.ngay_kham ? new Date(formData.ngay_kham) : null}
                                onChange={async (date: Date | null) => {
                                    if (date) {
                                        // Validate ngày không được trong quá khứ
                                        const selectedDate = new Date(date);
                                        selectedDate.setHours(0, 0, 0, 0);

                                        const today = new Date();
                                        today.setHours(0, 0, 0, 0);

                                        if (selectedDate < today) {
                                            toast.error('❌ Không thể chọn ngày đã qua!', {
                                                position: "top-center",
                                                autoClose: 3000,
                                            });
                                            return; // Không cập nhật state
                                        }

                                        // ✅ FIX: Sử dụng local timezone
                                        const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

                                        // ✅ VALIDATE NGÀY KHÁM NGAY LẬP TỨC
                                        const isValid = await validateNgayKham(dateString);
                                        if (!isValid) {
                                            return; // Không cho chọn ngày này
                                        }

                                        // Reset giờ khám khi đổi ngày
                                        setFormData({ ...formData, ngay_kham: dateString, gio_kham: '' });

                                        // ✅ CLEAR ERROR MESSAGES
                                        setDateValidationError('');
                                        setDoctorValidationError('');

                                        // ✅ VALIDATE BÁC SĨ NẾU ĐÃ CHỌN
                                        if (formData.bac_si_id) {
                                            await validateBacSiLamViec(formData.bac_si_id, dateString);
                                        }
                                    }
                                }}
                                minDate={minDateObj}
                                filterDate={(date) => {
                                    // ẨN HOÀN TOÀN các ngày trước minDateObj
                                    const checkDate = new Date(date);
                                    checkDate.setHours(0, 0, 0, 0);

                                    // ✅ Kiểm tra ngày >= minDateObj
                                    if (checkDate < minDateObj) {
                                        return false;
                                    }

                                    // ✅ DISABLE NGÀY NGHỈ
                                    const dateString = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
                                    const isNgayNghi = ngayNghiList.includes(dateString);

                                    return !isNgayNghi; // True = có thể chọn, False = disable
                                }}
                                locale={vi}
                                dateFormat="dd/MM/yyyy"
                                placeholderText="Chọn ngày khám"
                                className={`w-full px-5 py-4 border-2 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent transition-all duration-300 ${dateValidationError ? 'border-red-500 bg-red-50' : 'border-[#F5F5F5]'
                                    }`}
                                calendarClassName="custom-datepicker"
                                excludeDateIntervals={[
                                    {
                                        start: new Date('2000-01-01'),
                                        end: new Date(minDateObj.getTime() - 24 * 60 * 60 * 1000)
                                    }
                                ]}
                                showYearDropdown
                                scrollableYearDropdown
                                yearDropdownItemNumber={2}
                                required
                            />
                            {dateValidationError && (
                                <p className="text-red-600 text-sm mt-2 flex items-center gap-2">
                                    <AlertCircle size={16} />
                                    {dateValidationError}
                                </p>
                            )}
                            <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-xl">
                                <p className="text-xs text-amber-800 flex items-center gap-2">
                                    <AlertCircle size={14} className="flex-shrink-0" />
                                    <span>
                                        <strong>Lưu ý:</strong> Chỉ có thể đặt lịch từ ngày <strong>{minDateObj.toLocaleDateString('vi-VN')}</strong> trở đi.
                                        {!canBookToday && ' (Hôm nay đã hết giờ khám)'}
                                    </span>
                                </p>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#424242] mb-3">
                                Giờ Khám <span className="text-[#EF9A9A]">*</span>
                            </label>
                            <select
                                required
                                value={formData.gio_kham}
                                onChange={(e) => setFormData({ ...formData, gio_kham: e.target.value })}
                                className="w-full px-5 py-4 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent transition-all duration-300"
                            >
                                <option value="">-- Chọn giờ --</option>
                                {availableTimeSlots.length > 0 ? (
                                    availableTimeSlots.map((gio) => (
                                        <option key={gio} value={gio}>{gio}</option>
                                    ))
                                ) : (
                                    <option disabled>Không còn giờ khám hôm nay</option>
                                )}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-[#424242] mb-4">
                            Hoặc chọn giờ khám từ lịch dưới đây:
                        </label>
                        {!formData.ngay_kham ? (
                            <div className="text-center py-8 bg-[#E3F2FD] rounded-2xl border-2 border-[#90CAF9] border-opacity-30">
                                <Calendar size={48} className="mx-auto mb-3 text-[#90CAF9]" />
                                <p className="text-[#424242] font-semibold">
                                    Vui lòng chọn ngày khám trước
                                </p>
                            </div>
                        ) : availableTimeSlots.length > 0 ? (
                            <>
                                {/* ✅ CẢNH BÁO NỔI BẬT: Khi chọn ngày hôm nay */}
                                {isToday && (
                                    <div className="mb-4 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-xl">
                                        <div className="flex items-start gap-3">
                                            <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                                            <div className="flex-1">
                                                <p className="text-sm font-semibold text-yellow-800 mb-1">
                                                    ⚠️ Lưu ý khi đặt lịch hôm nay:
                                                </p>
                                                <ul className="text-xs text-yellow-700 space-y-1 list-disc list-inside">
                                                    <li>Giờ hiện tại: <strong>{currentHour}:{String(currentMinute).padStart(2, '0')}</strong></li>
                                                    <li>Các khung giờ <strong>đã qua</strong> hoặc <strong>quá gần</strong> (dưới 30 phút) sẽ bị vô hiệu hóa</li>
                                                    <li>Nếu không còn giờ phù hợp, vui lòng chọn <strong>ngày mai</strong></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {loadingSlots && (
                                    <div className="mb-4 text-center text-blue-600 flex items-center justify-center gap-2">
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                                        <span>Đang tải thông tin khung giờ...</span>
                                    </div>
                                )}

                                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                                    {availableTimeSlots.map((gio) => {
                                        const slotInfo = getSlotInfo(gio);
                                        const isSelected = formData.gio_kham === gio;
                                        const isFull = slotInfo && !slotInfo.kha_dung; // Khung giờ đã đầy
                                        const isPast = isTimePassed(gio); // Giờ đã qua
                                        const isDisabled = isFull || isPast; // Disable nếu đầy HOẶC đã qua

                                        // Xác định màu sắc dựa trên mức độ đầy
                                        let badgeColor = 'bg-green-100 text-green-700';
                                        let badgeText = 'Đang tải...';

                                        if (isPast) {
                                            // Giờ đã qua
                                            badgeColor = 'bg-gray-200 text-gray-500';
                                            badgeText = 'Đã qua';
                                        } else if (slotInfo) {
                                            // Có data từ API
                                            badgeText = slotInfo.so_con_lai > 0
                                                ? `${slotInfo.so_con_lai} chỗ`
                                                : 'Đầy';

                                            if (slotInfo.muc_do_day === 'Sắp đầy') {
                                                badgeColor = 'bg-orange-100 text-orange-700';
                                            } else if (slotInfo.muc_do_day === 'Trống') {
                                                badgeColor = 'bg-blue-100 text-blue-700';
                                            } else if (slotInfo.muc_do_day === 'Đầy') {
                                                badgeColor = 'bg-red-100 text-red-700';
                                            }
                                        } else if (loadingSlots) {
                                            // Đang loading
                                            badgeColor = 'bg-gray-100 text-gray-500';
                                            badgeText = '...';
                                        } else {
                                            // Chưa có data (fallback)
                                            badgeColor = 'bg-gray-100 text-gray-600';
                                            badgeText = 'N/A';
                                        }

                                        return (
                                            <button
                                                key={gio}
                                                type="button"
                                                onClick={() => {
                                                    if (isDisabled) {
                                                        // ✅ THÔNG BÁO NGAY khi click vào slot disabled
                                                        if (isPast) {
                                                            toast.warning(`⏰ Giờ ${gio} đã qua! Vui lòng chọn giờ khác.`, {
                                                                position: "top-center",
                                                                autoClose: 3000,
                                                            });
                                                        } else if (isFull) {
                                                            toast.warning(`😔 Giờ ${gio} đã đầy! Vui lòng chọn giờ khác.`, {
                                                                position: "top-center",
                                                                autoClose: 3000,
                                                            });
                                                        }
                                                        return;
                                                    }
                                                    setFormData({ ...formData, gio_kham: gio });
                                                }}
                                                disabled={isDisabled}
                                                className={`relative p-4 rounded-2xl border-2 font-semibold transition-all duration-300 ${isDisabled
                                                    ? 'opacity-40 cursor-not-allowed border-gray-300 bg-gray-50 text-gray-400'
                                                    : isSelected
                                                        ? 'border-[#90CAF9] bg-[#90CAF9] bg-opacity-20 text-[#90CAF9] shadow-[0_4px_15px_rgba(144,202,249,0.3)] hover:scale-105'
                                                        : 'border-[#F5F5F5] hover:border-[#90CAF9] text-[#424242] hover:scale-105'
                                                    }`}
                                            >
                                                <div className="flex flex-col items-center gap-1">
                                                    <div className="flex items-center gap-1">
                                                        <Clock size={16} className="inline" />
                                                        <span>{gio}</span>
                                                    </div>

                                                    {/* Badge hiển thị số chỗ còn lại - LUÔN HIỂN THỊ */}
                                                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${badgeColor}`}>
                                                        {badgeText}
                                                    </span>
                                                </div>

                                                {/* Checkmark khi được chọn */}
                                                {isSelected && !isDisabled && (
                                                    <Check size={16} className="absolute top-1 right-1 text-[#90CAF9] animate-bounce-once" />
                                                )}

                                                {/* Icon X khi đầy */}
                                                {isFull && !isPast && (
                                                    <div className="absolute top-1 right-1 bg-red-100 rounded-full p-1">
                                                        <X size={12} className="text-red-600" />
                                                    </div>
                                                )}

                                                {/* Icon Clock khi đã qua giờ */}
                                                {isPast && (
                                                    <div className="absolute top-1 right-1 bg-gray-200 rounded-full p-1">
                                                        <Clock size={12} className="text-gray-500" />
                                                    </div>
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-200">
                                    <p className="text-sm text-blue-800 font-medium flex items-center gap-2">
                                        <Check size={16} className="text-green-600" />
                                        Hiển thị <strong className="text-blue-600">{availableTimeSlots.length}/{gioKhamOptions.length}</strong> khung giờ
                                    </p>

                                    {isToday && (
                                        <p className="text-xs text-gray-600 mt-2">
                                            ⏱️ Giờ hiện tại: {Math.floor(currentTotalMinutes / 60)}:{String(currentTotalMinutes % 60).padStart(2, '0')} - Các giờ đã qua hoặc quá gần (cần trước 30 phút) sẽ bị vô hiệu hóa
                                        </p>
                                    )}
                                    {khungGioSlots.length > 0 ? (
                                        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
                                            <div className="flex items-center gap-1">
                                                <span className="w-3 h-3 rounded-full bg-blue-100 border border-blue-300"></span>
                                                <span className="text-gray-600">Trống</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <span className="w-3 h-3 rounded-full bg-green-100 border border-green-300"></span>
                                                <span className="text-gray-600">Còn chỗ</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <span className="w-3 h-3 rounded-full bg-orange-100 border border-orange-300"></span>
                                                <span className="text-gray-600">Sắp đầy</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <span className="w-3 h-3 rounded-full bg-red-100 border border-red-300"></span>
                                                <span className="text-gray-600">Đầy</span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <span className="w-3 h-3 rounded-full bg-gray-200 border border-gray-300"></span>
                                                <span className="text-gray-600">Đã qua</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <p className="text-xs text-gray-500 mt-2">
                                            ℹ️ Chưa có thông tin chi tiết về số chỗ trống. Vui lòng chọn bác sĩ và ngày khám.
                                        </p>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="text-center py-10 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl border-2 border-red-200">
                                <div className="bg-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Clock size={40} className="text-red-600" />
                                </div>
                                <p className="text-red-700 font-bold text-xl mb-2">
                                    {isToday ? '⏰ Đã hết giờ khám cho hôm nay' : '❌ Không có giờ khám'}
                                </p>
                                <p className="text-gray-600 mb-4 px-4">
                                    {isToday
                                        ? `Giờ hiện tại (${now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}) đã quá muộn để đặt lịch hôm nay.`
                                        : 'Vui lòng liên hệ bệnh viện để được hỗ trợ.'
                                    }
                                </p>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const nextDay = new Date(today);
                                        nextDay.setDate(nextDay.getDate() + 1);
                                        // ✅ FIX: Sử dụng local timezone
                                        const nextDayString = `${nextDay.getFullYear()}-${String(nextDay.getMonth() + 1).padStart(2, '0')}-${String(nextDay.getDate()).padStart(2, '0')}`;
                                        setFormData({ ...formData, ngay_kham: nextDayString, gio_kham: '' });
                                    }}
                                    className="mt-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-300 font-semibold"
                                >
                                    📅 Chọn ngày mai ({tomorrow.toLocaleDateString('vi-VN')})
                                </button>
                            </div>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-[#424242] mb-3">
                            Lý Do Khám (Tùy chọn)
                        </label>
                        <textarea
                            rows={4}
                            value={formData.ly_do_kham}
                            onChange={(e) => setFormData({ ...formData, ly_do_kham: e.target.value })}
                            placeholder="Mô tả triệu chứng hoặc lý do khám bệnh..."
                            className="w-full px-5 py-4 border-2 border-[#F5F5F5] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#90CAF9] focus:border-transparent transition-all duration-300"
                        />
                    </div>
                </div>
            )}

            {step === 4 && (
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 space-y-8">
                    <h2 className="text-2xl font-bold text-[#424242] mb-6 flex items-center gap-3">
                        <div className="bg-[#9575CD] bg-opacity-20 p-2 rounded-2xl">
                            <FileText className="text-[#9575CD]" size={28} />
                        </div>
                        Thông Tin Bệnh Nhân
                    </h2>

                    {/* Thông tin bệnh nhân - BẮT BUỘC */}
                    <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border-2 border-blue-100">
                        <h3 className="text-lg font-bold text-[#424242] mb-4 flex items-center gap-2">
                            <User className="text-blue-600" size={20} />
                            Thông Tin Bệnh Nhân <span className="text-red-500 text-sm">(Bắt buộc)</span>
                        </h3>

                        <div className="grid md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-semibold text-[#424242] mb-2">
                                    Họ và tên <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.benh_nhan_ho_ten}
                                    onChange={(e) => setFormData({ ...formData, benh_nhan_ho_ten: e.target.value })}
                                    placeholder="Nhập họ tên bệnh nhân"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#424242] mb-2">
                                    Ngày sinh <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={formData.benh_nhan_ngay_sinh}
                                    onChange={(e) => setFormData({ ...formData, benh_nhan_ngay_sinh: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#424242] mb-2">
                                    Giới tính <span className="text-red-500">*</span>
                                </label>
                                <select
                                    required
                                    value={formData.benh_nhan_gioi_tinh}
                                    onChange={(e) => setFormData({ ...formData, benh_nhan_gioi_tinh: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                >
                                    <option value="">-- Chọn giới tính --</option>
                                    <option value="Nam">Nam</option>
                                    <option value="Nữ">Nữ</option>
                                    <option value="Khác">Khác</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#424242] mb-2">
                                    Số điện thoại <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="tel"
                                    required
                                    value={formData.benh_nhan_so_dien_thoai}
                                    onChange={(e) => setFormData({ ...formData, benh_nhan_so_dien_thoai: e.target.value })}
                                    placeholder="Nhập số điện thoại"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-sm font-semibold text-[#424242] mb-2">
                                    Địa chỉ <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.benh_nhan_dia_chi}
                                    onChange={(e) => setFormData({ ...formData, benh_nhan_dia_chi: e.target.value })}
                                    placeholder="Nhập địa chỉ"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#424242] mb-2">
                                    Số CCCD
                                </label>
                                <input
                                    type="text"
                                    value={formData.benh_nhan_cccd}
                                    onChange={(e) => setFormData({ ...formData, benh_nhan_cccd: e.target.value })}
                                    placeholder="Nhập số CCCD (nếu có)"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#424242] mb-2">
                                    Mã BHYT
                                </label>
                                <input
                                    type="text"
                                    value={formData.benh_nhan_ma_bhyt}
                                    onChange={(e) => setFormData({ ...formData, benh_nhan_ma_bhyt: e.target.value })}
                                    placeholder="Nhập mã BHYT (nếu có)"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Thông tin NGƯỜI ĐẠI DIỆN - CHỈ HIỂN THỊ KHI ĐẶT CHO NGƯỜI THÂN */}
                    {datChoAi === 'nguoi-than' && (
                        <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-6 border-2 border-purple-200">
                            <h3 className="text-lg font-bold text-[#424242] mb-4 flex items-center gap-2">
                                <Users className="text-purple-600" size={20} />
                                👨‍👩‍👧 Thông Tin Người Đại Diện (Bạn - Người đặt lịch) <span className="text-red-500 text-sm">* Bắt buộc</span>
                            </h3>

                            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mb-4 rounded-lg">
                                <div className="flex items-start gap-2">
                                    <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                                    <div className="flex-1">
                                        <p className="text-sm text-amber-800 font-medium">
                                            ⚠️ <strong>Quan trọng:</strong> Khi đặt lịch cho người thân, bạn cần điền thông tin của chính bạn (người đại diện) để bệnh viện liên lạc xác nhận lịch hẹn.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-semibold text-[#424242] mb-2">
                                        Họ tên người đại diện <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.nguoi_than_ho_ten}
                                        onChange={(e) => setFormData({ ...formData, nguoi_than_ho_ten: e.target.value })}
                                        placeholder="VD: Nguyễn Văn A"
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-[#424242] mb-2">
                                        Số điện thoại người đại diện <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel"
                                        required
                                        value={formData.nguoi_than_so_dien_thoai}
                                        onChange={(e) => setFormData({ ...formData, nguoi_than_so_dien_thoai: e.target.value })}
                                        placeholder="VD: 0912345678"
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-[#424242] mb-2">
                                        Quan hệ với bệnh nhân <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        required
                                        value={formData.nguoi_than_quan_he}
                                        onChange={(e) => setFormData({ ...formData, nguoi_than_quan_he: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                                    >
                                        <option value="">-- Chọn quan hệ --</option>
                                        <option value="Bố/Mẹ">Bố/Mẹ</option>
                                        <option value="Con">Con</option>
                                        <option value="Anh/Chị/Em">Anh/Chị/Em</option>
                                        <option value="Vợ/Chồng">Vợ/Chồng</option>
                                        <option value="Ông/Bà">Ông/Bà</option>
                                        <option value="Cháu">Cháu</option>
                                        <option value="Bạn bè">Bạn bè</option>
                                        <option value="Đồng nghiệp">Đồng nghiệp</option>
                                        <option value="Khác">Khác</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Thông tin LIÊN HỆ KHẨN CẤP - HIỂN THỊ CHO CẢ 2 TRƯỜNG HỢP */}
                    <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-6 border-2 border-red-100">
                        <h3 className="text-lg font-bold text-[#424242] mb-4 flex items-center gap-2">
                            <Users className="text-red-600" size={20} />
                            Thông Tin Liên Hệ Khẩn Cấp <span className="text-gray-500 text-sm">(Không bắt buộc)</span>
                        </h3>
                        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4 rounded-lg">
                            <div className="flex items-start gap-2">
                                <svg className="w-5 h-5 text-yellow-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                </svg>
                                <div className="flex-1">
                                    <p className="text-sm text-yellow-800 font-medium">
                                        💡 <strong>Lưu ý quan trọng:</strong>
                                    </p>
                                    {datChoAi === 'chinh-toi' ? (
                                        <ul className="text-sm text-yellow-700 mt-2 space-y-1">
                                            <li>• <strong>Nếu KHÔNG điền:</strong> Thông tin của bạn (người đặt lịch) sẽ được sử dụng làm liên hệ khẩn cấp</li>
                                            <li>• <strong>Nếu ĐIỀN ĐẦY ĐỦ:</strong> Thông tin này sẽ được ưu tiên khi bệnh viện cần liên lạc khẩn cấp</li>
                                        </ul>
                                    ) : (
                                        <ul className="text-sm text-yellow-700 mt-2 space-y-1">
                                            <li>• <strong>Nếu KHÔNG điền:</strong> Thông tin của bạn (người đặt lịch) sẽ được sử dụng làm liên hệ khẩn cấp cho người thân</li>
                                            <li>• <strong>Nếu ĐIỀN ĐẦY ĐỦ:</strong> Thông tin này sẽ được dùng khi bệnh viện cần liên lạc khẩn cấp về người thân</li>
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-sm font-semibold text-[#424242] mb-2">
                                    Họ và tên người liên hệ khẩn cấp
                                </label>
                                <input
                                    type="text"
                                    value={formData.lien_he_khan_cap_ho_ten}
                                    onChange={(e) => setFormData({ ...formData, lien_he_khan_cap_ho_ten: e.target.value })}
                                    placeholder="VD: Nguyễn Văn A"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#424242] mb-2">
                                    Số điện thoại người liên hệ khẩn cấp
                                </label>
                                <input
                                    type="tel"
                                    value={formData.lien_he_khan_cap_so_dien_thoai}
                                    onChange={(e) => setFormData({ ...formData, lien_he_khan_cap_so_dien_thoai: e.target.value })}
                                    placeholder="VD: 0912345678"
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-[#424242] mb-2">
                                    Quan hệ với bạn
                                </label>
                                <select
                                    value={formData.lien_he_khan_cap_quan_he}
                                    onChange={(e) => setFormData({ ...formData, lien_he_khan_cap_quan_he: e.target.value })}
                                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent"
                                >
                                    <option value="">-- Chọn quan hệ --</option>
                                    <option value="Bố">Bố</option>
                                    <option value="Mẹ">Mẹ</option>
                                    <option value="Anh/Chị">Anh/Chị</option>
                                    <option value="Em">Em</option>
                                    <option value="Vợ/Chồng">Vợ/Chồng</option>
                                    <option value="Con">Con</option>
                                    <option value="Bạn bè">Bạn bè</option>
                                    <option value="Đồng nghiệp">Đồng nghiệp</option>
                                    <option value="Khác">Khác</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {step === 5 && (
                <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-8 space-y-6">
                    <h2 className="text-2xl font-bold text-[#424242] mb-6 flex items-center gap-3">
                        <div className="bg-[#A5D6A7] bg-opacity-20 p-2 rounded-2xl">
                            <Check className="text-[#A5D6A7]" size={28} />
                        </div>
                        Xác Nhận Thông Tin Đặt Lịch
                    </h2>

                    <div className="space-y-5">
                        <div className="p-6 bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] bg-opacity-10 rounded-2xl border-2 border-[#90CAF9] border-opacity-20">
                            <h3 className="font-bold text-[#424242] mb-3 text-lg">Chuyên Khoa</h3>
                            <div className="flex items-center gap-3">
                                <span className="text-3xl">{selectedChuyenKhoa?.icon || '🏥'}</span>
                                <span className="text-xl font-semibold text-[#424242]">{selectedChuyenKhoa?.ten_chuyen_khoa}</span>
                            </div>
                        </div>

                        <div className="p-6 bg-gradient-to-br from-[#A5D6A7] to-[#81C784] bg-opacity-10 rounded-2xl border-2 border-[#A5D6A7] border-opacity-20">
                            <h3 className="font-bold text-[#424242] mb-3 text-lg">Bác Sĩ</h3>
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] rounded-2xl flex items-center justify-center shadow-lg overflow-hidden">
                                    {selectedBacSi?.anh_dai_dien ? (
                                        <img
                                            src={`http://localhost:5000${selectedBacSi.anh_dai_dien}`}
                                            alt={selectedBacSi.ho_ten}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <Stethoscope size={24} className="text-white" />
                                    )}
                                </div>
                                <div>
                                    <p className="font-bold text-[#424242] text-lg">{selectedBacSi?.ho_ten}</p>
                                    <div className="flex items-center gap-2 mt-1 text-sm">
                                        <span className="flex items-center gap-1 text-[#FFB74D]">
                                            <Star size={14} fill="currentColor" />
                                            <span className="font-semibold">4.8</span>
                                        </span>
                                        <span className="text-[#757575]">• 10+ năm kinh nghiệm</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-gradient-to-br from-[#FFB74D] to-[#FFA726] bg-opacity-10 rounded-2xl border-2 border-[#FFB74D] border-opacity-20">
                            <h3 className="font-bold text-[#424242] mb-4 text-lg">Lịch Khám</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="flex items-center gap-3 bg-white p-4 rounded-xl">
                                    <Calendar size={20} className="text-[#90CAF9]" />
                                    <span className="text-[#424242]">
                                        <strong>Ngày:</strong> {new Date(formData.ngay_kham).toLocaleDateString('vi-VN')}
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 bg-white p-4 rounded-xl">
                                    <Clock size={20} className="text-[#90CAF9]" />
                                    <span className="text-[#424242]">
                                        <strong>Giờ:</strong> {formData.gio_kham}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {formData.ly_do_kham && (
                            <div className="p-6 bg-[#F5F5F5] rounded-2xl">
                                <h3 className="font-bold text-[#424242] mb-3 text-lg">Lý Do Khám</h3>
                                <p className="text-[#424242] leading-relaxed">{formData.ly_do_kham}</p>
                            </div>
                        )}

                        <div className="p-6 bg-gradient-to-br from-blue-50 to-white rounded-2xl border-2 border-blue-100">
                            <h3 className="font-bold text-[#424242] mb-4 text-lg flex items-center gap-2">
                                <User className="text-blue-600" size={20} />
                                Thông Tin Bệnh Nhân
                            </h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="bg-white p-3 rounded-xl">
                                    <span className="text-sm text-gray-500">Họ tên:</span>
                                    <p className="font-semibold text-gray-700">{formData.benh_nhan_ho_ten}</p>
                                </div>
                                <div className="bg-white p-3 rounded-xl">
                                    <span className="text-sm text-gray-500">Ngày sinh:</span>
                                    <p className="font-semibold text-gray-700">
                                        {formData.benh_nhan_ngay_sinh ? new Date(formData.benh_nhan_ngay_sinh).toLocaleDateString('vi-VN') : ''}
                                    </p>
                                </div>
                                <div className="bg-white p-3 rounded-xl">
                                    <span className="text-sm text-gray-500">Giới tính:</span>
                                    <p className="font-semibold text-gray-700">{formData.benh_nhan_gioi_tinh}</p>
                                </div>
                                <div className="bg-white p-3 rounded-xl">
                                    <span className="text-sm text-gray-500">Số điện thoại:</span>
                                    <p className="font-semibold text-gray-700">{formData.benh_nhan_so_dien_thoai}</p>
                                </div>
                                {formData.benh_nhan_dia_chi && (
                                    <div className="bg-white p-3 rounded-xl md:col-span-2">
                                        <span className="text-sm text-gray-500">Địa chỉ:</span>
                                        <p className="font-semibold text-gray-700">{formData.benh_nhan_dia_chi}</p>
                                    </div>
                                )}
                                {formData.benh_nhan_cccd && (
                                    <div className="bg-white p-3 rounded-xl">
                                        <span className="text-sm text-gray-500">Số CCCD:</span>
                                        <p className="font-semibold text-gray-700">{formData.benh_nhan_cccd}</p>
                                    </div>
                                )}
                                {formData.benh_nhan_ma_bhyt && (
                                    <div className="bg-white p-3 rounded-xl">
                                        <span className="text-sm text-gray-500">Mã BHYT:</span>
                                        <p className="font-semibold text-gray-700">{formData.benh_nhan_ma_bhyt}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Hiển thị thông tin liên hệ khẩn cấp (khi đặt cho bản thân) */}
                        {datChoAi === 'chinh-toi' && (formData.lien_he_khan_cap_ho_ten || formData.lien_he_khan_cap_so_dien_thoai) && (
                            <div className="p-6 bg-gradient-to-br from-red-50 to-white rounded-2xl border-2 border-red-100">
                                <h3 className="font-bold text-[#424242] mb-4 text-lg flex items-center gap-2">
                                    <Users className="text-red-600" size={20} />
                                    🚨 Thông Tin Liên Hệ Khẩn Cấp
                                </h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {formData.lien_he_khan_cap_ho_ten && (
                                        <div className="bg-white p-3 rounded-xl">
                                            <span className="text-sm text-gray-500">Họ tên:</span>
                                            <p className="font-semibold text-gray-700">{formData.lien_he_khan_cap_ho_ten}</p>
                                        </div>
                                    )}
                                    {formData.lien_he_khan_cap_so_dien_thoai && (
                                        <div className="bg-white p-3 rounded-xl">
                                            <span className="text-sm text-gray-500">Số điện thoại:</span>
                                            <p className="font-semibold text-gray-700">{formData.lien_he_khan_cap_so_dien_thoai}</p>
                                        </div>
                                    )}
                                    {formData.lien_he_khan_cap_quan_he && (
                                        <div className="bg-white p-3 rounded-xl">
                                            <span className="text-sm text-gray-500">Quan hệ:</span>
                                            <p className="font-semibold text-gray-700">{formData.lien_he_khan_cap_quan_he}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Hiển thị thông tin người thân (khi đặt cho người thân) */}
                        {datChoAi === 'nguoi-than' && (formData.nguoi_than_ho_ten || formData.nguoi_than_so_dien_thoai) && (
                            <div className="p-6 bg-gradient-to-br from-purple-50 to-white rounded-2xl border-2 border-purple-100">
                                <h3 className="font-bold text-[#424242] mb-4 text-lg flex items-center gap-2">
                                    <Users className="text-purple-600" size={20} />
                                    👨‍👩‍👧 Thông Tin Người Thân (Bệnh nhân)
                                </h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {formData.nguoi_than_ho_ten && (
                                        <div className="bg-white p-3 rounded-xl">
                                            <span className="text-sm text-gray-500">Họ tên:</span>
                                            <p className="font-semibold text-gray-700">{formData.nguoi_than_ho_ten}</p>
                                        </div>
                                    )}
                                    {formData.nguoi_than_so_dien_thoai && (
                                        <div className="bg-white p-3 rounded-xl">
                                            <span className="text-sm text-gray-500">Số điện thoại:</span>
                                            <p className="font-semibold text-gray-700">{formData.nguoi_than_so_dien_thoai}</p>
                                        </div>
                                    )}
                                    {formData.nguoi_than_quan_he && (
                                        <div className="bg-white p-3 rounded-xl">
                                            <span className="text-sm text-gray-500">Quan hệ với bạn:</span>
                                            <p className="font-semibold text-gray-700">{formData.nguoi_than_quan_he}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="p-6 bg-gradient-to-br from-[#90CAF9] to-[#64B5F6] bg-opacity-10 rounded-2xl border-2 border-[#90CAF9] border-opacity-30">
                            <p className="text-sm text-[#424242] leading-relaxed">
                                <strong className="text-[#90CAF9]">Lưu ý:</strong> Vui lòng đến trước giờ hẹn 15 phút để làm thủ tục khám bệnh.
                                Mang theo CMND/CCCD và các kết quả xét nghiệm (nếu có).
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex justify-between items-center bg-white rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6">
                <button
                    onClick={handleBack}
                    disabled={step === 1}
                    className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 ${step === 1
                        ? 'bg-[#F5F5F5] text-[#BDBDBD] cursor-not-allowed'
                        : 'bg-[#757575] text-white hover:bg-[#616161] hover:shadow-lg hover:-translate-y-0.5'
                        }`}
                >
                    <ChevronLeft size={20} />
                    Quay lại
                </button>

                {step < 5 ? (
                    <button
                        onClick={handleNext}
                        className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#90CAF9] to-[#64B5F6] text-white rounded-2xl font-semibold hover:shadow-[0_8px_20px_rgba(144,202,249,0.4)] transition-all duration-300 hover:-translate-y-0.5"
                    >
                        Tiếp theo
                        <ChevronRight size={20} />
                    </button>
                ) : (
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#A5D6A7] to-[#81C784] text-white rounded-2xl font-semibold hover:shadow-[0_8px_20px_rgba(165,214,167,0.4)] transition-all duration-300 hover:-translate-y-0.5 disabled:bg-[#BDBDBD] disabled:shadow-none disabled:translate-y-0"
                    >
                        {loading ? 'Đang xử lý...' : 'Xác nhận đặt lịch'}
                        <Check size={20} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default DatLichKham;