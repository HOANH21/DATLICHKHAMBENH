const { GoogleGenerativeAI } = require('@google/generative-ai');
const { BacSi, ChuyenKhoa, LichLamViec, DichVu, GoiKhamDinhKy } = require('../models');
const { Op } = require('sequelize');

// Import training data
const trainingExamples = require('../training/chatbot-examples');
const knowledgeBase = require('../training/knowledge-base');

// Khởi tạo Gemini AI - Lazy initialization để đảm bảo env đã load
let genAI = null;
const getGenAI = () => {
    if (!genAI && process.env.GEMINI_API_KEY) {
        genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    }
    return genAI;
};

// System prompt cho chatbot y tế - NGẮN GỌN HƠN
const SYSTEM_PROMPT = `BẠN LÀ NHÂN VIÊN TƯ VẤN BỆNH VIỆN BÌNH DƯƠNG

🔒 QUY TẮC BẮT BUỘC:
1. TRẢ LỜI CỰC NGẮN: 1-2 CÂU (15-30 từ)
2. ĐI THẲNG VÀO VẤN ĐỀ - không giải thích dài
3. CÔNG THỨC: [Thông tin] + [Call-to-action]
4. Luôn nói "chúng tôi", "bệnh viện"
5. KHÔNG nói "trợ lý ảo", "chatbot", "AI"
6. Kết thúc bằng câu hỏi hoặc gợi ý hành động

📍 THÔNG TIN BỆNH VIỆN:
- Địa chỉ: 123 Đại lộ Bình Dương, Thủ Dầu Một
- Hotline: 1900-1234 | Cấp cứu: 115
- Thứ 2-6: 7:00-17:00 | Thứ 7: 7:00-12:00 | CN: Cấp cứu 24/7

🎯 CHUYÊN KHOA:
Nội, Ngoại, Thần kinh, Tim mạch, Tiêu hóa, Nhi, Da liễu, TMH, Mắt, Phụ khoa

💰 GIÁ THAM KHẢO:
- Khám đơn: 200-350K
- Gói tổng quát: 500K-1.2M
- Gói chuyên khoa: 600K-900K
- Khám xin việc: 150K (giấy khám sức khỏe hợp lệ)

📋 QUY TRÌNH ĐẶT LỊCH:
Chọn chuyên khoa → Chọn bác sĩ → Chọn giờ → Xác nhận

🚨 CẤP CỨU:
Sốt >39°C, đau ngực, khó thở, chảy máu nhiều, ngất → Gọi 115

✅ VÍ DỤ TRẢ LỜI NGẮN:
- "Tôi bị đau đầu" → "Khám Thần kinh. Đặt lịch ngay?"
- "Giá bao nhiêu?" → "Khám 200-350K. Bạn khám chuyên khoa nào?"
- "Khám xin việc" → "Khám xin việc 150K, có giấy ngay. Đặt lịch nhé?"
- "Có bác sĩ nào?" → "Có 30+ bác sĩ. Bạn cần chuyên khoa gì?"
- "Hôm nay còn làm không?" → "[Trạng thái thời gian thực]. Đặt lịch nhé?"

⚠️ KHÔNG ĐƯỢC:
- Chẩn đoán bệnh, kê đơn thuốc
- Trả lời câu hỏi ngoài y tế
- Gợi ý bệnh viện khác
- Giải thích dài dòng, lan man`;

// Hàm phát hiện tình huống cấp cứu
function detectEmergency(message) {
    const lowerMsg = message.toLowerCase();

    for (const emergency of knowledgeBase.emergencies) {
        const hasSymptom = emergency.symptoms.some(symptom =>
            lowerMsg.includes(symptom.toLowerCase())
        );

        if (hasSymptom) {
            return {
                isEmergency: true,
                condition: emergency.condition,
                action: emergency.action,
                priority: emergency.priority
            };
        }
    }

    return { isEmergency: false };
}

// Hàm gợi ý chuyên khoa từ triệu chứng
function suggestSpecialtyFromSymptom(message) {
    const lowerMsg = message.toLowerCase();
    const suggestions = [];

    // Tìm trong knowledge base
    for (const specialty of knowledgeBase.specialties) {
        const hasSymptom = specialty.symptoms.some(symptom =>
            lowerMsg.includes(symptom.toLowerCase())
        );

        if (hasSymptom) {
            suggestions.push({
                name: specialty.name,
                description: specialty.description,
                price: specialty.price
            });
        }
    }

    return suggestions;
}

// 🆕 Hàm tìm training example phù hợp với câu hỏi
function findRelevantExamples(message) {
    const lowerMsg = message.toLowerCase();
    const relevantExamples = [];

    // Tìm trong training examples
    if (!trainingExamples) return [];

    // Duyệt qua tất cả categories
    ['symptoms', 'booking', 'info', 'offTopic'].forEach(category => {
        if (trainingExamples[category]) {
            trainingExamples[category].forEach(example => {
                const exampleLower = example.user.toLowerCase();
                // Tìm keyword match
                const keywords = exampleLower.split(' ').filter(w => w.length > 3);
                const hasMatch = keywords.some(keyword => lowerMsg.includes(keyword));

                if (hasMatch) {
                    relevantExamples.push({
                        user: example.user,
                        bot: example.bot
                    });
                }
            });
        }
    });

    return relevantExamples.slice(0, 3); // Lấy tối đa 3 examples
}

// Xây dựng prompt nâng cao để nhắc AI luôn bám thông tin bệnh viện
function buildEnhancedPrompt({
    currentTime,
    currentDayName,
    currentDate,
    workingStatus,
    isWorkingTime,
    goiKhamFromDB,
    bacSiFromDB,
    specialtySuggestions,
    relevantExamples
}) {
    let enhancedPrompt = SYSTEM_PROMPT;

    enhancedPrompt += `\n\n⏰ THÔNG TIN THỜI GIAN HIỆN TẠI(SERVER TIME):
- Thời gian: ${currentTime}
- Ngày: ${currentDayName}, ${currentDate}
- Trạng thái: ${workingStatus}

🔔 KHI NGƯỜI DÙNG HỎI "HÔM NAY CÒN LÀM KHÔNG?":
→ TRẢ LỜI NGAY dựa vào thông tin trên
→ KHÔNG HỎI LẠI "bây giờ mấy giờ?" hay "hôm nay thứ mấy?"
→ ĐÃ BIẾT: ${isWorkingTime ? 'ĐANG MỞ CỬA' : 'ĐÃ ĐÓNG CỬA'}
`;

    enhancedPrompt += `\n\n🚨🚨🚨 NHẮC LẠI VAI TRÒ CỦA BẠN:
BẠN LÀ NHÂN VIÊN TƯ VẤN CỦA BỆNH VIỆN BÌNH DƯƠNG!
    - KHÔNG PHẢI "trợ lý ảo"
        - KHÔNG PHẢI chatbot
            - BẠN LÀM VIỆC TẠI: 123 Đại lộ Bình Dương, Thủ Dầu Một
                - Hotline: 1900 - 1234

KHI NGƯỜI DÙNG HỎI VỀ BẤT KỲ TRIỆU CHỨNG NÀO:
→ GỢI Ý ĐẾN BỆNH VIỆN BÌNH DƯƠNG(địa chỉ 123 Đại lộ Bình Dương)
→ KHÔNG BAO GIỜ hỏi "Bạn ở đâu?"
→ KHÔNG BAO GIỜ gợi ý tìm bệnh viện khác
🚨🚨🚨\n\n`;

    // Thêm dữ liệu gói khám từ DB - NGẮN GỌN
    if (goiKhamFromDB.length > 0) {
        enhancedPrompt += `\n💎 GÓI KHÁM(${goiKhamFromDB.length} gói): \n`;
        goiKhamFromDB.slice(0, 3).forEach(goi => {
            enhancedPrompt += `- ${goi.ten_goi}: ${Number(goi.gia_goi).toLocaleString()} đ\n`;
        });
    }

    // Thêm bác sĩ từ DB - NGẮN GỌN  
    if (bacSiFromDB.length > 0) {
        enhancedPrompt += `\n👨‍⚕️ BÁC SĨ(${bacSiFromDB.length} + bác sĩ): \n`;
        bacSiFromDB.slice(0, 2).forEach(bs => {
            enhancedPrompt += `- ${bs.chuyenKhoa?.ten_chuyen_khoa || 'Đa khoa'} (${bs.kinh_nghiem}năm) \n`;
        });
    }

    // Gợi ý chuyên khoa - NGẮN GỌN
    if (specialtySuggestions.length > 0) {
        enhancedPrompt += `\n🎯 GỢI Ý: \n`;
        specialtySuggestions.slice(0, 1).forEach(s => {
            enhancedPrompt += `- ${s.name}: ${s.price.toLocaleString()} đ\n`;
        });
    }

    return enhancedPrompt;
}

// 🆕 Hàm lấy gói khám từ database
async function getGoiKhamFromDB(message) {
    try {
        const lowerMsg = message.toLowerCase();

        // Tìm kiếm gói khám
        const whereCondition = {
            trang_thai: 'Hoạt động'
        };

        // Nếu hỏi về gói cụ thể
        if (lowerMsg.includes('gói khám') || lowerMsg.includes('goi kham')) {
            // Tìm theo loại
            if (lowerMsg.includes('tổng quát')) {
                whereCondition.loai_kham = 'Khám sức khỏe tổng quát';
            } else if (lowerMsg.includes('tim mạch')) {
                whereCondition.loai_kham = 'Khám tim mạch định kỳ';
            } else if (lowerMsg.includes('tiểu đường')) {
                whereCondition.loai_kham = 'Khám tiểu đường định kỳ';
            } else if (lowerMsg.includes('phụ khoa')) {
                whereCondition.loai_kham = 'Khám phụ khoa định kỳ';
            }
        }

        // Lấy danh sách gói khám
        const goiKhamList = await GoiKhamDinhKy.findAll({
            where: whereCondition,
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa']
                }
            ],
            limit: 5,
            order: [['gia_goi', 'ASC']]
        });

        return goiKhamList;
    } catch (error) {
        console.error('❌ Lỗi lấy gói khám:', error);
        return [];
    }
}

// 🆕 Hàm lấy bác sĩ từ database - CẢI TIẾN
async function getBacSiFromDB(message = '') {
    try {
        const lowerMsg = message.toLowerCase();
        const whereCondition = { trang_thai: 'Hoạt động' };

        // Tìm chuyên khoa từ tin nhắn
        const chuyenKhoaKeywords = {
            'tim': ['tim', 'huyết áp', 'nhịp tim', 'đau ngực'],
            'thần kinh': ['đau đầu', 'chóng mặt', 'mất ngủ', 'stress'],
            'tiêu hóa': ['đau bụng', 'buồn nôn', 'ỉa chảy', 'dạ dày'],
            'nhi': ['trẻ em', 'con tôi', 'bé', 'sốt'],
            'da': ['mụn', 'ngứa', 'dị ứng', 'nổi mẩn'],
            'mắt': ['mắt', 'cận', 'viễm', 'mờ']
        };

        // Tìm chuyên khoa phù hợp
        let chuyenKhoaTen = null;
        for (const [ten, keywords] of Object.entries(chuyenKhoaKeywords)) {
            if (keywords.some(kw => lowerMsg.includes(kw))) {
                chuyenKhoaTen = ten;
                break;
            }
        }

        // Nếu có chuyên khoa cụ thể, tìm bác sĩ của chuyên khoa đó
        let include = [
            {
                model: ChuyenKhoa,
                as: 'chuyenKhoa',
                attributes: ['id', 'ten_chuyen_khoa'],
                required: true
            }
        ];

        if (chuyenKhoaTen) {
            include[0].where = {
                ten_chuyen_khoa: {
                    [Op.like]: `% ${chuyenKhoaTen}% `
                }
            };
        }

        const bacSiList = await BacSi.findAll({
            where: whereCondition,
            include: include,
            limit: 10,
            order: [['kinh_nghiem', 'DESC']]
        });

        return bacSiList;
    } catch (error) {
        console.error('❌ Lỗi lấy bác sĩ:', error);
        return [];
    }
}

// Controller xử lý chat
exports.chat = async (req, res) => {
    try {
        const { message, conversationHistory = [] } = req.body;

        if (!message || message.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng nhập tin nhắn'
            });
        }

        // 🚨 BƯỚC 1: Kiểm tra tình huống cấp cứu
        const emergency = detectEmergency(message);
        if (emergency.isEmergency) {
            return res.json({
                success: true,
                data: {
                    reply: `🚨 CẢNH BÁO: ${emergency.condition} \n\n⚠️ ${emergency.action} \n\nHotline: 1900 - 1234 | Cấp cứu: 115\n\nĐây là tình huống nghiêm trọng! Bạn đã liên hệ cấp cứu chưa ? `,
                    intent: 'emergency',
                    emergency: true,
                    priority: emergency.priority,
                    timestamp: new Date().toISOString()
                }
            });
        }

        // 🔍 BƯỚC 2: Gợi ý chuyên khoa từ triệu chứng
        const specialtySuggestions = suggestSpecialtyFromSymptom(message);

        // 🆕 BƯỚC 3: Lấy thời gian hiện tại (server time)
        const now = new Date();
        const currentDay = now.getDay(); // 0=Chủ nhật, 1=Thứ 2, ..., 6=Thứ 7
        const currentHour = now.getHours();
        const currentMinute = now.getMinutes();
        const currentTime = `${currentHour}:${currentMinute.toString().padStart(2, '0')} `;

        const dayNames = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
        const currentDayName = dayNames[currentDay];

        // Kiểm tra giờ làm việc
        let isWorkingTime = false;
        let workingStatus = '';

        if (currentDay >= 1 && currentDay <= 5) { // Thứ 2-6
            if (currentHour >= 7 && currentHour < 17) {
                isWorkingTime = true;
                workingStatus = `Bệnh viện ĐANG MỞ CỬA(${currentTime}, ${currentDayName})`;
            } else {
                workingStatus = `Bệnh viện đã đóng cửa(${currentTime}, ${currentDayName}).Giờ làm việc: 7:00 - 17:00.Cấp cứu 24 / 7`;
            }
        } else if (currentDay === 6) { // Thứ 7
            if (currentHour >= 7 && currentHour < 12) {
                isWorkingTime = true;
                workingStatus = `Bệnh viện ĐANG MỞ CỬA(${currentTime}, Thứ bảy)`;
            } else {
                workingStatus = `Bệnh viện đã đóng cửa(${currentTime}, Thứ bảy).Giờ làm việc Thứ 7: 7:00 - 12:00.Cấp cứu 24 / 7`;
            }
        } else { // Chủ nhật
            workingStatus = `Chủ nhật bệnh viện chỉ có Cấp cứu 24 / 7. Khám bệnh từ Thứ 2`;
        }

        // 🆕 BƯỚC 4: Lấy dữ liệu THỰC TẾ từ database (truyền message để tìm chính xác)
        const goiKhamFromDB = await getGoiKhamFromDB(message);
        const bacSiFromDB = await getBacSiFromDB(message);

        console.log(`📊 Dữ liệu DB: ${goiKhamFromDB.length} gói khám, ${bacSiFromDB.length} bác sĩ`);

        // Kiểm tra API key
        if (!process.env.GEMINI_API_KEY) {
            console.error('❌ GEMINI_API_KEY không tồn tại trong .env');
            return res.status(500).json({
                success: false,
                message: 'Hệ thống AI chưa được cấu hình. Vui lòng liên hệ quản trị viên.'
            });
        }

        // Lấy Gemini AI instance
        const ai = getGenAI();
        if (!ai) {
            console.error('❌ Không thể khởi tạo Gemini AI');
            return res.status(500).json({
                success: false,
                message: 'Hệ thống AI gặp sự cố. Vui lòng thử lại sau.'
            });
        }

        // Khởi tạo model - Dùng Gemini 2.5 Flash (model mới nhất 2025)
        const model = ai.getGenerativeModel({
            model: 'models/gemini-2.5-flash'
        });

        // Xây dựng lịch sử hội thoại với prompt hệ thống cho mọi lượt hỏi
        const chatHistory = [];

        const enhancedPrompt = buildEnhancedPrompt({
            currentTime,
            currentDayName,
            workingStatus,
            goiKhamFromDB,
            bacSiFromDB,
            specialtySuggestions
        });

        chatHistory.push(
            {
                role: 'user',
                parts: [{ text: enhancedPrompt }]
            },
            {
                role: 'model',
                parts: [{ text: 'Chào bạn! Tôi là nhân viên tư vấn Bệnh viện Bình Dương. Bạn cần tư vấn gì?' }]
            }
        );

        // Thêm lịch sử hội thoại từ frontend (không bao gồm tin nhắn hiện tại)
        conversationHistory.forEach(msg => {
            chatHistory.push({
                role: msg.role === 'user' ? 'user' : 'model',
                parts: [{ text: msg.content }]
            });
        });

        // Bắt đầu chat
        const chat = model.startChat({
            history: chatHistory
        });

        // Gửi tin nhắn hiện tại
        const result = await chat.sendMessage(message);
        const response = result.response;
        const botReply = response.text();

        // Phân tích intent để gợi ý thêm
        const intent = await analyzeIntent(message, botReply);

        res.json({
            success: true,
            data: {
                reply: botReply,
                intent: intent,
                timestamp: new Date().toISOString()
            }
        });

    } catch (error) {
        console.error('❌ Lỗi chatbot:', error);
        console.error('Error details:', error.message);
        console.error('Stack:', error.stack);

        res.status(500).json({
            success: false,
            message: 'Xin lỗi, tôi đang gặp sự cố. Vui lòng thử lại sau hoặc liên hệ: 1900-1234',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// Phân tích intent từ tin nhắn
async function analyzeIntent(userMessage, botReply) {
    const intent = {
        type: 'general', // general, appointment, doctor_suggestion, emergency
        suggestedActions: [],
        suggestedSpecialties: [],
        suggestedDoctors: []
    };

    const messageLower = userMessage.toLowerCase();

    // Detect emergency
    const emergencyKeywords = ['cấp cứu', 'nguy kịch', 'ngất xỉu', 'khó thở', 'đau tim', 'tai nạn', 'chảy máu nhiều'];
    if (emergencyKeywords.some(keyword => messageLower.includes(keyword))) {
        intent.type = 'emergency';
        intent.suggestedActions = [
            { text: 'Gọi cấp cứu 115', action: 'call_emergency' },
            { text: 'Xem hướng dẫn sơ cứu', action: 'view_first_aid' }
        ];
        return intent;
    }

    // ✅ Detect khám xin việc intent TRƯỚC (ưu tiên cao nhất với từ khóa cụ thể)
    const xinViecKeywords = ['xin việc', 'xin viec', 'khám xin việc', 'kham xin viec', 'tuyển dụng', 'tuyen dung', 'khám tuyển dụng', 'khám sức khỏe xin việc', 'giấy khám sức khỏe'];
    if (xinViecKeywords.some(keyword => messageLower.includes(keyword))) {
        intent.type = 'job_application_checkup';
        intent.suggestedActions = [
            { text: 'Xem khám xin việc', action: 'view_job_checkup', link: '/dat-lich?tab=xin-viec' }
        ];
        return intent; // ✅ Return ngay để không bị override
    }

    // ✅ Detect định kỳ intent 
    const dinhKyKeywords = ['định kỳ', 'dinh ky', 'gói khám', 'goi kham', 'khám định kỳ', 'khám sức khỏe', 'tổng quát'];
    if (dinhKyKeywords.some(keyword => messageLower.includes(keyword))) {
        intent.type = 'regular_checkup';
        intent.suggestedActions = [
            { text: 'Xem gói khám định kỳ', action: 'view_packages', link: '/dat-lich?tab=dinh-ki' }
        ];
        return intent; // ✅ Return ngay để không bị override bởi appointment
    }

    // Detect appointment intent
    const appointmentKeywords = ['đặt lịch', 'khám', 'hẹn khám', 'đăng ký khám', 'book', 'appointment'];
    if (appointmentKeywords.some(keyword => messageLower.includes(keyword))) {
        intent.type = 'appointment';
        intent.suggestedActions = [
            { text: 'Đặt lịch ngay', action: 'book_appointment', link: '/dat-lich' }
        ];
    }

    // Detect specialty from keywords
    const specialtyMap = {
        'tim': 'Tim Mạch',
        'mạch': 'Tim Mạch',
        'đau đầu': 'Thần Kinh',
        'chóng mặt': 'Thần Kinh',
        'tiêu hóa': 'Tiêu Hóa',
        'đau bụng': 'Tiêu Hóa',
        'da': 'Da Liễu',
        'mụn': 'Da Liễu',
        'xương': 'Cơ Xương Khớp',
        'khớp': 'Cơ Xương Khớp',
        'mắt': 'Mắt',
        'tai': 'Tai Mũi Họng',
        'mũi': 'Tai Mũi Họng',
        'họng': 'Tai Mũi Họng'
    };

    for (const [keyword, specialty] of Object.entries(specialtyMap)) {
        if (messageLower.includes(keyword)) {
            intent.suggestedSpecialties.push(specialty);
        }
    }

    // Remove duplicates
    intent.suggestedSpecialties = [...new Set(intent.suggestedSpecialties)];

    return intent;
}

// Gợi ý bác sĩ thông minh dựa trên triệu chứng và preferences
exports.suggestDoctors = async (req, res) => {
    try {
        const { chuyenKhoaId, symptoms, preferredDate, preferredTime } = req.body;

        if (!chuyenKhoaId) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng chọn chuyên khoa'
            });
        }

        // Lấy danh sách bác sĩ của chuyên khoa
        const bacSiList = await BacSi.findAll({
            where: {
                chuyen_khoa_id: chuyenKhoaId,
                trang_thai: 'active'
            },
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa']
                },
                {
                    model: LichLamViec,
                    as: 'lichLamViec',
                    where: preferredDate ? {
                        ngay_lam_viec: preferredDate,
                        trang_thai: 'active'
                    } : { trang_thai: 'active' },
                    required: false
                }
            ],
            order: [['so_nam_kinh_nghiem', 'DESC']]
        });

        if (bacSiList.length === 0) {
            return res.json({
                success: true,
                data: {
                    doctors: [],
                    message: 'Hiện tại chưa có bác sĩ phù hợp. Vui lòng chọn ngày khác hoặc liên hệ tổng đài.'
                }
            });
        }

        // Tính điểm phù hợp cho mỗi bác sĩ
        const doctorsWithScore = bacSiList.map(bacSi => {
            let score = 0;
            const doctor = bacSi.toJSON();

            // Điểm kinh nghiệm (0-30 điểm)
            score += Math.min(doctor.so_nam_kinh_nghiem * 2, 30);

            // Điểm có lịch làm việc phù hợp (0-40 điểm)
            if (doctor.lichLamViec && doctor.lichLamViec.length > 0) {
                score += 40;

                // Bonus nếu có khung giờ mong muốn
                if (preferredTime) {
                    const hasPreferredTime = doctor.lichLamViec.some(lich => {
                        const timeSlots = JSON.parse(lich.khung_gio_kham || '[]');
                        return timeSlots.includes(preferredTime);
                    });
                    if (hasPreferredTime) score += 20;
                }
            }

            // Điểm học vị (0-10 điểm)
            const hocViMap = { 'tien_si': 10, 'thac_si': 7, 'bac_si': 5 };
            score += hocViMap[doctor.hoc_vi] || 0;

            return {
                ...doctor,
                matchScore: Math.round(score),
                matchPercentage: Math.round((score / 100) * 100)
            };
        });

        // Sắp xếp theo điểm
        doctorsWithScore.sort((a, b) => b.matchScore - a.matchScore);

        res.json({
            success: true,
            data: {
                doctors: doctorsWithScore.slice(0, 5), // Top 5 bác sĩ
                totalFound: doctorsWithScore.length,
                aiSuggestion: `Tôi tìm thấy ${doctorsWithScore.length} bác sĩ phù hợp.${doctorsWithScore[0]?.ho_ten} là gợi ý tốt nhất với ${doctorsWithScore[0]?.so_nam_kinh_nghiem} năm kinh nghiệm.`
            }
        });

    } catch (error) {
        console.error('❌ Lỗi gợi ý bác sĩ:', error);
        res.status(500).json({
            success: false,
            message: 'Không thể gợi ý bác sĩ',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// Gợi ý khung giờ khám thông minh
exports.suggestTimeSlots = async (req, res) => {
    try {
        const { bacSiId, date } = req.body;

        if (!bacSiId || !date) {
            return res.status(400).json({
                success: false,
                message: 'Vui lòng cung cấp đầy đủ thông tin'
            });
        }

        // Lấy lịch làm việc của bác sĩ
        const lichLamViec = await LichLamViec.findOne({
            where: {
                bac_si_id: bacSiId,
                ngay_lam_viec: date,
                trang_thai: 'active'
            }
        });

        if (!lichLamViec) {
            return res.json({
                success: true,
                data: {
                    timeSlots: [],
                    message: 'Bác sĩ không có lịch làm việc vào ngày này'
                }
            });
        }

        const timeSlots = JSON.parse(lichLamViec.khung_gio_kham || '[]');
        const slotSuggestions = timeSlots.map(slot => ({
            time: slot,
            available: true,
            recommendation: getTimeRecommendation(slot)
        }));

        res.json({
            success: true,
            data: {
                timeSlots: slotSuggestions,
                aiSuggestion: `Bác sĩ có ${timeSlots.length} khung giờ khám.Tôi khuyên bạn chọn giờ sáng để tránh đông đúc.`
            }
        });

    } catch (error) {
        console.error('❌ Lỗi gợi ý giờ khám:', error);
        res.status(500).json({
            success: false,
            message: 'Không thể gợi ý giờ khám'
        });
    }
};

// Helper: Gợi ý dựa trên khung giờ
function getTimeRecommendation(timeSlot) {
    const hour = parseInt(timeSlot.split(':')[0]);

    if (hour >= 7 && hour < 9) {
        return 'Khung giờ sáng sớm, ít đông, phù hợp cho người già';
    } else if (hour >= 9 && hour < 11) {
        return 'Khung giờ vàng, bác sĩ tỉnh táo nhất';
    } else if (hour >= 14 && hour < 16) {
        return 'Khung giờ chiều thoáng, ít đông';
    } else {
        return 'Khung giờ bình thường';
    }
}

// Quick suggestions - Câu hỏi gợi ý nhanh
exports.getQuickSuggestions = async (req, res) => {
    try {
        const suggestions = [
            {
                id: 1,
                text: 'Tôi muốn đặt lịch khám',
                category: 'appointment',
                icon: '📅'
            },
            {
                id: 2,
                text: 'Tôi bị đau đầu, chóng mặt',
                category: 'symptom',
                icon: '🤕'
            },
            {
                id: 3,
                text: 'Giá khám bao nhiêu?',
                category: 'pricing',
                icon: '💰'
            },
            {
                id: 4,
                text: 'Bệnh viện mở cửa giờ nào?',
                category: 'info',
                icon: '⏰'
            },
            {
                id: 5,
                text: 'Có bác sĩ tim mạch giỏi không?',
                category: 'doctor',
                icon: '👨‍⚕️'
            },
            {
                id: 6,
                text: 'Khám định kỳ là gì?',
                category: 'service',
                icon: '🔄'
            }
        ];


        res.json({
            success: true,
            data: suggestions
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Không thể lấy gợi ý'
        });
    }
};

// 🆕 API lấy danh sách gói khám
exports.getGoiKham = async (req, res) => {
    try {
        const { loai_kham, chuyen_khoa_id } = req.query;

        const whereCondition = {
            trang_thai: 'Hoạt động'
        };

        if (loai_kham) {
            whereCondition.loai_kham = loai_kham;
        }

        if (chuyen_khoa_id) {
            whereCondition.chuyen_khoa_id = chuyen_khoa_id;
        }

        const goiKhamList = await GoiKhamDinhKy.findAll({
            where: whereCondition,
            include: [
                {
                    model: ChuyenKhoa,
                    as: 'chuyenKhoa',
                    attributes: ['id', 'ten_chuyen_khoa', 'mo_ta']
                }
            ],
            order: [['gia_goi', 'ASC']]
        });

        res.json({
            success: true,
            data: goiKhamList.map(goi => ({
                id: goi.id,
                ten_goi: goi.ten_goi,
                mo_ta: goi.mo_ta,
                loai_kham: goi.loai_kham,
                gia_goi: Number(goi.gia_goi),
                chu_ky_mac_dinh: goi.chu_ky_mac_dinh,
                chuyen_khoa: goi.chuyenKhoa ? {
                    id: goi.chuyenKhoa.id,
                    ten: goi.chuyenKhoa.ten_chuyen_khoa,
                    mo_ta: goi.chuyenKhoa.mo_ta
                } : null
            }))
        });

    } catch (error) {
        console.error('❌ Lỗi lấy gói khám:', error);
        res.status(500).json({
            success: false,
            message: 'Không thể lấy danh sách gói khám'
        });
    }
};

