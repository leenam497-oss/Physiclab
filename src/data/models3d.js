// ============================================================
// THƯ VIỆN "KHÁM PHÁ 3D" - danh mục mô hình 3D tương tác
//
// CÁCH THÊM MÔ HÌNH MỚI (không cần sửa giao diện):
//  1. Đặt thư mục mô hình vào  public/simulations/MP-3D/<tên>/  (có index.html)
//  2. Thêm một khối vào mảng MODELS_3D bên dưới:
//       {
//           id: 'solar-system',            // duy nhất
//           name: 'Hệ Mặt Trời',            // tên hiển thị
//           category: 'astronomy',          // một trong các id ở CATEGORIES_3D
//           description: 'Mô tả ngắn…',
//           iframeUrl: '/simulations/MP-3D/HeMatTroi/index.html',
//           preview: '/đường-dẫn-ảnh.webp', // (tùy chọn) ảnh xem trước; bỏ trống sẽ dùng biểu tượng lĩnh vực
//           visible: true,                  // (tùy chọn) false để ẩn
//       },
//  3. Lưu file - mô hình tự xuất hiện, tự vào đúng lĩnh vực, tự vào bộ đếm, tìm kiếm và bộ lọc.
//
// Muốn thêm lĩnh vực mới: thêm một khối vào CATEGORIES_3D.
// ============================================================
import { Atom, FlaskConical, Dna, Globe, Orbit } from 'lucide-react'

// Lĩnh vực. "planned" chỉ là định hướng nội dung sẽ bổ sung, KHÔNG phải mô hình đã có.
export const CATEGORIES_3D = [
    { id: 'astronomy', label: 'Vũ trụ và Thiên văn', icon: Orbit, tone: 'accent', planned: ['Hệ Mặt Trời', 'Bản đồ sao', 'Các chòm sao', 'Cấu trúc và khám phá vũ trụ'] },
    { id: 'earth', label: 'Trái Đất và Địa chất', icon: Globe, tone: 'primary', planned: ['Cấu tạo bên trong Trái Đất', 'Các lớp khí quyển', 'Cấu trúc địa chất'] },
    { id: 'physics', label: 'Vật lí', icon: Atom, tone: 'secondary', planned: ['Các mô hình chuyển động trong không gian', 'Điện trường, từ trường', 'Các mô hình vật lí 3D khác'] },
    { id: 'chemistry', label: 'Hóa học', icon: FlaskConical, tone: 'primary', planned: ['Cấu trúc nguyên tử', 'Mô hình phân tử', 'Cấu trúc tinh thể'] },
    { id: 'biology', label: 'Sinh học', icon: Dna, tone: 'accent', planned: ['Tế bào', 'Cấu tạo cơ quan', 'Các mô hình sinh học không gian ba chiều'] },
]

export const MODELS_3D_RAW = [
    {
        id: 'solar-system',
        name: 'Hệ Mặt Trời',
        category: 'astronomy',
        description: 'Mô phỏng Hệ Mặt Trời 3D tương tác',
        iframeUrl: '/simulations/MP-3D/HMT/index.html',
    },
    {
        id: 'sun-structure',
        name: 'Cấu Tạo Mặt Trời',
        category: 'astronomy',
        description: 'Mô phỏng 3D tương tác về 3 vùng bên trong và 3 lớp khí quyển của Mặt Trời',
        iframeUrl: '/simulations/MP-3D/MT/index.html',
    },
    {
        id: 'earth-structure',
        name: 'Cấu Trúc Trái Đất',
        category: 'earth',
        description: 'Khám phá cấu trúc của Trái Đất trong không gian 3D',
        iframeUrl: '/simulations/MP-3D/TĐ/index.html',
    },
]

// Chỉ nhận mô hình hợp lệ và chưa bị ẩn
const seen = new Set()
export const MODELS_3D = MODELS_3D_RAW.filter((m) => {
    if (!m || m.visible === false) return false
    const problem =
        !m.id || typeof m.id !== 'string' ? 'thiếu id'
            : seen.has(m.id) ? `id "${m.id}" bị trùng`
                : !m.name ? 'thiếu name'
                    : !CATEGORIES_3D.some((c) => c.id === m.category) ? `category "${m.category}" không có trong CATEGORIES_3D`
                        : typeof m.iframeUrl !== 'string' || !m.iframeUrl.startsWith('/simulations/') ? 'thiếu iframeUrl hợp lệ'
                            : null
    if (problem) {
        if (import.meta.env?.DEV) console.warn(`[PhysicsLab] Bỏ qua mô hình 3D: ${problem}`, m)
        return false
    }
    seen.add(m.id)
    return true
})
