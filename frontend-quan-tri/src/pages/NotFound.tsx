const NotFound = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="text-center">
                <h1 className="text-9xl font-bold text-gray-300">404</h1>
                <p className="text-2xl font-semibold text-gray-700 mt-4">
                    Không tìm thấy trang
                </p>
                <p className="text-gray-500 mt-2">
                    Trang bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.
                </p>
                <a
                    href="/"
                    className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    Về trang chủ
                </a>
            </div>
        </div>
    );
};

export default NotFound;
