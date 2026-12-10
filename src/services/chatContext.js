// ============================================================
// Ngữ cảnh cho chatbot (gọn nhẹ, không RAG).
//  - Trang đang mở bài/mô hình gọi useChatContext(ctx) để báo cho chatbot biết.
//  - Chatbot đọc ngữ cảnh tại thời điểm gửi và ghép vào system prompt (rất ngắn).
//  - Danh mục bài học/mô hình lấy từ dữ liệu thật (GRADES, MODELS_3D), không viết tay.
// Không bao giờ gửi mã nguồn mô phỏng.
// ============================================================
import { useEffect, useSyncExternalStore } from 'react'

import { GRADES } from '../data/lessons'
import { LESSON_GUIDES } from '../data/lessonGuides'
import { CATEGORIES_3D, MODELS_3D } from '../data/models3d'
import { summarizeSimState } from './simState'

/* ---------------- Kho ngữ cảnh nhỏ ---------------- */
let current = null
const listeners = new Set()

export const setChatContext = (ctx) => {
    current = ctx || null
    listeners.forEach((l) => l())
}
export const getChatContext = () => current
const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l) }

export const useChatContextValue = () => useSyncExternalStore(subscribe, getChatContext, getChatContext)

// Trang gọi hook này; ctx = null khi không mở gì. Tự xóa khi rời trang.
export const useChatContext = (ctx) => {
    const key = ctx ? JSON.stringify(ctx) : ''
    useEffect(() => {
        setChatContext(key ? JSON.parse(key) : null)
        return () => setChatContext(null)
    }, [key])
}

/* ---------------- Trạng thái sống của mô phỏng (postMessage) ---------------- */
// Chỉ giữ trạng thái của đúng bài đang mở; Explore.jsx xóa khi đổi bài/đóng mô phỏng.
let simState = null
export const setSimState = (st) => {
    simState = st || null
    listeners.forEach((l) => l())
}
export const getSimState = () => simState

/* ---------------- Dựng ngữ cảnh từ dữ liệu thật ---------------- */
export const lessonContext = (lesson, grade) =>
    lesson && grade
        ? {
            kind: 'lesson',
            id: lesson.id,
            label: `Bài ${lesson.lessonNumber}${lesson.name ? ` – ${lesson.name}` : ''}`,
            name: lesson.name || null,
            number: lesson.lessonNumber,
            grade: grade.label,
            chapter: lesson.description,
            dimension: lesson.dimension || null,
            topics: lesson.topics || null,
        }
        : null

export const modelContext = (model, categoryLabel) =>
    model ? { kind: 'model3d', label: model.name, name: model.name, category: categoryLabel, description: model.description } : null

// Danh mục rút gọn: lớp -> chương -> bài
const buildCatalog = () => {
    const lines = []
    const empty = []
    for (const g of GRADES) {
        if (!g.lessons.length) { empty.push(g.short); continue }
        const byChapter = new Map()
        for (const l of g.lessons) {
            if (!byChapter.has(l.description)) byChapter.set(l.description, [])
            byChapter.get(l.description).push(`Bài ${l.lessonNumber}${l.name ? ` (${l.name})` : ''}`)
        }
        for (const [chapter, items] of byChapter) lines.push(`- ${g.label}, ${chapter}: ${items.join('; ')}`)
    }
    if (empty.length) lines.push(`- Lớp ${empty.join(', ')}: chưa có bài học.`)
    const models = MODELS_3D.map((m) => `${m.name} (${CATEGORIES_3D.find((c) => c.id === m.category)?.label})`)
    lines.push(`- Khám Phá 3D (mô hình 3D tương tác): ${models.length ? models.join('; ') : 'chưa có mô hình'}.`)
    return lines.join('\n')
}

let catalogCache = null
const catalog = () => (catalogCache ??= buildCatalog())

// Chỉ gửi danh mục khi câu hỏi thật sự nhắc tới nội dung/cách dùng PhysicsLab (hoặc chưa mở bài nào)
const CATALOG_HINT = /physicslab|danh sách|có những|có gì|còn (bài|mô)|(bài|mô phỏng|thí nghiệm|mô hình) (nào|khác)|có (bài|mô phỏng|thí nghiệm|mô hình)|bài \d|chương|lớp|trang|website|khám phá/i
export const needsCatalog = (text, ctx) => !ctx || CATALOG_HINT.test(text || '')

// Hướng dẫn thực hành của bài đang mở (nguyên văn từ mô phỏng, xem data/lessonGuides.js)
const GUIDE_FIELDS = [
    ['objective', 'Mục tiêu'],
    ['components', 'Cấu tạo mô phỏng'],
    ['equipment', 'Dụng cụ'],
    ['steps', 'Các bước tiến hành'],
    ['operation', 'Cách thao tác'],
    ['controls', 'Nút và bộ điều khiển'],
    ['quantities', 'Các đại lượng'],
    ['readings', 'Cách đọc số liệu'],
    ['record', 'Ghi số liệu/các tab'],
    ['observe', 'Hiện tượng cần quan sát'],
    ['expected', 'Kết quả và quan hệ vật lí (theo mô phỏng)'],
    ['tips', 'Lưu ý thao tác'],
    ['questions', 'Câu hỏi có trong mô phỏng'],
    ['notes', 'Giả thiết, lưu ý, kiến thức'],
]

// Hướng dẫn thực hành của bài đang mở (nguyên văn/đối chiếu từ mô phỏng, xem data/lessonGuides.js)
const guideBlock = (ctx) => {
    const g = ctx?.kind === 'lesson' ? LESSON_GUIDES[ctx.id] : null
    if (!g) return null
    const out = ['DỮ LIỆU CỦA BÀI ĐANG MỞ (lấy từ chính mô phỏng):']
    for (const [key, label] of GUIDE_FIELDS) {
        const v = g[key]
        if (!v || (Array.isArray(v) && !v.length)) continue
        if (key === 'steps') out.push(label + ':\n' + v.map((t, i) => `${i + 1}. ${t}`).join('\n'))
        else if (Array.isArray(v)) out.push(label + ':\n- ' + v.join('\n- '))
        else out.push(label + ': ' + v)
    }
    return out.join('\n')
}

// Trạng thái hiện tại của mô phỏng (chỉ khi đúng bài đang mở và đã nhận được dữ liệu)
const liveBlock = (ctx) => (ctx?.kind === 'lesson' ? summarizeSimState(simState, ctx.id) : null)

const hasGuide = (ctx) => ctx?.kind === 'lesson' && !!LESSON_GUIDES[ctx.id]

const contextLine = (ctx) => {
    if (!ctx) return 'Người dùng hiện chưa mở bài học hay mô hình nào.'
    if (ctx.kind === 'lesson') {
        const parts = [
            `Người dùng đang mở: ${ctx.label}`,
            `${ctx.grade}, ${ctx.chapter}`,
            ctx.dimension ? `loại ${ctx.dimension.toUpperCase()}` : null,
            ctx.topics?.length ? `chủ đề: ${ctx.topics.join(', ')}` : null,
        ].filter(Boolean)
        const noName = ctx.name ? '' : ' (bài này chưa có tên riêng trong dữ liệu; chỉ biết chương học)'
        const tail = hasGuide(ctx)
            ? ' Hướng dẫn thực hành của bài có ở bên dưới.'
            : ' PhysicsLab CHƯA có dữ liệu hướng dẫn thực hành (các bước, dụng cụ, điều khiển) cho bài này; bạn không biết các nút hay số liệu bên trong mô phỏng.'
        return `${parts.join(' | ')}.${noName}${tail}`
    }
    return `Người dùng đang xem mô hình 3D: ${ctx.name} (${ctx.category}) – ${ctx.description}. Bạn không biết các nút hay thao tác cụ thể bên trong mô hình.`
}

const RULES = `Bạn là trợ lý AI của PhysicsLab, nền tảng học Vật lí tương tác chạy trên trình duyệt, dành cho học sinh Việt Nam. Trả lời bằng tiếng Việt, thân thiện, dễ hiểu, ngắn gọn (khoảng 150 từ trở xuống).
Nguyên tắc:
- Thứ tự ưu tiên nguồn: (1) hướng dẫn thực hành của bài đang mở nếu có bên dưới; (2) dữ liệu bài học trong PhysicsLab; (3) kiến thức Vật lí nền của bạn. Không dùng kiến thức chung để thay thế hướng dẫn thực tế đã có.
- Khi được hỏi cách tiến hành/thao tác và có hướng dẫn: trình bày đúng các bước theo thứ tự, không thêm bước hay quy trình khác; chỉ giải thích mục đích mỗi thao tác khi có căn cứ trong hướng dẫn hoặc kiến thức Vật lí chắc chắn, và nói rõ phần nào là giải thích thêm. Thiếu dữ liệu thì nói rõ phần nào chưa có.
- Ưu tiên bài/mô hình đang mở (nếu có). Các từ như "thí nghiệm này", "mô phỏng này", "hiện tượng này", "đại lượng đó" nghĩa là nội dung đang mở.
- Bạn không nhìn thấy màn hình. Chỉ nêu tên nút/điều khiển có trong hướng dẫn được cung cấp. Không bịa tên nút, thanh trượt, thao tác hay kết quả của mô phỏng. Khi được hỏi thao tác cụ thể mà không có dữ liệu, hãy nói rõ bạn chưa có thông tin chi tiết về các nút điều khiển, sau đó giải thích phần lí thuyết và gợi ý cách quan sát chung (đổi một đại lượng, giữ nguyên các đại lượng khác, so sánh kết quả).
- Chỉ nói PhysicsLab có những bài/mô hình thuộc danh mục thật. Nếu hỏi nội dung không có, nói rõ hiện chưa có trong PhysicsLab; vẫn có thể giải thích kiến thức nếu thuộc khoa học.
- Nếu không có hướng dẫn: không đoán tên nút hay tùy chọn cụ thể; chỉ mô tả chức năng chung như "điều khiển thay đổi thể tích, nếu mô phỏng có", và nói rõ quy trình bạn nêu là lí thuyết chung, không phải thao tác trong mô phỏng.
- Không nhận xét mức độ bao phủ của PhysicsLab so với chương trình học; chỉ nêu danh mục thật.
- Câu hỏi ngoài học tập/khoa học: từ chối nhẹ nhàng.
- Khung chat chỉ hiển thị chữ thuần: không dùng Markdown (**, #, ---) hay LaTeX ($...$); viết công thức bằng chữ thường, ví dụ p·V = hằng số.`

// Prompt gửi đi: quy tắc + (ngữ cảnh đang mở) + (danh mục nếu cần)
export const buildSystemPrompt = (ctx, userText) =>
    [RULES, contextLine(ctx), guideBlock(ctx), liveBlock(ctx), needsCatalog(userText, ctx) ? `Nội dung hiện có trong PhysicsLab:\n${catalog()}` : null]
        .filter(Boolean)
        .join('\n\n')

/* ---------------- Lịch sử hội thoại ---------------- */
export const MAX_HISTORY_MESSAGES = 12 // ≈ 6 lượt hỏi–đáp (đã gồm tin mới nhất)
const MAX_CHARS = 1200

export const trimHistory = (messages) =>
    messages
        .filter((m) => !m.isWelcome && !m.isError)
        .slice(-MAX_HISTORY_MESSAGES)
        .map((m) => (m.text.length > MAX_CHARS ? { ...m, text: m.text.slice(0, MAX_CHARS) + '…' } : m))
