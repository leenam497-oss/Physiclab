const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
import { buildSystemPrompt } from './chatContext';

const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';
const REQUEST_TIMEOUT_MS = 60000; // model miễn phí có thể mất 30–40 giây để trả lời

class OpenRouterService {
    constructor() {
        this.apiKey = OPENROUTER_API_KEY;
        this.baseUrl = OPENROUTER_BASE_URL;
        this.model = 'nvidia/nemotron-3-ultra-550b-a55b:free';
    }

    async sendMessage(messages, systemPrompt = null) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
        if (!this.apiKey) {
            throw new Error('OpenRouter API key not configured');
        }

        const requestMessages = [];

        if (systemPrompt) {
            requestMessages.push({
                role: 'system',
                content: systemPrompt
            });
        }

        requestMessages.push(...messages.map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'assistant',
            content: msg.text
        })));

        try {
            const response = await fetch(`${this.baseUrl}/chat/completions`, {
                method: 'POST',
                signal: controller.signal,
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': window.location.origin,
                    'X-Title': 'PhysicsLab Chatbot'
                },
                body: JSON.stringify({
                    model: this.model,
                    messages: requestMessages,
                    max_tokens: 500,
                    temperature: 0.7,
                    top_p: 1,
                    frequency_penalty: 0,
                    presence_penalty: 0
                })
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                const err = new Error(`OpenRouter API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
                err.status = response.status;
                throw err;
            }

            const data = await response.json();

            if (!data.choices || !data.choices[0] || !data.choices[0].message) {
                throw new Error('Invalid response format from OpenRouter API');
            }

            return data.choices[0].message.content;
        } catch (error) {
            console.error('OpenRouter API Error:', error);
            if (error.name === 'AbortError') {
                const timeoutError = new Error('OpenRouter request timed out');
                timeoutError.code = 'TIMEOUT';
                throw timeoutError;
            }
            throw error;
        } finally {
            clearTimeout(timer);
        }
    }

    // Prompt ngắn gọn: quy tắc + ngữ cảnh bài đang mở + (nếu cần) danh mục nội dung thật. Xem chatContext.js
    getSystemPrompt(context = null, userText = '') {
        return buildSystemPrompt(context, userText);
    }
}

export default new OpenRouterService();