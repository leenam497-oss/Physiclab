import './SolarSystemHero.css'

import { useEffect, useState } from 'react'

import AsteroidBelt from './AsteroidBelt'
import Orbit from './Orbit'
import { PLANETS } from './planetData'
import Planet from './Planet'
import Sun from './Sun'

// Hệ Mặt Trời minh họa 2.5D bằng HTML/CSS/SVG (không WebGL, không canvas).
// Mặt phẳng quỹ đạo nghiêng bằng CSS perspective; mỗi hành tinh là thành phần riêng, chuyển động độc lập
// bằng transform. Không phản ánh chính xác kích thước/quỹ đạo thật.
// Ảnh bề mặt hành tinh (WebP nhỏ) được nạp sau khi trình duyệt rảnh: Hero luôn hiển thị ngay.
const SolarSystemHero = () => {
    const [ready, setReady] = useState(false)
    useEffect(() => {
        const go = () => setReady(true)
        if ('requestIdleCallback' in window) {
            const id = window.requestIdleCallback(go, { timeout: 1500 })
            return () => window.cancelIdleCallback(id)
        }
        const t = setTimeout(go, 400)
        return () => clearTimeout(t)
    }, [])

    return (
        <div className="sls-stage" role="img" aria-label="Mô hình minh họa Hệ Mặt Trời">
            <div className="sls-plane">
                {PLANETS.map((p) => (
                    <Orbit key={p.id} r={p.r} className={p.hideSm ? 'sls-hide-sm' : ''}>
                        <Planet p={p} ready={ready} />
                    </Orbit>
                ))}
                <AsteroidBelt />
                <Sun />
            </div>
        </div>
    )
}

export default SolarSystemHero
