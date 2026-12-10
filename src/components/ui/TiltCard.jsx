import { useRef } from 'react';

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

/**
 * Thẻ nghiêng 3D theo con trỏ chuột + vệt sáng bám theo.
 * KHÔNG dùng bao quanh <iframe> mô phỏng (transform làm lệch con trỏ).
 */
const TiltCard = ({ children, className = '', max = 8, glow = 'rgba(34,197,94,0.18)' }) => {
    const ref = useRef(null)
    const reduce = useReducedMotion()
    const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
    const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 })
    const mx = useMotionValue(50)
    const my = useMotionValue(50)
    const spotlight = useMotionTemplate`radial-gradient(260px circle at ${mx}% ${my}%, ${glow}, transparent 70%)`

    const onMove = (e) => {
        if (reduce || e.pointerType === 'touch') return
        const r = ref.current.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        ry.set((px - 0.5) * 2 * max)
        rx.set(-(py - 0.5) * 2 * max)
        mx.set(px * 100)
        my.set(py * 100)
    }
    const onLeave = () => {
        rx.set(0)
        ry.set(0)
    }

    return (
        <div style={{ perspective: 900 }} className="h-full">
            <motion.div
                ref={ref}
                onPointerMove={onMove}
                onPointerLeave={onLeave}
                style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
                className={`group relative h-full ${className}`}
            >
                <motion.div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: spotlight }}
                />
                {children}
            </motion.div>
        </div>
    )
}

export default TiltCard
