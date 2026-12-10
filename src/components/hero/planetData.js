// ============================================================
// Cấu hình Hệ Mặt Trời minh họa 2.5D cho Hero (KHÔNG phải mô phỏng cơ học thiên thể).
// Kích thước, quỹ đạo, tốc độ đều được chọn để dễ nhìn, không theo tỉ lệ thật.
//   r     : bán kính quỹ đạo (tỉ lệ so với chiều rộng sân khấu, tối đa ≈ 0.5)
//   size  : đường kính hành tinh (tỉ lệ so với chiều rộng sân khấu)
//   dur   : thời gian đi hết một vòng quỹ đạo (giây)
//   phase : vị trí ban đầu trên quỹ đạo (0–1)
//   spin  : thời gian tự quay một vòng (giây)
//   hideSm: ẩn ở màn hình nhỏ để giảm số phần tử chuyển động
//   color : màu nền hiển thị ngay khi ảnh bề mặt chưa tải xong
//   img   : ảnh bề mặt WebP nhỏ trong public/textures/planets (nguồn: xem CREDITS.txt cùng thư mục)
//   rotate: true = bề mặt tự quay (chỉ bật cho vài hành tinh lớn để giảm số animation chạy đồng thời)
// ============================================================

export const PLANETS = [
    { id: 'mercury', name: 'Sao Thủy', r: 0.125, size: 0.038, dur: 16, phase: 0.12, spin: 40, color: '#8d8a86', img: '/textures/planets/mercury.webp' },
    { id: 'venus', name: 'Sao Kim', r: 0.172, size: 0.054, dur: 26, phase: 0.62, spin: 60, color: '#d9b36e', img: '/textures/planets/venus.webp' },
    { id: 'earth', name: 'Trái Đất', r: 0.225, size: 0.068, dur: 38, phase: 0.78, spin: 22, color: '#1d5fc2', img: '/textures/planets/earth.webp', rotate: true, glow: 'rgba(96,170,255,0.65)' },
    { id: 'mars', name: 'Sao Hỏa', r: 0.275, size: 0.052, dur: 52, phase: 0.3, spin: 28, color: '#b8502f', img: '/textures/planets/mars.webp' },
    { id: 'jupiter', name: 'Sao Mộc', r: 0.372, size: 0.116, dur: 80, phase: 0.55, spin: 16, color: '#c9a27a', img: '/textures/planets/jupiter.webp', rotate: true },
    { id: 'saturn', name: 'Sao Thổ', r: 0.425, size: 0.094, dur: 104, phase: 0.05, spin: 18, color: '#dcc38a', img: '/textures/planets/saturn.webp', rotate: true, rings: true },
    { id: 'uranus', name: 'Sao Thiên Vương', r: 0.46, size: 0.066, dur: 130, phase: 0.4, spin: 26, color: '#8fdde0', img: '/textures/planets/uranus.webp', glow: 'rgba(150,235,240,0.5)', hideSm: true },
    { id: 'neptune', name: 'Sao Hải Vương', r: 0.492, size: 0.064, dur: 160, phase: 0.85, spin: 24, color: '#2f5fd0', img: '/textures/planets/neptune.webp', glow: 'rgba(90,130,255,0.55)', hideSm: true },
]

// Vành đai tiểu hành tinh (giữa Sao Hỏa và Sao Mộc): vị trí cố định, sinh bằng LCG để không đổi giữa các lần render
export const ASTEROID_R = 0.322
export const ASTEROIDS = (() => {
    let seed = 11
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    return Array.from({ length: 26 }, () => ({
        a: rnd() * 360,
        dr: (rnd() - 0.5) * 0.035,
        s: 0.004 + rnd() * 0.007,
        c: rnd() > 0.5 ? '#b9b2a8' : '#8d857b',
    }))
})()
