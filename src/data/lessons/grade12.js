// ============================================================
// DANH SÁCH BÀI HỌC LỚP 12
// (Dữ liệu cũ giữ nguyên: title, description, icon, iframeUrl.)
// lessonNumber = số bài thực tế (có thể nhảy cách: 1, 2, 4, 5...)
// name      = tên bài (chép nguyên văn từ <title> của mô phỏng; bỏ trống nếu mô phỏng chưa có tên)
// dimension = '2d' | '2.5d' | '3d' (bỏ trống nếu chưa xác định chắc chắn)
// ============================================================
import { Flame, Magnet, Thermometer, Wind, Zap } from 'lucide-react'

const grade12 = [
    { id: 'VL12-B1', lessonNumber: 1, title: 'Vật lý lớp 12', icon: Thermometer, name: 'Cấu trúc của chất. Sự chuyển thể', description: 'Chương 1. Vật lý nhiệt', iframeUrl: '/simulations/VL12-B1/index.html' },
    { id: 'VL12-B2', lessonNumber: 2, title: 'Vật lý lớp 12', icon: Thermometer, name: 'Nội năng. Định luật I Nhiệt động lực học', description: 'Chương 1. Vật lý nhiệt', iframeUrl: '/simulations/VL12-B2/index.html' },
    { id: 'VL12-B4', lessonNumber: 4, title: 'Vật lý lớp 12', icon: Flame, name: 'Nhiệt dung riêng', description: 'Chương 1. Vật lý nhiệt', iframeUrl: '/simulations/VL12-B4/index.html' },
    { id: 'VL12-B5', lessonNumber: 5, title: 'Vật lý lớp 12', icon: Flame, name: 'Nhiệt nóng chảy riêng (Thực hành)', description: 'Chương 1. Vật lý nhiệt', iframeUrl: '/simulations/VL12-B5/index.html' },
    { id: 'VL12-B6', lessonNumber: 6, title: 'Vật lý lớp 12', icon: Flame, name: 'Nhiệt hoá hơi riêng (Thực hành)', description: 'Chương 1. Vật lý nhiệt', iframeUrl: '/simulations/VL12-B6/index.html' },
    { id: 'VL12-B9', lessonNumber: 9, title: 'Vật lý lớp 12', icon: Wind, name: 'Định luật Boyle', description: 'Chương 2. Khí lí tưởng', iframeUrl: '/simulations/VL12-B9/index.html' },
    { id: 'VL12-B10', lessonNumber: 10, title: 'Vật lý lớp 12', icon: Wind, name: 'Định luật Charles', description: 'Chương 2. Khí lí tưởng', iframeUrl: '/simulations/VL12-B10/index.html' },
    { id: 'VL12-B11', lessonNumber: 11, title: 'Vật lý lớp 12', icon: Wind, name: 'Phương trình trạng thái của khí lí tưởng', description: 'Chương 2. Khí lí tưởng', iframeUrl: '/simulations/VL12-B11/index.html' },
    { id: 'VL12-B14', lessonNumber: 14, title: 'Vật lý lớp 12', icon: Magnet, name: 'Từ trường (Đường sức từ 3D)', dimension: '3d', description: 'Chương 3. Từ trường', iframeUrl: '/simulations/VL12-B14/index.html' },
    { id: 'VL12-B16', lessonNumber: 16, title: 'Vật lý lớp 12', icon: Zap, name: 'Từ thông. Hiện tượng cảm ứng điện từ', description: 'Chương 3. Từ trường', iframeUrl: '/simulations/VL12-B16/index.html' },
    { id: 'VL12-B17', lessonNumber: 17, title: 'Vật lý lớp 12', icon: Zap, name: 'Máy phát điện xoay chiều', description: 'Chương 3. Từ trường', iframeUrl: '/simulations/VL12-B17/index.html' },
]

export default grade12
