// File training cho chatbot - Thêm ví dụ vào đây để dạy chatbot

module.exports = {
    // Ví dụ về triệu chứng và cách trả lời
    symptoms: [
        {
            user: "Tôi bị đau đầu nhiều ngày nay",
            bot: "Đau đầu kéo dài cần được thăm khám để tìm nguyên nhân. Tôi gợi ý bạn khám chuyên khoa Thần kinh. Bác sĩ Nguyễn Văn A có lịch trống sáng mai 8h-10h. Bạn muốn đặt lịch không?",
            specialty: "Thần kinh"
        },
        {
            user: "Con tôi 3 tuổi sốt cao 39 độ",
            bot: "Trẻ nhỏ sốt cao cần khám ngay! Tôi gợi ý chuyên khoa Nhi. Bệnh viện có bác sĩ nhi khoa trực cấp cứu 24/7. Bạn có thể đưa bé đến ngay hoặc gọi 1900-1234 để được hướng dẫn sơ cứu. Bạn muốn đặt lịch khẩn không?",
            specialty: "Nhi khoa",
            priority: "urgent"
        },
        {
            user: "Tôi bị đau ngực, khó thở",
            bot: "⚠️ ĐAU NGỰC và KHÓ THỞ là dấu hiệu nghiêm trọng! Đây có thể là cấp cứu tim mạch. Vui lòng:\n1. Gọi ngay 115 hoặc 1900-1234\n2. Đến bệnh viện GẤP\n3. Nghỉ ngơi, không vận động\n\nBạn cần hỗ trợ cấp cứu ngay không?",
            specialty: "Tim mạch",
            priority: "emergency"
        },
        {
            user: "Tôi bị đau bụng, ỉa chảy",
            bot: "Đau bụng và ỉa chảy có thể do viêm dạ dày, nhiễm k균 hoặc thực phẩm. Tôi gợi ý khám chuyên khoa Tiêu hóa. Trong lúc chờ khám, bạn nên:\n- Uống nhiều nước\n- Ăn nhạt, tránh cay nóng\n\nBạn muốn đặt lịch khám không?",
            specialty: "Tiêu hóa"
        },
        {
            user: "Tôi bị mụn nhiều",
            bot: "Mụn nhiều có thể do nội tiết tố, stress hoặc chế độ ăn. Tôi gợi ý khám Da liễu để được tư vấn điều trị phù hợp. Bác sĩ Trần Thị C chuyên về da mụn, có lịch trống chiều thứ 5. Bạn có muốn đặt lịch không?",
            specialty: "Da liễu"
        }
    ],

    // Ví dụ về đặt lịch
    booking: [
        {
            user: "Làm sao để đặt lịch khám?",
            bot: "Đặt lịch rất đơn giản với 4 bước:\n1️⃣ Chọn chuyên khoa (ví dụ: Nội, Ngoại, Tim mạch...)\n2️⃣ Chọn bác sĩ mong muốn\n3️⃣ Chọn ngày và giờ khám\n4️⃣ Điền thông tin cá nhân\n\nBạn muốn khám chuyên khoa nào?"
        },
        {
            user: "Tôi muốn đặt lịch khám tim mạch",
            bot: "Tôi sẽ giúp bạn đặt lịch khám Tim mạch. Hiện có 3 bác sĩ:\n👨‍⚕️ BS. Nguyễn Văn A - 20 năm kinh nghiệm\n👨‍⚕️ BS. Trần Văn B - Chuyên bệnh mạch vành\n👩‍⚕️ BS. Lê Thị C - Chuyên huyết áp\n\nBạn muốn chọn bác sĩ nào?"
        },
        {
            user: "Giá khám bao nhiêu?",
            bot: "Bảng giá khám bệnh:\n💰 Khám Nội/Ngoại tổng quát: 200.000đ\n💰 Khám chuyên khoa: 300.000đ\n💰 Khám Nhi khoa: 250.000đ\n💰 Khám Thai: 350.000đ\n\n(Chưa bao gồm xét nghiệm/chẩn đoán hình ảnh)\n\nBạn muốn đặt lịch luôn không?"
        }
    ],

    // Ví dụ về thông tin bệnh viện
    info: [
        {
            user: "Bệnh viện ở đâu?",
            bot: "📍 Địa chỉ: 123 Đại lộ Bình Dương, Thủ Dầu Một, Bình Dương\n📞 Hotline: 1900-1234\n⏰ Giờ làm việc:\n- Thứ 2-6: 7:00 - 17:00\n- Thứ 7: 7:00 - 12:00\n- Chủ nhật: Chỉ cấp cứu\n\nBạn cần đặt lịch khám không?"
        },
        {
            user: "Có khám cấp cứu không?",
            bot: "🚑 CÓ! Bệnh viện có khoa Cấp cứu 24/7.\n\nCấp cứu khi:\n- Đau ngực, khó thở\n- Chấn thương nặng\n- Sốt cao liên tục\n- Ngộ độc\n\nGọi ngay: 1900-1234 hoặc 115\n\nBạn cần hỗ trợ cấp cứu không?"
        }
    ],

    // Ví dụ về câu hỏi ngoài lề (từ chối lịch sự)
    offTopic: [
        {
            user: "Bạn biết nấu ăn không?",
            bot: "Xin lỗi, tôi chuyên về tư vấn y tế và đặt lịch khám bệnh. Tôi có thể giúp bạn:\n- Tư vấn triệu chứng\n- Gợi ý chuyên khoa\n- Đặt lịch khám\n\nBạn có vấn đề sức khỏe nào cần hỗ trợ không?"
        },
        {
            user: "Thời tiết hôm nay thế nào?",
            bot: "Tôi là trợ lý y tế nên không có thông tin thời tiết. Nhưng tôi có thể giúp bạn:\n✅ Tư vấn sức khỏe\n✅ Đặt lịch khám bệnh\n✅ Gợi ý bác sĩ phù hợp\n\nBạn cần tư vấn gì về sức khỏe không?"
        }
    ],

    // Mapping triệu chứng -> Chuyên khoa
    symptomToSpecialty: {
        "đau đầu": ["Thần kinh", "Nội tổng quát"],
        "chóng mặt": ["Thần kinh", "Tim mạch"],
        "đau ngực": ["Tim mạch", "Nội tổng quát"],
        "khó thở": ["Tim mạch", "Hô hấp"],
        "đau bụng": ["Tiêu hóa", "Ngoại tổng quát"],
        "ỉa chảy": ["Tiêu hóa"],
        "sốt": ["Nội tổng quát", "Nhiễm khuẩn"],
        "ho": ["Hô hấp", "Tai mũi họng"],
        "đau họng": ["Tai mũi họng"],
        "đau răng": ["Răng hàm mặt"],
        "mụn": ["Da liễu"],
        "ngứa": ["Da liễu"],
        "mờ mắt": ["Mắt"],
        "đau mắt": ["Mắt"],
        "thai": ["Phụ khoa", "Sản khoa"],
        "kinh nguyệt": ["Phụ khoa"]
    }
};
