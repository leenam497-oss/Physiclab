// Dịch vụ chat qua proxy /api/chat (khóa Gemini nằm ở máy chủ, KHÔNG có trong frontend).
// Cùng giao diện với openrouter.js để Chatbot dùng thay thế được.
import { buildSystemPrompt } from './chatContext'

const REQUEST_TIMEOUT_MS = 60000

class GeminiService {
    constructor() {
        this.endpoint = '/api/chat'
    }

    async sendMessage(messages, systemPrompt = null) {
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
        try {
            const response = await fetch(this.endpoint, {
                method: 'POST',
                signal: controller.signal,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    system: systemPrompt || '',
                    messages: messages.map((m) => ({ role: m.sender === 'user' ? 'user' : 'assistant', content: m.text })),
                }),
            })
            const data = await response.json().catch(() => ({}))
            if (!response.ok) {
                const info = data?.error || {}
                // NO_KEY dùng chung thông báo "chưa cấu hình khóa" của Chatbot
                const err = new Error(info.code === 'NO_KEY' ? 'API key not configured' : `Gemini proxy error: ${response.status} - ${info.message || 'Unknown error'}`)
                err.status = info.code === 'TIMEOUT' ? undefined : response.status
                if (info.code === 'TIMEOUT') err.code = 'TIMEOUT'
                throw err
            }
            if (!data.text) throw new Error('Invalid response format from Gemini proxy')
            return data.text
        } catch (error) {
            if (error.name === 'AbortError') {
                const timeoutError = new Error('Gemini request timed out')
                timeoutError.code = 'TIMEOUT'
                throw timeoutError
            }
            throw error
        } finally {
            clearTimeout(timer)
        }
    }

    getSystemPrompt(context = null, userText = '') {
        return buildSystemPrompt(context, userText)
    }
}

export default new GeminiService()
