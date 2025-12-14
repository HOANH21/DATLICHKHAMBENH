import axios from 'axios';

const API_URL = 'http://localhost:5000/api/chatbot';

export interface ChatMessage {
    role: 'user' | 'bot';
    content: string;
    timestamp: string;
    suggestedActions?: Array<{
        text: string;
        action: string;
        link?: string;
    }>;
}

export interface ChatResponse {
    reply: string;
    intent: {
        type: string;
        suggestedActions: Array<{
            text: string;
            action: string;
            link?: string;
        }>;
        suggestedSpecialties: string[];
        suggestedDoctors: any[];
    };
    timestamp: string;
}

export interface QuickSuggestion {
    id: number;
    text: string;
    category: string;
    icon: string;
}

// Gửi tin nhắn chat
export const sendChatMessage = async (message: string, conversationHistory: ChatMessage[]) => {
    const response = await axios.post(`${API_URL}/chat`, {
        message,
        conversationHistory
    });
    return response.data;
};

// Lấy gợi ý nhanh
export const getQuickSuggestions = async () => {
    const response = await axios.get(`${API_URL}/quick-suggestions`);
    return response.data;
};

// Gợi ý bác sĩ thông minh
export const suggestDoctors = async (data: {
    chuyenKhoaId: number;
    symptoms?: string;
    preferredDate?: string;
    preferredTime?: string;
}) => {
    const response = await axios.post(`${API_URL}/suggest-doctors`, data);
    return response.data;
};

// Gợi ý khung giờ
export const suggestTimeSlots = async (bacSiId: number, date: string) => {
    const response = await axios.post(`${API_URL}/suggest-time-slots`, {
        bacSiId,
        date
    });
    return response.data;
};
