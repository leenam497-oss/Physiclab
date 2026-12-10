// ============================================================
// Trạng thái sống của mô phỏng → chatbot (giao thức "physicslab:state", phiên bản 1).
//
// Mô phỏng (trong iframe cùng origin) gửi bằng window.parent.postMessage. Trang cha:
//   1. kiểm tra nguồn/origin/type/version/lessonId (xem useSimState trong pages/Explore.jsx),
//   2. LÀM SẠCH bằng sanitizeSimState: chỉ giữ các trường có trong danh sách cho phép, ép kiểu số,
//      giới hạn số lượng – không bao giờ chuyển tiếp chuỗi tự do/HTML từ mô phỏng,
//   3. tóm tắt bằng summarizeSimState thành đoạn "TRẠNG THÁI HIỆN TẠI" đưa vào system prompt.
//
// Thêm bài mới: viết một hàm làm sạch + một hàm tóm tắt rồi đăng ký vào SIM_STATE_HANDLERS.
// ============================================================

export const SIM_STATE_TYPE = 'physicslab:state'
export const SIM_STATE_REQUEST_TYPE = 'physicslab:request-state'
export const SIM_STATE_VERSION = 1

/* ---------- Tiện ích làm sạch ---------- */
const num = (x) => (typeof x === 'number' && Number.isFinite(x) && Math.abs(x) < 1e9 ? x : null)
const time = (x) => (typeof x === 'number' && Number.isFinite(x) && x > 0 && x < 1e14 ? x : null) // mốc thời gian (ms)
const int = (x, max) => {
    const n = num(x)
    return n === null ? null : Math.min(max, Math.max(0, Math.round(n)))
}
const fmt = (x, d = 2) => (x === null || x === undefined ? '—' : Number(x).toFixed(d))

/* ---------- Bài 9 – Định luật Boyle ---------- */
const B9_EVENTS = {
    change_volume: 'đổi thể tích V',
    record_data: 'ghi số liệu',
    clear_table: 'xóa bảng số liệu',
    reset: 'đặt lại mô phỏng',
    change_graph: 'đổi loại đồ thị',
    change_tab: 'chuyển tab',
    change_temperature: 'đổi nhiệt độ T₂',
    submit_exercise: 'bấm "Tính V₂" ở bài tập',
}
const B9_TABS = { 1: '01 · Thí nghiệm khí trong xi lanh', 2: '02 · Đường đẳng nhiệt', 3: '03 · Bài tập ví dụ' }

const sanitizeB9 = (m) => {
    const tab = [1, 2, 3].includes(m.tab) ? m.tab : null
    if (!tab || !m.data || typeof m.data !== 'object') return null
    const d = m.data
    let data
    if (tab === 1) {
        const rows = (Array.isArray(d.rows) ? d.rows : [])
            .slice(0, 10)
            .map((r) => (Array.isArray(r) ? [num(r[0]), num(r[1]), num(r[2])] : null))
            .filter((r) => r && r.every((x) => x !== null))
        data = {
            V: num(d.V), p: num(d.p), pV: num(d.pV),
            n: int(d.n, 10),
            rows,
            graph: d.graph === 'pi' ? 'pi' : 'pv',
            trail: int(d.trail, 500),
            mean: num(d.mean), maxDev: num(d.maxDev),
        }
    } else if (tab === 2) {
        data = { V: num(d.V), T2: num(d.T2), p1: num(d.p1), p2: num(d.p2), ratio: num(d.ratio) }
    } else {
        const i = d.inputs && typeof d.inputs === 'object' ? d.inputs : {}
        const c = d.calc && typeof d.calc === 'object' ? d.calc : null
        data = {
            inputs: { p1: num(i.p1), V1: num(i.V1), p2: num(i.p2) },
            calc: c ? { p1: num(c.p1), V1: num(c.V1), p2: num(c.p2), V2: num(c.V2) } : null,
        }
    }
    const events = (Array.isArray(m.events) ? m.events : [])
        .slice(-5)
        .filter((e) => e && typeof e.e === 'string' && B9_EVENTS[e.e] && time(e.t) !== null)
        .map((e) => ({ e: e.e, t: e.t, tab: [1, 2, 3].includes(e.tab) ? e.tab : null, v: num(e.v) }))
    return { tab, data, events }
}

const ago = (sec) => {
    const s = Math.max(0, Math.round(sec))
    if (s < 60) return `${s} giây trước`
    return `${Math.round(s / 60)} phút trước`
}

const summarizeB9 = (st, nowSec) => {
    const { tab, data: d } = st
    const L = [`Đang mở tab ${B9_TABS[tab]}.`]
    if (tab === 1) {
        L.push(`Thể tích hiện tại V = ${fmt(d.V)} cm³, áp suất p = ${fmt(d.p)}·10⁵ Pa, pV = ${fmt(d.pV)}.`)
        if (!d.n) L.push('Bảng số liệu đang TRỐNG (chưa có lần ghi nào, hoặc đã bị xóa/đặt lại).')
        else {
            L.push(`Bảng số liệu đã ghi ${d.n}/10 lần (V cm³; p 10⁵ Pa; pV): ` + d.rows.map((r, i) => `lần ${i + 1}: V=${fmt(r[0])}; p=${fmt(r[1])}; pV=${fmt(r[2])}`).join(' | ') + '.')
            if (d.n >= 3 && d.mean !== null) L.push(`Mô phỏng hiển thị pV trung bình = ${fmt(d.mean)}, lệch lớn nhất ${fmt(d.maxDev)}%.`)
            else L.push('Mới ghi dưới 3 lần nên mô phỏng chưa đưa ra kết luận.')
        }
        L.push(`Đồ thị đang chọn: ${d.graph === 'pi' ? 'p theo 1/V' : 'p theo V'} (${d.n || 0} điểm đã ghi).`)
    } else if (tab === 2) {
        L.push(`Tại V = ${fmt(d.V)} cm³ (T₁ = 300 K cố định, T₂ = ${fmt(d.T2, 0)} K): p₁ = ${fmt(d.p1)}·10⁵ Pa, p₂ = ${fmt(d.p2)}·10⁵ Pa, mô phỏng hiển thị p₂/p₁ = ${fmt(d.ratio, 3)}.`)
    } else {
        const i = d.inputs
        L.push(`Các ô nhập hiện tại: p₁ = ${fmt(i.p1, 4)}·10⁵ Pa, V₁ = ${fmt(i.V1, 4)} L, p₂ = ${fmt(i.p2, 4)}·10⁵ Pa.`)
        if (d.calc) {
            const c = d.calc
            const same = c.p1 === i.p1 && c.V1 === i.V1 && c.p2 === i.p2
            L.push(`Kết quả "Tính V₂" gần nhất: với p₁ = ${fmt(c.p1, 4)}, V₁ = ${fmt(c.V1, 4)}, p₂ = ${fmt(c.p2, 4)} thì V₂ = ${fmt(c.V2, 4)} L.` + (same ? '' : ' (Các ô nhập đã đổi sau lần tính này; kết quả chưa được tính lại.)'))
        } else L.push('Chưa có kết quả V₂ hợp lệ (ô nhập thiếu hoặc không dương).')
    }
    const evs = st.events.map((e) => {
        const age = nowSec - st.recvSec + (st.ts - e.t) / 1000
        const extra = e.v === null ? '' : e.e === 'change_tab' ? ` (sang tab ${e.v})` : e.e === 'change_temperature' ? ` (T₂ = ${e.v} K)` : e.e === 'record_data' || e.e === 'change_volume' ? ` (V = ${fmt(e.v)} cm³)` : ''
        return `- ${ago(age)}: ${B9_EVENTS[e.e]}${extra}`
    })
    return { state: L.join('\n'), events: evs }
}

const SIM_STATE_HANDLERS = {
    'VL12-B9': { sanitize: sanitizeB9, summarize: summarizeB9 },
}

/* ---------- API chung ---------- */
export const hasSimState = (lessonId) => !!SIM_STATE_HANDLERS[lessonId]

// Nhận message thô (đã qua kiểm tra nguồn) → bản sạch hoặc null.
export const sanitizeSimState = (raw, expectedLessonId, now = Date.now()) => {
    const h = SIM_STATE_HANDLERS[expectedLessonId]
    if (!h || !raw || typeof raw !== 'object') return null
    if (raw.type !== SIM_STATE_TYPE || raw.version !== SIM_STATE_VERSION || raw.lessonId !== expectedLessonId) return null
    const ts = time(raw.ts)
    if (ts === null) return null
    const clean = h.sanitize(raw)
    return clean ? { lessonId: expectedLessonId, ts, recvSec: now / 1000, ...clean } : null
}

// Đoạn gắn vào system prompt. Trả null nếu không có trạng thái cho đúng bài đang mở.
export const summarizeSimState = (st, lessonId, now = Date.now()) => {
    const h = SIM_STATE_HANDLERS[lessonId]
    if (!h || !st || st.lessonId !== lessonId) return null
    const nowSec = now / 1000
    const { state, events } = h.summarize(st, nowSec)
    const age = Math.round(nowSec - st.recvSec)
    return [
        `TRẠNG THÁI HIỆN TẠI CỦA MÔ PHỎNG (đọc trực tiếp từ mô phỏng, cập nhật ${ago(age)}):`,
        state,
        'LỊCH SỬ THAO TÁC GẦN ĐÂY (tối đa 5, cũ → mới; đây là các thao tác đã được ghi nhận kể từ khi mở bài):',
        events.length ? events.join('\n') : '- Chưa ghi nhận thao tác nào của học sinh kể từ khi mở bài.',
        'Cách dùng: dựa vào số liệu ở trên để nhận xét/hướng dẫn. Chỉ nói học sinh đã làm một thao tác nếu có trong lịch sử; không suy đoán thao tác từ số liệu. Không tự bịa giá trị không có ở đây; thiếu dữ liệu thì nói rõ chưa đủ để kết luận và hướng dẫn học sinh làm tiếp. Chỉ nói về tab đang mở, đừng lẫn với tab khác. Không nhắc tới "postMessage" hay cơ chế kĩ thuật với học sinh.',
    ].join('\n')
}
