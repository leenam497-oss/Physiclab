import { useEffect, useRef } from 'react';

import {
  animate,
  useInView,
  useReducedMotion,
} from 'framer-motion';

/** Đếm từ 0 đến `to` khi phần tử xuất hiện trên màn hình. */
const CountUp = ({ to, duration = 1.4 }) => {
    const ref = useRef(null)
    const inView = useInView(ref, { once: true })
    const reduce = useReducedMotion()

    useEffect(() => {
        if (!inView || reduce) return
        const controls = animate(0, to, {
            duration,
            ease: 'easeOut',
            onUpdate: (v) => {
                if (ref.current) ref.current.textContent = Math.round(v)
            },
        })
        return () => controls.stop()
    }, [inView, reduce, to, duration])

    return <span ref={ref}>{to}</span>
}

export default CountUp
