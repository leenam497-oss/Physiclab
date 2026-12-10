// Hạt sáng + sao băng cho Hero. Vị trí cố định (sinh bằng LCG) nên không nhấp nháy khi render lại.
const STARS = (() => {
    let seed = 7
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    return Array.from({ length: 30 }, (_, i) => ({
        x: rnd() * 100,
        y: rnd() * 90,
        size: 1 + rnd() * 2.4,
        delay: rnd() * 8,
        dur: 3 + rnd() * 5,
        warm: i % 5 === 0,
    }))
})()

const StarField = () => (
    <div aria-hidden className="absolute inset-0 pointer-events-none">
        {STARS.map((s, i) => (
            <span
                key={i}
                className={`absolute rounded-full animate-twinkle ${i > 13 ? 'hidden md:block' : ''}`}
                style={{
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    width: s.size,
                    height: s.size,
                    background: s.warm ? '#fde68a' : '#ffffff',
                    boxShadow: `0 0 ${s.size * 3}px ${s.size * 0.7}px ${s.warm ? 'rgba(253,230,138,0.5)' : 'rgba(255,255,255,0.45)'}`,
                    animationDuration: `${s.dur}s`,
                    animationDelay: `-${s.delay}s`,
                }}
            />
        ))}
        <span className="hidden md:block absolute left-[18%] top-[12%] w-24 h-px animate-shoot"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9))', animationDuration: '11s', animationDelay: '-3s' }} />
        <span className="hidden md:block absolute left-[55%] top-[6%] w-20 h-px animate-shoot"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(253,230,138,0.9))', animationDuration: '14s', animationDelay: '-9s' }} />
    </div>
)

export default StarField
