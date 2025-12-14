import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Stethoscope, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '@/context/AuthContext';
import axiosClient from '@/api/axiosClient';

interface ChuyenKhoa {
    id: number;
    ten_chuyen_khoa: string;
    mo_ta: string;
}

interface BacSi {
    id: number;
    ho_ten: string;
    chuyen_khoa_id: number;
    chuyen_khoa: {
        ten_chuyen_khoa: string;
    };
    kinh_nghiem: string;
}

interface FormData {
    chuyen_khoa_id: string;
    bac_si_id: string;
    ngay_kham: string;
    gio_kham: string;
    ly_do_kham: string;
    trieu_chung: string;
}

const DatLich = () => {
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [chuyenKhoaList, setChuyenKhoaList] = useState<ChuyenKhoa[]>([]);
    const [bacSiList, setBacSiList] = useState<BacSi[]>([]);
    const [filteredBacSiList, setFilteredBacSiList] = useState<BacSi[]>([]);
    const [formData, setFormData] = useState<FormData>({
        chuyen_khoa_id: '',
        bac_si_id: '',
        ngay_kham: '',
        gio_kham: '',
        ly_do_kham: '',
        trieu_chung: ''
    });

    // Danh sách khung giờ khám
    const gioKham = [
        '07:00', '07:30', '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
        '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
    ];

    useEffect(() => {
        fetchChuyenKhoa();
        fetchBacSi();
    }, []);

    useEffect(() => {
        if (formData.chuyen_khoa_id) {
            const filtered = bacSiList.filter(
                bs => bs.chuyen_khoa_id === parseInt(formData.chuyen_khoa_id)
            );
            setFilteredBacSiList(filtered);
            // Reset bác sĩ nếu chuyên khoa thay đổi
            setFormData(prev => ({ ...prev, bac_si_id: '' }));
        } else {
            setFilteredBacSiList(bacSiList);
        }
    }, [formData.chuyen_khoa_id, bacSiList]);

    const fetchChuyenKhoa = async () => {
        try {
            const response = await axiosClient.get('/chuyen-khoa');
            setChuyenKhoaList(response.data);
        } catch (error: any) {
            console.error('Lỗi khi tải chuyên khoa:', error);
            toast.error('Không thể tải danh sách chuyên khoa');
        }
    };

    const fetchBacSi = async () => {
        try {
            const response = await axiosClient.get('/bac-si');
            setBacSiList(response.data);
            setFilteredBacSiList(response.data);
        } catch (error: any) {
            console.error('Lỗi khi tải bác sĩ:', error);
            toast.error('Không thể tải danh sách bác sĩ');
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Validate
        if (!formData.chuyen_khoa_id || !formData.bac_si_id || !formData.ngay_kham ||
            !formData.gio_kham || !formData.ly_do_kham) {
            toast.error('Vui lòng điền đầy đủ thông tin bắt buộc');
            return;
        }

        // Kiểm tra ngày khám phải từ hôm nay trở đi
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const ngayKham = new Date(formData.ngay_kham);
        if (ngayKham < today) {
            toast.error('Ngày khám phải từ hôm nay trở đi');
            return;
        }

        try {
            setLoading(true);
            const response = await axiosClient.post('/dat-lich', {
                bac_si_id: parseInt(formData.bac_si_id),
                chuyen_khoa_id: parseInt(formData.chuyen_khoa_id),
                ngay_kham: formData.ngay_kham,
                gio_kham: formData.gio_kham,
                ly_do_kham: formData.ly_do_kham,
                trieu_chung: formData.trieu_chung
            });

            toast.success('Đặt lịch khám thành công! Vui lòng kiểm tra email để xác nhận.');

            // Reset form
            setFormData({
                chuyen_khoa_id: '',
                bac_si_id: '',
                ngay_kham: '',
                gio_kham: '',
                ly_do_kham: '',
                trieu_chung: ''
            });
        } catch (error: any) {
            console.error('Lỗi khi đặt lịch:', error);
            toast.error(error.response?.data?.message || 'Không thể đặt lịch khám');
        } finally {
            setLoading(false);
        }
    };

    // Get minimum date (today)
    const getMinDate = () => {
        const today = new Date();
        return today.toISOString().split('T')[0];
    };

    return (
        <div className="p-6 max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Đặt lịch khám bệnh</h1>
                <p className="text-gray-600">Vui lòng điền đầy đủ thông tin để đặt lịch khám</p>
            </div>

            {/* Info Banner */}
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6">
                <div className="flex">
                    <AlertCircle className="h-5 w-5 text-blue-500 mr-3 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-700">
                        <p className="font-medium mb-1">Lưu ý khi đặt lịch:</p>
                        <ul className="list-disc list-inside space-y-1 text-blue-600">
                            <li>Vui lòng đến đúng giờ đã đặt</li>
                            <li>Mang theo CMND/CCCD và sổ khám bệnh (nếu có)</li>
                            <li>Có thể hủy lịch trước 24h qua trang "Lịch sử đặt lịch"</li>
                            <li>Bạn sẽ nhận email xác nhận sau khi đặt lịch thành công</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6">
                <div className="space-y-6">
                    {/* Chuyên khoa */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Chuyên khoa <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <Stethoscope className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <select
                                name="chuyen_khoa_id"
                                value={formData.chuyen_khoa_id}
                                onChange={handleChange}
                                required
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                                <option value="">-- Chọn chuyên khoa --</option>
                                {chuyenKhoaList.map(ck => (
                                    <option key={ck.id} value={ck.id}>
                                        {ck.ten_chuyen_khoa}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Bác sĩ */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Bác sĩ <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <select
                                name="bac_si_id"
                                value={formData.bac_si_id}
                                onChange={handleChange}
                                required
                                disabled={!formData.chuyen_khoa_id}
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                            >
                                <option value="">-- Chọn bác sĩ --</option>
                                {filteredBacSiList.map(bs => (
                                    <option key={bs.id} value={bs.id}>
                                        {bs.ho_ten} - {bs.chuyen_khoa?.ten_chuyen_khoa || 'N/A'}
                                    </option>
                                ))}
                            </select>
                        </div>
                        {!formData.chuyen_khoa_id && (
                            <p className="mt-1 text-sm text-gray-500">Vui lòng chọn chuyên khoa trước</p>
                        )}
                    </div>

                    {/* Ngày và giờ khám */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Ngày khám */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Ngày khám <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="date"
                                    name="ngay_kham"
                                    value={formData.ngay_kham}
                                    onChange={handleChange}
                                    min={getMinDate()}
                                    required
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* Giờ khám */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Giờ khám <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <select
                                    name="gio_kham"
                                    value={formData.gio_kham}
                                    onChange={handleChange}
                                    required
                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="">-- Chọn giờ --</option>
                                    {gioKham.map(gio => (
                                        <option key={gio} value={gio}>
                                            {gio}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Lý do khám */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Lý do khám <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <FileText className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                            <textarea
                                name="ly_do_kham"
                                value={formData.ly_do_kham}
                                onChange={handleChange}
                                required
                                rows={3}
                                placeholder="Ví dụ: Khám tổng quát, tái khám, khám bệnh..."
                                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Triệu chứng */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Triệu chứng (không bắt buộc)
                        </label>
                        <textarea
                            name="trieu_chung"
                            value={formData.trieu_chung}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Mô tả các triệu chứng bạn đang gặp phải..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="flex justify-end space-x-4 pt-4 border-t">
                        <button
                            type="button"
                            onClick={() => {
                                setFormData({
                                    chuyen_khoa_id: '',
                                    bac_si_id: '',
                                    ngay_kham: '',
                                    gio_kham: '',
                                    ly_do_kham: '',
                                    trieu_chung: ''
                                });
                            }}
                            className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                        >
                            Đặt lại
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                        >
                            {loading ? (
                                <>
                                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                    Đang xử lý...
                                </>
                            ) : (
                                <>
                                    <CheckCircle className="h-5 w-5 mr-2" />
                                    Đặt lịch khám
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default DatLich;
