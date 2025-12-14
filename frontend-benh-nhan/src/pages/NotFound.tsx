import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFound = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-[#F5F5F5]">
            <div className="text-center p-8">
                <h1 className="text-8xl font-bold text-[#90CAF9] mb-4">404</h1>
                <p className="text-2xl text-[#424242] mb-2">Không tìm thấy trang</p>
                <p className="text-[#757575] mb-8">Trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển</p>
                <Link
                    to="/"
                    className="inline-flex items-center gap-2 bg-[#90CAF9] text-white px-8 py-4 rounded-full hover:bg-[#64B5F6] transition-all duration-300 shadow-[0_8px_20px_rgba(144,202,249,0.3)] hover:shadow-[0_12px_30px_rgba(144,202,249,0.4)] hover:scale-105 font-medium"
                >
                    <Home size={20} />
                    Về trang chủ
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
