import React, { useState, useEffect, useRef } from 'react';
import { sendChatMessage, getQuickSuggestions, ChatMessage, QuickSuggestion } from '../api/chatbotApi';
import { useNavigate } from 'react-router-dom';

const ChatbotAI: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [quickSuggestions, setQuickSuggestions] = useState<QuickSuggestion[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    // Load quick suggestions
    useEffect(() => {
        loadQuickSuggestions();
    }, []);

    // Auto scroll to bottom
    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const loadQuickSuggestions = async () => {
        try {
            const response = await getQuickSuggestions();
            if (response.success) {
                setQuickSuggestions(response.data);
            }
        } catch (error) {
            console.error('Lỗi tải gợi ý:', error);
        }
    };

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSendMessage = async (text?: string) => {
        const messageText = text || inputMessage.trim();
        if (!messageText) return;

        // Add user message
        const userMessage: ChatMessage = {
            role: 'user',
            content: messageText,
            timestamp: new Date().toISOString()
        };

        // Thêm tin nhắn user vào state
        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');
        setIsLoading(true);
        setShowSuggestions(false);

        try {
            // ✅ GỬI LỊCH SỬ ĐÚNG - Bao gồm tất cả tin nhắn TRƯỚC tin nhắn hiện tại
            const response = await sendChatMessage(messageText, messages);

            if (response.success) {
                console.log('📦 Backend response:', response.data);
                console.log('🎯 Intent:', response.data.intent);
                console.log('🔗 Suggested actions:', response.data.intent?.suggestedActions);

                const botMessage: ChatMessage = {
                    role: 'bot',
                    content: response.data.reply,
                    timestamp: response.data.timestamp,
                    suggestedActions: response.data.intent?.suggestedActions
                };

                setMessages(prev => [...prev, botMessage]);
            }
        } catch (error: any) {
            const errorMessage: ChatMessage = {
                role: 'bot',
                content: 'Xin lỗi, tôi đang gặp sự cố kỹ thuật. Vui lòng thử lại sau hoặc liên hệ tổng đài: 1900-1234',
                timestamp: new Date().toISOString()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const handleQuickSuggestion = (suggestion: QuickSuggestion) => {
        handleSendMessage(suggestion.text);
    };

    const handleNewChat = () => {
        setMessages([]);
        setShowSuggestions(true);
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 right-8 bg-gradient-to-br from-[#4FA8FF] via-[#3B82F6] to-[#2563EB] text-white rounded-full p-5 shadow-[0_10px_40px_rgba(79,168,255,0.5)] hover:shadow-[0_15px_50px_rgba(79,168,255,0.7)] hover:scale-110 transition-all duration-300 z-50 group"
                aria-label="Mở chatbot"
            >
                <svg className="w-7 h-7 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center animate-pulse shadow-lg">
                    AI
                </span>
                <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
            </button>
        );
    }

    if (isMinimized) {
        return (
            <div className="fixed bottom-8 right-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] z-50 p-5 cursor-pointer hover:shadow-[0_15px_50px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-1"
                onClick={() => setIsMinimized(false)}>
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"></div>
                        <div className="w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full absolute inset-0 animate-ping opacity-75"></div>
                    </div>
                    <div>
                        <span className="font-bold text-gray-800 text-lg">Trợ lý AI</span>
                        <p className="text-xs text-gray-500 mt-0.5">Nhấn để mở chat</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed bottom-8 right-8 w-[420px] h-[650px] bg-gradient-to-br from-white to-gray-50 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.2)] z-50 flex flex-col overflow-hidden animate-slideUp backdrop-blur-xl border border-gray-200">
            {/* Header - Gradient hiện đại */}
            <div className="bg-gradient-to-br from-[#4FA8FF] via-[#3B82F6] to-[#2563EB] text-white p-5 relative overflow-hidden">
                <div className="absolute inset-0 bg-white opacity-10"></div>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-600 opacity-20 rounded-full blur-3xl"></div>

                <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-white to-blue-50 rounded-2xl flex items-center justify-center text-3xl shadow-lg transform hover:rotate-12 transition-transform">
                            🤖
                        </div>
                        <div>
                            <h3 className="font-bold text-xl">Trợ lý AI</h3>
                            <div className="flex items-center gap-2 text-xs mt-1">
                                <div className="relative">
                                    <div className="w-2.5 h-2.5 bg-green-400 rounded-full"></div>
                                    <div className="w-2.5 h-2.5 bg-green-400 rounded-full absolute inset-0 animate-ping"></div>
                                </div>
                                <span className="font-medium">Online 24/7</span>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-1">
                        <button
                            onClick={handleNewChat}
                            className="hover:bg-white/20 p-2.5 rounded-xl transition-all hover:scale-110 backdrop-blur-sm"
                            title="Chat mới"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                            </svg>
                        </button>
                        <button
                            onClick={() => setIsMinimized(true)}
                            className="hover:bg-white/20 p-2.5 rounded-xl transition-all hover:scale-110 backdrop-blur-sm"
                            title="Thu nhỏ"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="hover:bg-white/20 p-2.5 rounded-xl transition-all hover:scale-110 backdrop-blur-sm"
                            title="Đóng"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {/* Messages - Background đẹp */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-gray-50 to-white">
                {messages.length === 0 && (
                    <div className="text-center py-12 animate-fadeIn">
                        <div className="text-7xl mb-6 animate-bounce">👋</div>
                        <h4 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent mb-3">
                            Xin chào!
                        </h4>
                        <p className="text-gray-600 mb-2">Tôi là trợ lý AI của Bệnh viện Bình Dương</p>
                        <p className="text-gray-500 text-sm">Tôi có thể giúp gì cho bạn hôm nay? 💬</p>
                    </div>
                )}

                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                    >
                        <div className={`max-w-[85%] ${msg.role === 'user' ? '' : 'w-full'}`}>
                            <div
                                className={`rounded-2xl px-5 py-3.5 shadow-lg transition-all hover:shadow-xl ${msg.role === 'user'
                                    ? 'bg-gradient-to-br from-[#4FA8FF] to-[#3B82F6] text-white rounded-br-none'
                                    : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'
                                    }`}
                            >
                                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                                <span className={`text-xs mt-2 block ${msg.role === 'user' ? 'opacity-80' : 'text-gray-400'}`}>
                                    {new Date(msg.timestamp).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>

                            {/* Suggested Actions - Nút action đẹp hơn */}
                            {msg.role === 'bot' && msg.suggestedActions && msg.suggestedActions.length > 0 && (
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {msg.suggestedActions.map((action, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => {
                                                if (action.link) {
                                                    console.log('🔗 Navigating to:', action.link);
                                                    navigate(action.link);
                                                    setIsOpen(false);
                                                }
                                            }}
                                            className="group px-5 py-2.5 bg-gradient-to-r from-[#4FA8FF] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white text-sm font-medium rounded-full transition-all shadow-md hover:shadow-xl hover:scale-105 flex items-center gap-2"
                                        >
                                            <span>{action.text}</span>
                                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <div className="flex justify-start animate-fadeIn">
                        <div className="bg-white rounded-2xl rounded-bl-none px-5 py-4 shadow-lg border border-gray-100">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                                <div className="w-2.5 h-2.5 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                                <div className="w-2.5 h-2.5 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                            </div>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions - Thiết kế mới */}
            {showSuggestions && messages.length === 0 && (
                <div className="px-5 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-t border-gray-200">
                    <p className="text-xs font-semibold text-gray-600 mb-3 flex items-center gap-2">
                        <span className="text-base">💡</span>
                        Câu hỏi thường gặp:
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                        {quickSuggestions.slice(0, 4).map(suggestion => (
                            <button
                                key={suggestion.id}
                                onClick={() => handleQuickSuggestion(suggestion)}
                                className="group text-left text-xs bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 border border-gray-200 hover:border-blue-300 rounded-xl px-3 py-2.5 transition-all hover:shadow-md hover:scale-105"
                            >
                                <span className="mr-1.5 text-base group-hover:scale-110 inline-block transition-transform">{suggestion.icon}</span>
                                <span className="text-gray-700 group-hover:text-blue-600 font-medium">{suggestion.text}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Input - Thiết kế hiện đại */}
            <div className="p-5 bg-white border-t border-gray-200">
                <div className="flex gap-3">
                    <input
                        type="text"
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Nhập tin nhắn của bạn..."
                        disabled={isLoading}
                        className="flex-1 px-5 py-3.5 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 disabled:bg-gray-50 disabled:text-gray-400 text-sm transition-all placeholder:text-gray-400"
                    />
                    <button
                        onClick={() => handleSendMessage()}
                        disabled={isLoading || !inputMessage.trim()}
                        className="bg-gradient-to-r from-[#4FA8FF] to-[#3B82F6] hover:from-[#3B82F6] hover:to-[#2563EB] text-white rounded-2xl p-4 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed transition-all hover:shadow-lg hover:scale-105 active:scale-95"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                    </button>
                </div>
                <p className="text-xs text-gray-400 mt-3 text-center flex items-center justify-center gap-1.5">
                    <span className="font-medium">Powered by</span>
                    <span className="font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Google Gemini AI</span>
                    <span className="text-sm">✨</span>
                </p>
            </div>
        </div>
    );
};

export default ChatbotAI;
