import Orbit from './Orbit'
import { ASTEROID_R, ASTEROIDS } from './planetData'

// Vành đai tiểu hành tinh: các chấm nhỏ xoay rất chậm quanh Mặt Trời (ẩn ở màn hình nhỏ).
const AsteroidBelt = () => (
    <div className="sls-belt sls-hide-sm">
        <Orbit r={ASTEROID_R} className="sls-orbit--belt">
            <div className="sls-belt-spin">
                {ASTEROIDS.map((a, i) => (
                    <span
                        key={i}
                        className="sls-rock"
                        style={{ '--a': `${a.a}deg`, '--dr': a.dr, '--rs': a.s, background: a.c }}
                    />
                ))}
            </div>
        </Orbit>
    </div>
)

export default AsteroidBelt
