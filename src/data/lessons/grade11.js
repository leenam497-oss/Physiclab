// ============================================================
// DANH SÁCH BÀI HỌC LỚP 11
//
// CÁCH THÊM BÀI MỚI:
//  1. Tạo thư mục  public/simulations/VL11-B01/  và đặt file mô phỏng là index.html
//  2. Bỏ dấu // ở khối mẫu bên dưới, sửa lại thông tin rồi dán vào trong [ ]
//  3. Lưu file - website tự hiện bài và mở đúng mô phỏng.
//
// Giải thích các trường:
//   id           : mã bài, KHÔNG được trùng (ví dụ VL11-B01)
//   lessonNumber : số bài hiển thị trên danh mục (Bài 1, Bài 2, Bài 4... có thể nhảy cách)
//   title        : tên chung của bài
//   name         : (tùy chọn) tên bài thật, hiển thị trên thẻ nếu có
//   dimension    : (tùy chọn) '2d' | '2.5d' | '3d' - chỉ điền khi chắc chắn
//   visible      : (tùy chọn) false để ẩn bài
//   description  : tên chương / chủ đề
//   icon         : biểu tượng - nhập tên trong dòng import (Atom, Zap, Flame, Droplet, FlaskConical, TestTube)
//   iframeUrl    : đường dẫn tới file mô phỏng
//
// Ví dụ mẫu (nhớ import icon ở đầu file: import { Atom } from 'lucide-react'):
//   {
//       id: 'VL11-B01',
//       lessonNumber: 1,
//       title: 'Tên bài học',
//       description: 'Chương 1. Tên chương',
//       icon: Atom,
//       iframeUrl: '/simulations/VL11-B01/index.html',
//   },
// ============================================================
import { BatteryCharging, Zap } from 'lucide-react'

const grade11 = [
    { id: 'VL11-B16', lessonNumber: 16, title: 'Vật lý lớp 11', icon: Zap, name: 'Lực tương tác giữa hai điện tích', dimension: '2.5d', description: 'Chương 3. Điện trường', iframeUrl: '/simulations/VL11-B16/index.html' },
    { id: 'VL11-B17', lessonNumber: 17, title: 'Vật lý lớp 11', icon: Zap, name: 'Khái niệm điện trường', dimension: '3d', description: 'Chương 3. Điện trường', iframeUrl: '/simulations/VL11-B17/index.html' },
    { id: 'VL11-B21', lessonNumber: 21, title: 'Vật lý lớp 11', icon: BatteryCharging, name: 'Tụ điện', dimension: '2.5d', description: 'Chương 3. Điện trường', iframeUrl: '/simulations/VL11-B21/index.html' },
]

export default grade11
