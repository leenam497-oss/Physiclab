// Mặt Trời: khối cầu phát sáng, bề mặt chuyển động nhẹ, quầng sáng "thở" chậm.
const Sun = () => (
    <div className="sls-slot sls-sun-slot">
        <div className="sls-sun">
            <span className="sls-sun-glow sls-sun-glow--wide" />
            <span className="sls-sun-glow" />
            <span className="sls-sphere sls-sun-body">
                <span className="sls-sun-surface" />
                <span className="sls-shade sls-shade--sun" />
            </span>
        </div>
    </div>
)

export default Sun
