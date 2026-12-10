// Chọn nhà cung cấp chat. Mặc định: Gemini (qua proxy /api/chat, khóa nằm ở máy chủ).
// Đặt VITE_CHAT_PROVIDER=openrouter trong .env để quay lại OpenRouter (cấu hình cũ vẫn được giữ). Đây chỉ là tên cấu hình, không phải khóa.
import gemini from './gemini'
import openrouter from './openrouter'

export const CHAT_PROVIDER = import.meta.env.VITE_CHAT_PROVIDER === 'openrouter' ? 'openrouter' : 'gemini'

export default CHAT_PROVIDER === 'gemini' ? gemini : openrouter
