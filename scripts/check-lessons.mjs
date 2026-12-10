// Kiểm tra mỗi bài trong src/data/lessons/*.js có file mô phỏng thật trong public/.
// Chạy: npm run check:lessons
import { readFileSync, readdirSync, existsSync } from 'node:fs'

const dir = 'src/data/lessons'
let bad = 0, total = 0
for (const f of readdirSync(dir).filter((n) => /^grade\d+\.js$/.test(n))) {
    const src = readFileSync(`${dir}/${f}`, 'utf8').split('\n').filter((l) => !l.trim().startsWith('//')).join('\n')
    for (const m of src.matchAll(/iframeUrl:\s*'([^']+)'/g)) {
        total++
        if (!existsSync(`public${m[1]}`)) { bad++; console.error(`THIẾU: ${f} -> ${m[1]}`) }
    }
}
console.log(`${total} bài, ${bad} đường dẫn không tồn tại`)
process.exit(bad ? 1 : 0)
