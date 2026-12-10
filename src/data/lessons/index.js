// Gom dữ liệu 3 khối lớp. Thứ tự trong GRADES = thứ tự hiển thị trên sidebar.
// Thư viện Explore, sidebar và trang chủ đều đọc từ GRADES, nên thêm bài vào
// grade10.js / grade11.js / grade12.js là đủ - không cần sửa giao diện.
import grade10 from './grade10'
import grade11 from './grade11'
import grade12 from './grade12'

export const DIMENSIONS = ['2d', '2.5d', '3d']
export const DIMENSION_LABEL = { '2d': '2D', '2.5d': '2.5D', '3d': '3D' }

// Bài hợp lệ = có id, số bài, mô tả (chương) và đường dẫn mở mô phỏng (hoặc dữ liệu 3D);
// dimension nếu có phải là 2d | 2.5d | 3d. visible: false để ẩn bài.
const problemOf = (l) => {
    if (!l || typeof l !== 'object') return 'không phải đối tượng'
    if (!l.id || typeof l.id !== 'string') return 'thiếu id'
    if (!Number.isFinite(l.lessonNumber)) return 'thiếu lessonNumber'
    if (!l.description || typeof l.description !== 'string') return 'thiếu description (chương)'
    const openable = (typeof l.iframeUrl === 'string' && l.iframeUrl.startsWith('/simulations/')) || (l.type === '3d' && l.moleculeData)
    if (!openable) return 'thiếu iframeUrl hợp lệ'
    if (l.dimension !== undefined && !DIMENSIONS.includes(l.dimension)) return `dimension "${l.dimension}" không hợp lệ`
    return null
}

const seen = new Set()
const clean = (lessons, gradeLabel) =>
    lessons.filter((l) => {
        if (l && l.visible === false) return false
        const problem = problemOf(l) || (seen.has(l.id) ? `id "${l.id}" bị trùng` : null)
        if (problem) {
            if (import.meta.env?.DEV) console.warn(`[PhysicsLab] Bỏ qua bài ở ${gradeLabel}: ${problem}`, l)
            return false
        }
        seen.add(l.id)
        return true
    })

const make = (id, label, short, lessons) => ({ id, label, short, lessons: clean(lessons, label) })

export const GRADES = [
    make('grade12', 'Vật lí lớp 12', '12', grade12),
    make('grade11', 'Vật lí lớp 11', '11', grade11),
    make('grade10', 'Vật lí lớp 10', '10', grade10),
]
