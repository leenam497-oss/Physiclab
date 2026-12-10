import {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  AlertCircle,
  Bot,
  MessageCircle,
  Minimize2,
  Send,
  User,
  X,
} from 'lucide-react';

import { getChatContext, trimHistory, useChatContextValue } from '../services/chatContext';
import chatService from '../services/chatService';

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const chatContext = useChatContextValue();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const toggleChat = () => {
        setIsOpen(!isOpen);
        setIsMinimized(false);

        // Add welcome message when opening chat for the first time
        if (!isOpen && messages.length === 0) {
            setTimeout(() => {
                const welcomeMessage = {
                    id: Date.now(),
                    text: "Xin chào! Tôi là trợ lý AI của PhysicsLab. Tôi có thể giải thích kiến thức Vật lí liên quan đến bài thí nghiệm bạn đang mở và giúp bạn tìm bài trong thư viện. Bạn cần hỗ trợ gì?",
                    sender: 'bot',
                    timestamp: new Date(),
                    isWelcome: true
                };
                setMessages([welcomeMessage]);
            }, 500);
        }
    };

    const minimizeChat = () => {
        setIsMinimized(!isMinimized);
    };

    const handleSendMessage = async () => {
        if (!inputMessage.trim() || isTyping) return;

        const userMessage = {
            id: Date.now(),
            text: inputMessage,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        const currentInput = inputMessage;
        setInputMessage('');
        setIsTyping(true);

        try {
            // Lịch sử gần nhất (≈6 lượt), bỏ tin chào/tin lỗi; chỉ 1 request cho mỗi câu hỏi
            const conversationHistory = trimHistory([...messages, userMessage]);

            const botResponse = await chatService.sendMessage(
                conversationHistory,
                chatService.getSystemPrompt(getChatContext(), currentInput)
            );

            const botMessage = {
                id: Date.now() + 1,
                text: botResponse,
                sender: 'bot',
                timestamp: new Date()
            };

            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error('Chatbot error:', error);

            // Fallback to local response if API fails
            const fallbackResponse = generateBotResponse(currentInput, error);
            const errorMessage = {
                id: Date.now() + 1,
                text: "⚠️ " + fallbackResponse,
                sender: 'bot',
                timestamp: new Date(),
                isError: true
            };

            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsTyping(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const formatTime = (timestamp) => {
        return timestamp.toLocaleTimeString('vi-VN', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Phản hồi khi API lỗi: nói rõ nguyên nhân, không bịa nội dung về PhysicsLab
    const generateBotResponse = (userInput, error) => {
        let reason = "Không kết nối được với trợ lý AI lúc này.";
        if (error?.status === 429) reason = "Trợ lý AI (gói miễn phí) đang bị giới hạn lượt dùng. Bạn vui lòng đợi một lúc rồi thử lại.";
        else if (error?.code === "TIMEOUT") reason = "Trợ lý AI phản hồi quá lâu. Bạn thử gửi lại câu hỏi nhé.";
        else if (/API key not configured/i.test(error?.message || "")) reason = "Trợ lý AI chưa được cấu hình khóa truy cập.";

        const help = /mô phỏng|thí nghiệm|bài/i.test(userInput)
            ? "Trong lúc chờ, bạn có thể vào trang 'Khám Phá' để chọn bài thí nghiệm hoặc 'Khám Phá 3D' để xem các mô hình 3D."
            : "Trong lúc chờ, bạn có thể vào trang 'Khám Phá' để thực hành các thí nghiệm.";
        return reason + "\n\n" + help;
    };

    return (
        <>
            {/* Chat Icon */}
            {!isOpen && (
                <button
                    onClick={toggleChat}
                    aria-label="Mở trợ lý AI PhysicsLab"
                    className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-brand text-white p-3.5 sm:p-4 rounded-full shadow-2xl hover:shadow-primary-600/30 transition-all duration-300 transform hover:scale-110 z-50 group"
                >
                    <MessageCircle className="w-6 h-6" />
                    <div className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full animate-pulse"></div>
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-blue-600 rounded-full blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <div className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-[calc(100vw-2rem)] sm:w-96 max-h-[calc(100dvh-2rem)] bg-white rounded-2xl shadow-depth-lg border border-slate-200 z-50 transition-all duration-300 ${isMinimized ? 'h-16' : 'h-[500px]'
                    }`}>
                    {/* Chat Header */}
                    <div className="bg-brand text-white p-4 rounded-t-2xl flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                                <Bot className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="font-semibold">PhysicsLab AI</h3>
                                <p className="text-xs text-blue-100">Trợ lý vật lý thông minh</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={minimizeChat}
                                className="p-1 hover:bg-white/20 rounded transition-colors"
                            >
                                <Minimize2 className="w-4 h-4" />
                            </button>
                            <button
                                onClick={toggleChat}
                                className="p-1 hover:bg-white/20 rounded transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {!isMinimized && (
                        <>
                            {/* Messages */}
                            <div className="flex-1 p-4 overflow-y-auto h-80 space-y-4">
                                {messages.map((message) => (
                                    <div
                                        key={message.id}
                                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`flex items-start gap-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                                            }`}>
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${message.sender === 'user'
                                                ? 'bg-primary-600 text-white'
                                                : 'bg-gray-100 text-gray-600'
                                                }`}>
                                                {message.sender === 'user' ?
                                                    <User className="w-4 h-4" /> :
                                                    <Bot className="w-4 h-4" />
                                                }
                                            </div>
                                            <div className={`rounded-2xl p-3 ${message.sender === 'user'
                                                ? 'bg-primary-600 text-white rounded-br-md'
                                                : message.isError
                                                    ? 'bg-red-50 text-red-800 rounded-bl-md border border-red-200'
                                                    : 'bg-gray-100 text-gray-800 rounded-bl-md'
                                                }`}>
                                                {message.isError && (
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <AlertCircle className="w-4 h-4 text-red-600" />
                                                        <span className="text-xs font-medium text-red-600">Không kết nối được AI</span>
                                                    </div>
                                                )}
                                                <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                                                <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-100' :
                                                    message.isError ? 'text-red-500' : 'text-gray-500'
                                                    }`}>
                                                    {formatTime(message.timestamp)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {isTyping && (
                                    <div className="flex justify-start">
                                        <div className="flex items-start gap-2">
                                            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                                <Bot className="w-4 h-4 text-gray-600" />
                                            </div>
                                            <div className="bg-gray-100 rounded-2xl rounded-bl-md p-3">
                                                <div className="flex space-x-1">
                                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input */}
                            <div className="p-4 border-t border-gray-200">
                                {chatContext && (
                                    <p className="mb-2 text-xs text-primary-700 bg-primary-50 rounded-lg px-2.5 py-1.5 truncate" title={chatContext.label}>
                                        Đang xem: <strong>{chatContext.label}</strong>
                                    </p>
                                )}
                                <div className="flex gap-2">
                                    <textarea
                                        value={inputMessage}
                                        onChange={(e) => setInputMessage(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        placeholder={chatContext ? "Hỏi về bài đang mở…" : "Hỏi về Vật lí hoặc các bài thí nghiệm…"}
                                        className="flex-1 resize-none border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                                        rows="1"
                                        style={{ minHeight: '40px', maxHeight: '100px' }}
                                    />
                                    <button
                                        onClick={handleSendMessage}
                                        disabled={!inputMessage.trim() || isTyping}
                                        className="bg-primary-600 text-white p-2 rounded-xl hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        <Send className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            )}
        </>
    );
};

export default Chatbot;
