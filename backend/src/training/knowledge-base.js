// Knowledge Base - Cơ sở dữ liệu kiến thức cho chatbot
// Thêm thông tin vào đây để chatbot thông minh hơn

module.exports = {
    // Thông tin bệnh viện
    hospital: {
        name: "Bệnh viện Bình Dương",
        address: "123 Đại lộ Bình Dương, Thủ Dầu Một, Bình Dương",
        hotline: "1900-1234",
        emergency: "115",
        email: "info@benhvienbd.vn",
        website: "www.benhvienbd.vn",
        workingHours: {
            weekdays: "7:00 - 17:00 (Thứ 2-6)",
            saturday: "7:00 - 12:00 (Thứ 7)",
            sunday: "Chỉ cấp cứu"
        },
        services: [
            "Khám bệnh tổng quát",
            "Khám chuyên khoa",
            "Cấp cứu 24/7",
            "Xét nghiệm",
            "Chẩn đoán hình ảnh",
            "Phẫu thuật",
            "Nội trú"
        ]
    },

    // Chi tiết các chuyên khoa
    specialties: [
        {
            id: 1,
            name: "Nội tổng quát",
            description: "Khám và điều trị các bệnh nội khoa thường gặp",
            commonDiseases: [
                "Tăng huyết áp",
                "Tiểu đường",
                "Viêm gan",
                "Suy thận",
                "Hen suyễn",
                "Loãng xương"
            ],
            symptoms: ["sốt", "mệt mỏi", "chán ăn", "sút cân", "đau đầu"],
            price: 200000
        },
        {
            id: 2,
            name: "Ngoại tổng quát",
            description: "Phẫu thuật và điều trị chấn thương, vết thương",
            commonDiseases: [
                "Sỏi mật",
                "Viêm ruột thừa",
                "Thoát vị",
                "U nang",
                "Chấn thương"
            ],
            symptoms: ["đau bụng dữ dội", "chấn thương", "vết thương", "u cục"],
            price: 200000
        },
        {
            id: 3,
            name: "Thần kinh",
            description: "Điều trị bệnh lý thần kinh, não bộ",
            commonDiseases: [
                "Đau đầu Migraine",
                "Tai biến mạch máu não",
                "Parkinson",
                "Động kinh",
                "Mất ngủ",
                "Stress"
            ],
            symptoms: ["đau đầu", "chóng mặt", "mất ngủ", "run tay", "co giật"],
            price: 300000
        },
        {
            id: 4,
            name: "Tim mạch",
            description: "Chẩn đoán và điều trị bệnh tim mạch",
            commonDiseases: [
                "Tăng huyết áp",
                "Nhồi máu cơ tim",
                "Rối loạn nhịp tim",
                "Suy tim",
                "Bệnh mạch vành"
            ],
            symptoms: ["đau ngực", "hồi hộp", "khó thở", "mệt", "chóng mặt"],
            price: 300000,
            emergency: true
        },
        {
            id: 5,
            name: "Tiêu hóa",
            description: "Điều trị bệnh về dạ dày, ruột, gan mật",
            commonDiseases: [
                "Viêm dạ dày",
                "Loét dạ dày",
                "Viêm đại tràng",
                "Trào ngược dạ dày",
                "Hội chứng ruột kích thích"
            ],
            symptoms: ["đau bụng", "ợ nóng", "ợ chua", "ỉa chảy", "táo bón", "buồn nôn"],
            price: 300000
        },
        {
            id: 6,
            name: "Nhi khoa",
            description: "Chăm sóc sức khỏe trẻ em 0-15 tuổi",
            commonDiseases: [
                "Viêm phổi",
                "Tiêu chảy",
                "Sốt virus",
                "Suy dinh dưỡng",
                "Dị ứng"
            ],
            symptoms: ["sốt", "ho", "khó thở", "ỉa chảy", "biếng ăn"],
            price: 250000,
            ageLimit: "0-15 tuổi"
        },
        {
            id: 7,
            name: "Da liễu",
            description: "Điều trị bệnh về da, tóc, móng",
            commonDiseases: [
                "Mụn trứng cá",
                "Viêm da cơ địa",
                "Nấm da",
                "Vảy nến",
                "Rụng tóc"
            ],
            symptoms: ["mụn", "ngứa", "phát ban", "rụng tóc", "nấm"],
            price: 300000
        },
        {
            id: 8,
            name: "Tai mũi họng",
            description: "Điều trị bệnh tai, mũi, họng",
            commonDiseases: [
                "Viêm họng",
                "Viêm xoang",
                "Viêm tai giữa",
                "Viêm amidan",
                "Polyp mũi"
            ],
            symptoms: ["đau họng", "nghẹt mũi", "ù tai", "chảy nước mũi"],
            price: 300000
        },
        {
            id: 9,
            name: "Mắt",
            description: "Khám và điều trị bệnh về mắt",
            commonDiseases: [
                "Cận thị",
                "Viễn thị",
                "Loạn thị",
                "Viêm kết mạc",
                "Đục thủy tinh thể",
                "Tăng nhãn áp"
            ],
            symptoms: ["mờ mắt", "đau mắt", "ngứa mắt", "đỏ mắt", "chảy nước mắt"],
            price: 300000
        },
        {
            id: 10,
            name: "Phụ khoa",
            description: "Chăm sóc sức khỏe phụ nữ",
            commonDiseases: [
                "Viêm nhiễm phụ khoa",
                "Rối loạn kinh nguyệt",
                "U nang buồng trứng",
                "U xơ tử cung",
                "Viêm lộ tuyến"
            ],
            symptoms: ["đau bụng dưới", "rối loạn kinh", "khí hư bất thường", "ngứa vùng kín"],
            price: 300000,
            gender: "Nữ"
        }
    ],

    // Tình huống cấp cứu - Chatbot phải nhận biết
    emergencies: [
        {
            symptoms: ["đau ngực dữ dội", "khó thở", "đổ mồ hôi nhiều"],
            condition: "Nhồi máu cơ tim",
            action: "GỌI 115 NGAY - Cấp cứu tim mạch",
            priority: "critical"
        },
        {
            symptoms: ["liệt nửa người", "méo miệng", "nói khó"],
            condition: "Tai biến mạch máu não",
            action: "GỌI 115 NGAY - Golden time 4.5 giờ",
            priority: "critical"
        },
        {
            symptoms: ["chảy máu không cầm", "vết thương sâu"],
            condition: "Chấn thương nặng",
            action: "Đến cấp cứu ngay - Ép vết thương",
            priority: "urgent"
        },
        {
            symptoms: ["sốt cao > 39°C kéo dài", "co giật"],
            condition: "Sốt cao nguy hiểm",
            action: "Đưa đến bệnh viện ngay",
            priority: "urgent"
        },
        {
            symptoms: ["đau bụng dữ dội liên tục", "bụng cứng như ván"],
            condition: "Cấp bụng",
            action: "Cấp cứu Ngoại khoa ngay",
            priority: "urgent"
        }
    ],

    // Câu hỏi thường gặp (FAQ)
    faq: [
        {
            question: "Có cần đặt lịch trước không?",
            answer: "Nên đặt lịch trước để đảm bảo có bác sĩ và tránh chờ đợi lâu. Tuy nhiên vẫn nhận khám không hẹn (có thể chờ lâu hơn)."
        },
        {
            question: "Mang theo giấy tờ gì khi khám?",
            answer: "Cần mang:\n- CMND/CCCD\n- Thẻ BHYT (nếu có)\n- Kết quả xét nghiệm cũ (nếu có)\n- Đơn thuốc đang dùng (nếu có)"
        },
        {
            question: "Có khám BHYT không?",
            answer: "CÓ! Bệnh viện chấp nhận khám BHYT. Phí khám BHYT: 15.000đ (cộng thêm 5% phần trăm ngoài)."
        },
        {
            question: "Hủy lịch khám như thế nào?",
            answer: "Vui lòng hủy lịch trước ít nhất 2 giờ bằng cách:\n- Gọi hotline 1900-1234\n- Vào website quản lý lịch hẹn\n- Liên hệ qua fanpage"
        },
        {
            question: "Có bãi đỗ xe không?",
            answer: "CÓ! Bệnh viện có bãi đỗ xe miễn phí cho bệnh nhân. Xe máy: tầng hầm, Ô tô: tầng 1-2."
        },
        {
            question: "Thanh toán bằng gì?",
            answer: "Chấp nhận:\n- Tiền mặt\n- Thẻ ATM (nội địa)\n- Thẻ tín dụng Visa/Master\n- Chuyển khoản"
        }
    ],

    // Tips sức khỏe (chatbot có thể đưa ra)
    healthTips: [
        "💧 Uống đủ 2 lít nước mỗi ngày",
        "🏃 Vận động 30 phút/ngày giúp tăng sức đề kháng",
        "😴 Ngủ đủ 7-8 tiếng/đêm",
        "🥗 Ăn nhiều rau xanh, trái cây",
        "🚭 Không hút thuốc, hạn chế rượu bia",
        "😊 Giữ tinh thần thoải mái, tránh stress",
        "🧘 Tập yoga/thiền giúp giảm căng thẳng",
        "📱 Giảm thời gian xem điện thoại trước khi ngủ"
    ]
};
