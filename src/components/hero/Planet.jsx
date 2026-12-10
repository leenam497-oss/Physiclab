// Một hành tinh: cánh tay quay quanh Mặt Trời + "biển hiệu" quay ngược lại để luôn hướng về người xem
// (nên hành tinh luôn là khối cầu, không bị méo theo mặt phẳng quỹ đạo nghiêng).
// Ảnh bề mặt chỉ được gắn khi `ready` (sau khi trang đã hiển thị); trước đó là màu nền + lớp đổ bóng.
const Planet = ({ p, ready }) => (
    <div
        className={`sls-arm ${p.hideSm ? 'sls-hide-sm' : ''}`}
        style={{ '--dur': `${p.dur}s`, '--ph': p.phase, '--size': p.size, '--spin': `${p.spin}s` }}
    >
        <div className="sls-slot">
            <div className="sls-bb" role="img" aria-label={p.name}>
                {p.rings && <span className="sls-saturn-ring sls-saturn-ring--back" />}
                <span className="sls-sphere" style={{ backgroundColor: p.color, ...(p.glow ? { boxShadow: `0 0 calc(var(--s) * 0.012) calc(var(--s) * 0.002) ${p.glow}` } : null) }}>
                    <span
                        className={`sls-tex ${p.rotate ? 'sls-tex--spin' : ''} ${ready ? 'is-ready' : ''}`}
                        style={ready ? { backgroundImage: `url(${p.img})`, left: p.rotate ? 0 : `-${Math.round(p.phase * 150)}%`, animationDelay: p.rotate ? `-${(p.phase * p.spin).toFixed(1)}s` : undefined } : undefined}
                    />
                    <span className="sls-shade" />
                </span>
                {p.rings && <span className="sls-saturn-ring sls-saturn-ring--front" />}
            </div>
        </div>
    </div>
)

export default Planet
