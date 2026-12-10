// Quỹ đạo: đường elip mảnh phát sáng nhẹ (SVG), nằm trong mặt phẳng nghiêng của sân khấu.
const Orbit = ({ r, children, className = '', style }) => (
    <div className={`sls-orbit ${className}`} style={{ '--r': r, ...style }}>
        <svg className="sls-ring" viewBox="0 0 100 100" aria-hidden focusable="false">
            <circle cx="50" cy="50" r="49.6" fill="none" stroke="rgba(120,190,255,0.14)" strokeWidth="1.4" />
            <circle cx="50" cy="50" r="49.6" fill="none" stroke="rgba(190,225,255,0.42)" strokeWidth="0.32" />
        </svg>
        {children}
    </div>
)

export default Orbit
