// Lõi proxy Gemini (chạy phía máy chủ). Khóa GEMINI_API_KEY chỉ đọc từ biến môi trường của máy chủ,
// KHÔNG có tiền tố VITE_ nên không bao giờ bị nhúng vào mã frontend.
// File bắt đầu bằng "_" nên Vercel không coi đây là một endpoint.

const DEFAULT_MODEL = 'gemini-3.5-flash-lite'
const ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/models'
const TIMEOUT_MS = 50000
const MAX_MESSAGES = 14
const MAX_CHARS_PER_MESSAGE = 4000
const MAX_SYSTEM_CHARS = 12000

// Giới hạn tần suất đơn giản theo IP (chỉ trong bộ nhớ của một instance; giảm lạm dụng, không thay thế WAF)
const hits = new Map()
const RATE_LIMIT = 20 // yêu cầu / phút / IP
const rateLimited = (ip) => {
    const now = Date.now()
    const arr = (hits.get(ip) || []).filter((t) => now - t < 60000)
    arr.push(now)
    hits.set(ip, arr)
    if (hits.size > 5000) hits.clear()
    return arr.length > RATE_LIMIT
}

const fail = (status, code, message) => ({ status, body: { error: { status, code, message } } })

// body: { system?: string, messages: [{ role: 'user'|'assistant', content: string }] }
export async function handleChat({ body, env, ip = 'unknown' }) {
    const apiKey = env.GEMINI_API_KEY
    if (!apiKey) return fail(500, 'NO_KEY', 'GEMINI_API_KEY chưa được cấu hình trên máy chủ')
    if (rateLimited(ip)) return fail(429, 'RATE_LIMIT', 'Quá nhiều yêu cầu, vui lòng thử lại sau')

    const system = typeof body?.system === 'string' ? body.system.slice(0, MAX_SYSTEM_CHARS) : ''
    const raw = Array.isArray(body?.messages) ? body.messages.slice(-MAX_MESSAGES) : []
    if (!raw.length) return fail(400, 'BAD_REQUEST', 'Thiếu messages')

    // Chuyển sang định dạng Gemini: role user/model, bắt đầu bằng user, gộp các lượt liên tiếp cùng vai trò
    const contents = []
    for (const m of raw) {
        if (!m || typeof m.content !== 'string' || !m.content.trim()) continue
        const role = m.role === 'assistant' ? 'model' : 'user'
        const text = m.content.slice(0, MAX_CHARS_PER_MESSAGE)
        const last = contents[contents.length - 1]
        if (last && last.role === role) last.parts[0].text += '\n\n' + text
        else contents.push({ role, parts: [{ text }] })
    }
    while (contents.length && contents[0].role !== 'user') contents.shift()
    if (!contents.length) return fail(400, 'BAD_REQUEST', 'Không có nội dung hợp lệ')

    const model = env.GEMINI_MODEL || DEFAULT_MODEL
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS)
    try {
        const res = await fetch(`${ENDPOINT}/${encodeURIComponent(model)}:generateContent`, {
            method: 'POST',
            signal: controller.signal,
            headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
            body: JSON.stringify({
                ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
                contents,
                generationConfig: { maxOutputTokens: 1024, temperature: 0.7 },
            }),
        })
        const data = await res.json().catch(() => ({}))
        if (!res.ok) {
            const quota = res.status === 429 || data?.error?.status === 'RESOURCE_EXHAUSTED'
            return fail(quota ? 429 : res.status, quota ? 'QUOTA' : 'UPSTREAM', data?.error?.message || 'Lỗi từ Gemini API')
        }
        const text = (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('').trim()
        if (!text) return fail(502, 'EMPTY', `Gemini không trả về nội dung (${data?.candidates?.[0]?.finishReason || data?.promptFeedback?.blockReason || 'không rõ lí do'})`)
        return { status: 200, body: { text, model } }
    } catch (e) {
        if (e.name === 'AbortError') return fail(504, 'TIMEOUT', 'Gemini phản hồi quá lâu')
        return fail(502, 'NETWORK', 'Không kết nối được tới Gemini')
    } finally {
        clearTimeout(timer)
    }
}
