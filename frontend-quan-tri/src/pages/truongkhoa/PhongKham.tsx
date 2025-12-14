import { useState, useEffect } from 'react';
import { truongKhoaApi } from '@/api/truongKhoaApi';
import { BuildingOffice2Icon, PencilSquareIcon, UserPlusIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

interface Room {
    id: number;
    so_phong: string;
    ten_phong: string;
    tang: number;
    suc_chua: number;
    trang_thai: string;
    bacSi?: any;
}

const PhongKham = () => {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [doctors, setDoctors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(6);
    const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
    const [selectedDoctorId, setSelectedDoctorId] = useState<number>(0);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            setLoading(true);
            const [roomsRes, doctorsRes]: any[] = await Promise.all([
                truongKhoaApi.getRooms(),
                truongKhoaApi.getDoctors()
            ]);
            if (roomsRes.success) setRooms(roomsRes.data);
            if (doctorsRes.success) setDoctors(doctorsRes.data);
        } catch (error: any) {
            alert(error.response?.data?.message || 'Không thể tải dữ liệu');
        } finally {
            setLoading(false);
        }
    };

    const handleAssignDoctor = async () => {
        if (!selectedRoom || !selectedDoctorId) return;
        try {
            const response: any = await truongKhoaApi.assignDoctorToRoom(selectedRoom.id, selectedDoctorId);
            if (response.success) {
                alert('Gán bác sĩ cho phòng khám thành công');
                setShowAssignModal(false);
                loadData();
            }
        } catch (error: any) {
            alert(error.response?.data?.message || 'Không thể gán bác sĩ');
        }
    };

    if (loading) {
        return <div className="flex justify-center items-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Quản lý Phòng khám</h1>
                <p className="text-gray-600 mt-1">Theo dõi và gán bác sĩ cho phòng khám</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms
                    .slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)
                    .map((room) => (
                        <div key={room.id} className="bg-white rounded-lg shadow p-6">
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center">
                                    <BuildingOffice2Icon className="h-10 w-10 text-blue-500 mr-3" />
                                    <div>
                                        <h3 className="text-lg font-semibold">{room.ten_phong}</h3>
                                        <p className="text-sm text-gray-500">Phòng {room.so_phong} - Tầng {room.tang}</p>
                                    </div>
                                </div>
                                <span className={`px-2 py-1 text-xs rounded-full ${room.trang_thai === 'Hoạt động' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                    }`}>
                                    {room.trang_thai}
                                </span>
                            </div>

                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Sức chứa:</span>
                                    <span className="font-medium">{room.suc_chua} người</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Bác sĩ phụ trách:</span>
                                    <span className="font-medium">
                                        {room.bacSi ? room.bacSi.nguoiDung.ho_ten : 'Chưa gán'}
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={() => {
                                    setSelectedRoom(room);
                                    setShowAssignModal(true);
                                }}
                                className="mt-4 w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                                <UserPlusIcon className="h-5 w-5 mr-2" />
                                Gán bác sĩ
                            </button>
                        </div>
                    ))}
            </div>

            {/* Phân trang */}
            {rooms.length > itemsPerPage && (
                <div className="mt-6 flex items-center justify-between px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
                    <div className="text-sm text-gray-700">
                        Hiển thị <span className="font-bold text-purple-600">{((currentPage - 1) * itemsPerPage) + 1}</span> -
                        <span className="font-bold text-purple-600">{Math.min(currentPage * itemsPerPage, rooms.length)}</span> /
                        <span className="font-bold text-purple-600">{rooms.length}</span> phòng khám
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                            className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-purple-200 rounded-lg hover:bg-purple-50 hover:border-purple-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                            <ChevronLeftIcon className="w-4 h-4" />
                            <span className="font-medium">Trước</span>
                        </button>
                        <div className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-bold shadow-md">
                            Trang {currentPage} / {Math.ceil(rooms.length / itemsPerPage)}
                        </div>
                        <button
                            onClick={() => setCurrentPage(p => Math.min(Math.ceil(rooms.length / itemsPerPage), p + 1))}
                            disabled={currentPage >= Math.ceil(rooms.length / itemsPerPage)}
                            className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-purple-200 rounded-lg hover:bg-purple-50 hover:border-purple-400 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm hover:shadow-md"
                        >
                            <span className="font-medium">Sau</span>
                            <ChevronRightIcon className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}

            {/* Assign Doctor Modal */}
            {showAssignModal && selectedRoom && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <h3 className="text-lg font-semibold mb-4">
                            Gán bác sĩ cho {selectedRoom.ten_phong}
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Chọn bác sĩ
                                </label>
                                <select
                                    value={selectedDoctorId}
                                    onChange={(e) => setSelectedDoctorId(parseInt(e.target.value))}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value={0}>-- Chọn bác sĩ --</option>
                                    {doctors.map((doctor) => (
                                        <option key={doctor.id} value={doctor.id}>
                                            {doctor.nguoiDung.ho_ten} ({doctor.ma_bac_si})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="flex justify-end space-x-3">
                                <button
                                    onClick={() => setShowAssignModal(false)}
                                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                >
                                    Hủy
                                </button>
                                <button
                                    onClick={handleAssignDoctor}
                                    disabled={!selectedDoctorId}
                                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                                >
                                    Xác nhận
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PhongKham;
