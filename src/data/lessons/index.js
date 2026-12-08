// Gom dữ liệu 3 khối lớp. Thứ tự trong GRADES = thứ tự hiển thị trên sidebar.
import grade10 from './grade10'
import grade11 from './grade11'
import grade12 from './grade12'

export const GRADES = [
    { id: 'grade12', label: 'Vật lí lớp 12', short: '12', lessons: grade12 },
    { id: 'grade11', label: 'Vật lí lớp 11', short: '11', lessons: grade11 },
    { id: 'grade10', label: 'Vật lí lớp 10', short: '10', lessons: grade10 },
]
