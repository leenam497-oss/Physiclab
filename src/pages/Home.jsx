import { useRef } from 'react';

import {
  motion,
  useMotionValue,
  useInView,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Atom,
  BookOpen,
  Bot,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  MessageCircle,
  Monitor,
  Rocket,
  Shield,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import CountUp from '../components/ui/CountUp';
import Reveal from '../components/ui/Reveal';
import StarField from '../components/ui/StarField';
import TiltCard from '../components/ui/TiltCard';
import useLiteMode from '../components/ui/useLiteMode';
import { GRADES } from '../data/lessons';

// Số liệu thống kê được tính trực tiếp từ dữ liệu bài học thực tế của dự án
const buildStats = () => {
    const allLessons = GRADES.flatMap((g) => g.lessons)
    const chapters = new Set()
    GRADES.forEach((g) => g.lessons.forEach((l) => {
        const m = /^Chương\s+\d+/.exec(l.description || '')
        if (m) chapters.add(`${g.id}:${m[0]}`)
    }))
    return [
        { number: GRADES.filter((g) => g.lessons.length > 0).length, label: 'Khối lớp có bài', icon: <GraduationCap className="w-6 h-6" /> },
        { number: allLessons.length, label: 'Bài mô phỏng', icon: <Rocket className="w-6 h-6" /> },
        { number: chapters.size, label: 'Chương học', icon: <BookOpen className="w-6 h-6" /> },
    ].filter((s) => s.number > 0)
}

/**
 * Nguyên tử 3D thuần CSS (decorative). Mọi kích thước tính theo % nên co giãn theo khung.
 * - Quỹ đạo: 3 mặt phẳng nghiêng khác bán kính, xoay chậm quanh trục dọc, electron chạy theo từng vòng.
 * - Nhân: ánh sáng khối (điểm sáng, vùng tối ở mép, viền sáng) + bề mặt xoay chậm.
 */
const ORBITS = [
    { inset: '0%', tilt: 0, color: 'rgba(255,255,255,0.55)', dot: '#ffffff', glow: 'rgba(255,255,255,0.65)', dur: 11 },
    { inset: '9%', tilt: 60, color: 'rgba(187,247,208,0.55)', dot: '#bbf7d0', glow: 'rgba(134,239,172,0.7)', dur: 15 },
    { inset: '18%', tilt: 120, color: 'rgba(233,213,255,0.55)', dot: '#e9d5ff', glow: 'rgba(192,132,252,0.7)', dur: 19 },
]

const AtomOrbit = () => (
    <div aria-hidden className="relative" style={{ width: 'clamp(300px, 27vw, 390px)', aspectRatio: '1', perspective: 1100 }}>
        {/* Quầng sáng nền */}
        <div className="absolute inset-[14%] rounded-full bg-primary-300/20 blur-3xl" />
        <div className="absolute inset-[30%] rounded-full bg-secondary-400/20 blur-3xl" />

        <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(16deg) rotateZ(-14deg)' }}>
            <div className="absolute inset-0 animate-orbit-sway" style={{ transformStyle: 'preserve-3d' }}>
                {ORBITS.map((o) => (
                    <div
                        key={o.tilt}
                        className="absolute"
                        style={{ inset: o.inset, transformStyle: 'preserve-3d', transform: `rotateZ(${o.tilt}deg) rotateX(62deg)` }}
                    >
                        <div
                            className="absolute inset-0 rounded-full animate-spin"
                            style={{
                                animationDuration: `${o.dur}s`,
                                border: `1.5px solid ${o.color}`,
                                boxShadow: '0 0 22px rgba(255,255,255,0.14), inset 0 0 22px rgba(255,255,255,0.08)',
                            }}
                        >
                            <span
                                className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full"
                                style={{ background: o.dot, boxShadow: `0 0 12px 3px ${o.glow}` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Nhân */}
        <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden"
            style={{
                width: 'clamp(130px, 9.7vw, 160px)',
                aspectRatio: '1',
                background: 'radial-gradient(circle at 34% 30%, #ffffff 0, #d9fbe3 10%, #4ade80 38%, #16a34a 60%, #1d4ed8 100%)',
                boxShadow: '0 0 60px 14px rgba(74,222,128,0.30), 0 0 130px 32px rgba(59,130,246,0.18)',
            }}
        >
            {/* Bề mặt xoay chậm */}
            <div
                className="absolute -inset-1/2 animate-spin opacity-60"
                style={{
                    animationDuration: '70s',
                    background: 'conic-gradient(from 0deg, rgba(255,255,255,0) 0deg, rgba(255,255,255,0.22) 45deg, rgba(255,255,255,0) 95deg, rgba(29,78,216,0.28) 200deg, rgba(255,255,255,0) 270deg, rgba(255,255,255,0.12) 320deg, rgba(255,255,255,0) 360deg)',
                }}
            />
            {/* Vùng tối ở mép (tạo độ cong khối cầu) */}
            <div className="absolute inset-0 rounded-full"
                style={{ background: 'radial-gradient(circle at 34% 30%, transparent 0, transparent 34%, rgba(8,14,25,0.38) 78%, rgba(8,14,25,0.62) 100%)' }} />
            {/* Điểm phản chiếu */}
            <div className="absolute rounded-full bg-white/75 blur-[2px]" style={{ left: '22%', top: '16%', width: '22%', height: '13%', transform: 'rotate(-28deg)' }} />
        </div>
    </div>
)

const Home = () => {
    const reduce = useReducedMotion()
    const lite = useLiteMode()
    const heroRef = useRef(null)
    const heroInView = useInView(heroRef, { margin: '120px' })

    // Parallax theo chuột cho các lớp nền hero
    const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
    const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 })
    const farX = useTransform(mx, (v) => v * -18)
    const farY = useTransform(my, (v) => v * -18)
    const nearX = useTransform(mx, (v) => v * 34)
    const nearY = useTransform(my, (v) => v * 34)

    const onHeroMove = (e) => {
        if (lite || e.pointerType === 'touch') return
        const r = heroRef.current.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width - 0.5)
        my.set((e.clientY - r.top) / r.height - 0.5)
    }

    const features = [
        {
            icon: <Rocket className="w-12 h-12 text-primary-600" />,
            title: 'Mô Phỏng Vật Lý',
            description: 'Quan sát các hiện tượng nhiệt học, khí lí tưởng và điện từ qua những thí nghiệm ảo có thể thao tác trực tiếp.',
            gradient: 'from-blue-500 to-cyan-500'
        },
        {
            icon: <Atom className="w-12 h-12 text-primary-600" />,
            title: 'Mô Hình 3D',
            description: 'Quan sát cấu trúc Trái Đất và đường sức từ trong không gian ba chiều ở các mô hình 3D.',
            gradient: 'from-purple-500 to-pink-500'
        },
        {
            icon: <FlaskConical className="w-12 h-12 text-primary-600" />,
            title: 'Thực Hành Thí Nghiệm',
            description: 'Các bài như nhiệt dung riêng, nhiệt nóng chảy riêng, định luật Boyle và Charles được mô phỏng trực quan.',
            gradient: 'from-orange-500 to-red-500'
        },
        {
            icon: <MessageCircle className="w-12 h-12 text-primary-600" />,
            title: 'Trợ Lý AI',
            description: 'Đặt câu hỏi ngay trong trang để được giải thích khái niệm vật lí bằng tiếng Việt.',
            gradient: 'from-green-500 to-emerald-500'
        }
    ]

    const benefits = [
        {
            icon: <Shield className="w-8 h-8 text-blue-600" />,
            title: 'An Toàn Khi Thực Hành',
            description: 'Làm các thí nghiệm nhiệt và điện từ mà không cần dụng cụ hay hóa chất, không có rủi ro.'
        },
        {
            icon: <Sparkles className="w-8 h-8 text-purple-600" />,
            title: 'Trực Quan, Tương Tác',
            description: 'Kết quả thay đổi ngay trên màn hình khi bạn điều chỉnh các thông số của thí nghiệm.'
        },
        {
            icon: <Monitor className="w-8 h-8 text-green-600" />,
            title: 'Dùng Ngay Trên Trình Duyệt',
            description: 'Mở trang là thực hành được, không cần cài đặt thêm phần mềm.'
        },
        {
            icon: <BookOpen className="w-8 h-8 text-orange-600" />,
            title: 'Sắp Xếp Theo Chương Trình',
            description: 'Bài học được nhóm theo khối lớp và chương, thuận tiện cho việc học và ôn tập.'
        }
    ]

    const stats = buildStats()

    const steps = [
        {
            step: '01',
            icon: BookOpen,
            title: 'Chọn Bài Học',
            description: 'Lựa chọn bài học và thí nghiệm theo chương trình Vật lí.',
            color: 'from-emerald-500 to-teal-500'
        },
        {
            step: '02',
            icon: FlaskConical,
            title: 'Thực Hành Tương Tác',
            description: 'Điều chỉnh thông số, quan sát hiện tượng và thu thập số liệu.',
            color: 'from-blue-500 to-cyan-500'
        },
        {
            step: '03',
            icon: Bot,
            title: 'Trợ Lý AI Đồng Hành',
            description: 'Giải đáp thắc mắc, hướng dẫn thao tác, phân tích số liệu và giải thích kết quả dựa trên ngữ cảnh bài học.',
            color: 'from-blue-600 to-purple-600',
            highlight: true
        },
        {
            step: '04',
            icon: CheckCircle2,
            title: 'Khám Phá Và Kết Luận',
            description: 'Đối chiếu kết quả với lí thuyết, tự rút ra nhận xét và củng cố kiến thức.',
            color: 'from-purple-500 to-violet-500'
        }
    ]

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section
                ref={heroRef}
                onPointerMove={onHeroMove}
                data-lite={lite}
                className={`relative flex flex-col justify-center bg-gradient-to-br from-blue-600 via-primary-600 to-purple-700 min-h-[clamp(520px,41vw,580px)] pt-[clamp(2.5rem,4vw,4rem)] pb-[clamp(6.5rem,7vw,7.5rem)] px-4 overflow-hidden ${heroInView ? '' : 'hero-paused'}`}
            >
                {/* Lớp nền: sàn lưới phối cảnh */}
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 overflow-hidden pointer-events-none" style={{ perspective: 520 }}>
                    <div
                        className="absolute -inset-x-1/2 bottom-0 h-[220%] origin-bottom animate-grid-flow"
                        style={{
                            transform: 'rotateX(64deg)',
                            backgroundImage:
                                'linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)',
                            backgroundSize: '64px 64px',
                            maskImage: 'linear-gradient(to top, black 5%, transparent 70%)',
                            WebkitMaskImage: 'linear-gradient(to top, black 5%, transparent 70%)',
                        }}
                    />
                </div>

                {/* Lớp nền: quầng sáng (parallax xa/gần) */}
                <motion.div aria-hidden style={{ x: farX, y: farY }} className="absolute inset-0 pointer-events-none">
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-white opacity-15 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-300 opacity-20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute top-1/3 left-1/3 w-72 h-72 bg-accent-400 opacity-20 rounded-full blur-3xl"></div>
                </motion.div>

                {/* Hạt sáng và sao băng (tắt ở chế độ giảm hiệu ứng) */}
                {!lite && (
                    <motion.div aria-hidden style={{ x: farX, y: farY }} className="absolute inset-0 pointer-events-none">
                        <StarField />
                    </motion.div>
                )}

                {/* Nguyên tử 3D (chỉ màn hình rộng) */}
                <motion.div aria-hidden style={{ x: nearX, y: nearY }} className="hidden min-[1360px]:block absolute right-[3%] top-1/2 -translate-y-1/2 opacity-95 pointer-events-none">
                    <AtomOrbit />
                </motion.div>

                {/* Thẻ kính nổi (decor) */}
                <motion.div aria-hidden style={{ x: nearX, y: nearY }} className="hidden lg:block absolute left-[7%] top-[27%] pointer-events-none">
                    <div className="animate-drift-a bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-3 text-white/60">
                        <Atom className="w-6 h-6" />
                    </div>
                </motion.div>
                <motion.div aria-hidden style={{ x: nearX, y: nearY }} className="hidden lg:block absolute left-[13%] top-[58%] pointer-events-none">
                    <div className="animate-drift-b bg-white/10 backdrop-blur-sm border border-white/15 rounded-xl p-2.5 text-white/55">
                        <Zap className="w-5 h-5" />
                    </div>
                </motion.div>

                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <motion.div
                        initial={reduce ? false : { opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/25 px-3.5 py-1.5 rounded-full text-white mb-[clamp(0.875rem,1.4vw,1.25rem)] shadow-depth-sm"
                    >
                        <Sparkles className="w-4 h-4" />
                        <span className="text-[clamp(0.75rem,0.7rem+0.1vw,0.8125rem)] font-semibold">Phòng thí nghiệm vật lí ảo trên trình duyệt</span>
                    </motion.div>

                    <motion.h1
                        initial={reduce ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[clamp(2rem,0.8rem+3.2vw,3.75rem)] font-extrabold text-white mb-[clamp(0.75rem,1.2vw,1.125rem)] leading-[1.12] tracking-tight drop-shadow-[0_4px_24px_rgba(8,14,25,0.35)]"
                    >
                        Khám Phá Vũ Trụ
                        <br />
                        <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                            Vật Lý 3D
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={reduce ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[clamp(1rem,0.9rem+0.35vw,1.15rem)] text-blue-50 mb-[clamp(1.25rem,2vw,1.75rem)] max-w-[38rem] mx-auto leading-relaxed"
                    >
                        Trải nghiệm các hiện tượng vật lý kỳ thú trong môi trường mô phỏng 3D chân thực.
                        Học Vật lý qua khám phá một cách hiệu quả nhất!
                    </motion.p>

                    <motion.div
                        initial={reduce ? false : { opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
                    >
                        <Link
                            to="/explore"
                            className="group relative inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-6 sm:px-8 min-h-[48px] md:min-h-[52px] text-[0.9375rem] rounded-xl shadow-depth-lg hover:shadow-[0_0_40px_6px_rgba(255,255,255,0.35)] transition-all duration-300 hover:-translate-y-1 active:translate-y-0 active:scale-[0.98]"
                        >
                            <Rocket className="w-6 h-6 group-hover:rotate-12 group-hover:-translate-y-0.5 transition-transform" />
                            Bắt Đầu Khám Phá
                        </Link>
                        <Link
                            to="/about"
                            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white font-semibold px-6 sm:px-8 min-h-[48px] md:min-h-[52px] text-[0.9375rem] rounded-xl border-2 border-white/30 hover:bg-white/20 hover:-translate-y-1 active:translate-y-0 active:scale-[0.98] transition-all duration-300"
                        >
                            Tìm Hiểu Thêm
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section: số liệu thật từ dữ liệu bài học, thẻ nổi chồng lên hero */}
            {stats.length > 0 && (
                <section className="relative z-20 px-4 -mt-16 md:-mt-20">
                    <Reveal>
                        <div className={`relative w-full max-w-[840px] mx-auto bg-white rounded-3xl border border-white ring-1 ring-slate-900/5 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_24px_48px_-16px_rgba(15,23,42,0.28),0_10px_20px_-10px_rgba(15,23,42,0.14)] hover:-translate-y-1 hover:shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_34px_64px_-16px_rgba(15,23,42,0.34),0_14px_26px_-10px_rgba(15,23,42,0.16)] transition-all duration-500 grid gap-2 md:gap-0 divide-x divide-slate-100 p-5 md:p-8 ${stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2 md:grid-cols-4'}`}>
                            <span aria-hidden className="pointer-events-none absolute inset-x-10 top-0 h-[3px] rounded-b-full bg-brand-gradient opacity-80" />
                            {stats.map((stat) => (
                                <div key={stat.label} className="text-center group">
                                    <div className="flex justify-center mb-2 text-primary-600 group-hover:scale-110 group-hover:-translate-y-0.5 transition-transform duration-300">
                                        {stat.icon}
                                    </div>
                                    <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold gradient-text mb-1">
                                        <CountUp to={stat.number} />
                                    </div>
                                    <div className="text-gray-600 text-sm md:text-base font-medium">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </section>
            )}

            {/* Features Section */}
            <section className="bg-gradient-to-b from-slate-50 to-white py-20 md:py-28 px-4">
                <div className="max-w-7xl mx-auto">
                    <Reveal className="text-center mb-14 md:mb-16">
                        <h2 className="section-title mb-4">
                            Tại Sao Chọn PhysicsLab?
                        </h2>
                        <p className="section-subtitle max-w-2xl mx-auto">
                            Thí nghiệm vật lí tương tác, sắp xếp theo chương trình và dùng được ngay trên trình duyệt
                        </p>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {features.map((feature, index) => (
                            <Reveal key={index} delay={index * 0.08} className="h-full">
                                <TiltCard className="rounded-2xl">
                                    <div
                                        className="card-3d group h-full p-8 overflow-visible transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-primary-200 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_10px_28px_-10px_rgba(15,23,42,0.14)] hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_28px_52px_-14px_rgba(22,163,74,0.26),0_12px_24px_-10px_rgba(15,23,42,0.14)]"
                                        style={{ transformStyle: 'preserve-3d' }}
                                    >
                                        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-[0.06] transition-opacity duration-500`}></div>

                                        <div className="relative" style={{ transformStyle: 'preserve-3d' }}>
                                            <div className="flex justify-center mb-6" style={{ transform: 'translateZ(36px)' }}>
                                                <div className="relative p-4 rounded-2xl bg-gradient-to-br from-white via-primary-50 to-primary-100 ring-1 ring-primary-200/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_10px_20px_-8px_rgba(22,163,74,0.35),0_2px_4px_rgba(15,23,42,0.06)] transition-all duration-500 ease-out group-hover:scale-110 group-hover:-rotate-3 group-hover:-translate-y-1 group-hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_20px_30px_-8px_rgba(22,163,74,0.5),0_4px_8px_rgba(15,23,42,0.08)]">
                                                    <span className="block transition-transform duration-500 group-hover:scale-105">{feature.icon}</span>
                                                    <span aria-hidden className="absolute inset-x-3 -bottom-2 h-3 rounded-full bg-primary-500/20 blur-md transition-all duration-500 group-hover:bg-primary-500/35 group-hover:-bottom-3" />
                                                </div>
                                            </div>
                                            <h3
                                                className="text-2xl font-bold text-gray-900 mb-4 text-center group-hover:text-primary-600 transition-colors"
                                                style={{ transform: 'translateZ(22px)' }}
                                            >
                                                {feature.title}
                                            </h3>
                                            <p className="text-gray-600 text-center leading-relaxed" style={{ transform: 'translateZ(10px)' }}>
                                                {feature.description}
                                            </p>
                                        </div>
                                    </div>
                                </TiltCard>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="bg-gradient-to-br from-primary-50 via-blue-50 to-purple-50 py-20 md:py-28 px-4">
                <div className="max-w-7xl mx-auto">
                    <Reveal className="text-center mb-14 md:mb-16">
                        <h2 className="section-title mb-4">
                            Lợi Ích Vượt Trội
                        </h2>
                        <p className="section-subtitle">
                            Những điều làm nên sự khác biệt của PhysicsLab
                        </p>
                    </Reveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                        {benefits.map((benefit, index) => (
                            <Reveal key={index} delay={(index % 2) * 0.08} className="h-full">
                                <div className="card-3d h-full flex gap-5 md:gap-6 p-6 md:p-8 group hover:-translate-y-1 hover:border-primary-200 transition-all duration-300">
                                    <div className="flex-shrink-0">
                                        <div className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl shadow-depth-sm group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300">
                                            {benefit.icon}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                                            {benefit.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed">
                                            {benefit.description}
                                        </p>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="bg-white py-20 md:py-28 px-4">
                <div className="max-w-7xl mx-auto">
                    <Reveal className="text-center mb-14 md:mb-16">
                        <h2 className="section-title mb-4">
                            Trải Nghiệm Học Tập Cùng PhysicsLab
                        </h2>
                        <p className="section-subtitle">
                            Bốn bước từ chọn bài đến rút ra kết luận
                        </p>
                    </Reveal>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {steps.map((item, index) => {
                            const Icon = item.icon
                            return (
                                <Reveal key={index} delay={index * 0.1} className="h-full">
                                    <div className={`relative h-full group flex flex-col items-center text-center p-6 lg:p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${item.highlight ? 'bg-gradient-to-b from-blue-50/70 via-white to-purple-50/70 border-blue-200 shadow-depth hover:shadow-depth-lg' : 'bg-white border-gray-200 shadow-depth-sm hover:shadow-depth hover:border-primary-200'}`}>
                                        {item.highlight && (
                                            <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-0.5 text-xs font-bold text-white shadow-depth-sm">
                                                <Sparkles className="w-3 h-3" aria-hidden /> AI
                                            </span>
                                        )}
                                        <div className="relative mb-5">
                                            <div className={`flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${item.color} text-white shadow-depth ring-4 ring-white group-hover:scale-110 group-hover:shadow-depth-lg transition-all duration-300`}>
                                                <Icon className="w-9 h-9" aria-hidden />
                                            </div>
                                            <span className="absolute -bottom-1 -right-2 min-w-[2rem] h-8 px-1.5 inline-flex items-center justify-center rounded-full bg-white text-sm font-bold text-navy-700 border border-gray-200 shadow-depth-sm">
                                                {item.step}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold text-navy-700 mb-3 min-h-[3.5rem] flex items-center">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-600 leading-relaxed text-[0.95rem]">
                                            {item.description}
                                        </p>
                                    </div>
                                </Reveal>
                            )
                        })}
                    </div>

                    <Reveal delay={0.2} className="mt-12 md:mt-14">
                        <div className="mx-auto max-w-3xl flex items-start sm:items-center gap-3 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-purple-50 px-5 py-4 text-left shadow-depth-sm">
                            <span className="flex-shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white">
                                <Bot className="w-5 h-5" aria-hidden />
                            </span>
                            <p className="text-gray-700 leading-relaxed">
                                Không chỉ quan sát thí nghiệm, bạn còn có Trợ lý AI đồng hành để giải đáp, hướng dẫn và hỗ trợ khám phá kiến thức Vật lí.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* CTA Section */}

            <section className="relative bg-gradient-to-r from-primary-600 via-blue-600 to-purple-600 py-20 md:py-28 px-4 overflow-hidden">
                <div aria-hidden className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
                </div>

                <Reveal className="max-w-5xl mx-auto text-center relative z-10">
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                        Sẵn Sàng Khám Phá Vật Lý?
                    </h2>
                    <p className="text-lg md:text-2xl text-blue-50 mb-10 max-w-3xl mx-auto">
                        Chọn một bài trong thư viện thí nghiệm Vật lí 12 và bắt đầu thực hành ngay trên trình duyệt của bạn.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                        <Link
                            to="/explore"
                            className="group inline-flex items-center gap-2 bg-white text-primary-700 font-bold px-8 sm:px-10 py-4 sm:py-5 rounded-xl shadow-depth-lg hover:shadow-[0_0_40px_6px_rgba(255,255,255,0.35)] transition-all duration-300 hover:-translate-y-1 active:translate-y-0 active:scale-[0.98]"
                        >
                            <Rocket className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                            Khám Phá Ngay
                        </Link>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 text-white/90">
                        {[
                            'Chạy ngay trên trình duyệt',
                            'Không cần cài đặt',
                            'Có trợ lý AI hỗ trợ'
                        ].map((item, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <CheckCircle2 className="w-5 h-5 text-green-300" />
                                <span className="font-medium">{item}</span>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </section>
        </div>
    )
}

export default Home
