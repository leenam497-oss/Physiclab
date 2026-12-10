import { useEffect, useState } from 'react';

import { useReducedMotion } from 'framer-motion';

/**
 * true khi nên giảm hiệu ứng: người dùng bật "giảm chuyển động",
 * bật tiết kiệm dữ liệu, hoặc thiết bị yếu (<=2 nhân CPU hoặc <=2GB RAM).
 */
const useLiteMode = () => {
    const reduce = useReducedMotion()
    const [weak, setWeak] = useState(false)

    useEffect(() => {
        const n = navigator
        const cores = n.hardwareConcurrency || 8
        const mem = n.deviceMemory || 8
        setWeak(cores <= 2 || mem <= 2 || !!n.connection?.saveData)
    }, [])

    return !!reduce || weak
}

export default useLiteMode
