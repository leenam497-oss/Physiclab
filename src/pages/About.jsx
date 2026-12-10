import { useRef } from 'react';

import { motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Code,
  Flag,
  Globe,
  GraduationCap,
  Heart,
  Lightbulb,
  Rocket,
  Sparkles,
  Sprout,
  Target,
  Users,
  Wrench,
  Atom as AtomIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';

import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import useLiteMode from '../components/ui/useLiteMode';

/* ------------------------------ Dữ liệu nội dung ------------------------------ */

// Ba giá trị chính (màu theo tông thương hiệu)
const VALUES = [
    {
        icon: Target,
        title: 'Sứ Mệnh',
        description: 'Giúp việc học Vật lí trở nên dễ hiểu và thú vị hơn thông qua công nghệ mô phỏng tương tác.',
        tone: 'bg-primary-50 text-primary-600 ring-primary-100',
        bar: 'from-primary-500 to-primary-300',
    },
    {
        icon: Users,
        title: 'Đội Ngũ',
        description: 'Nhóm những người làm giáo dục, Vật lí và công nghệ cùng đam mê đổi mới cách dạy và học Vật lí.',
        tone: 'bg-secondary-50 text-secondary-600 ring-secondary-100',
        bar: 'from-secondary-500 to-secondary-300',
    },
    {
        icon: Lightbulb,
        title: 'Tầm Nhìn',
        description: 'Hướng tới việc để mọi học sinh đều có thể tiếp cận nội dung Vật lí trực quan và chất lượng.',
        tone: 'bg-accent-50 text-accent-600 ring-accent-100',
        bar: 'from-accent-500 to-accent-300',
    },
]

const CORE_VALUES = [
    { icon: Heart, title: 'Đam Mê Giáo Dục', description: 'Chúng tôi tin rằng giáo dục là chìa khóa để thay đổi thế giới.' },
    { icon: Rocket, title: 'Đổi Mới Sáng Tạo', description: 'Luôn tìm kiếm những cách tiếp cận mới và hiệu quả hơn.' },
    { icon: Globe, title: 'Tiếp Cận Toàn Cầu', description: 'Mong muốn mang nội dung học tập chất lượng đến với nhiều người, ở nhiều nơi.' },
    { icon: Sparkles, title: 'Chất Lượng Cao', description: 'Hướng tới trải nghiệm học tập tốt nhất có thể.' },
]

// Câu chuyện: 3 khối xen kẽ
const STORY = [
    {
        no: '01',
        icon: CheckCircle2,
        label: 'Vấn Đề',
        title: 'Vật lí không chỉ là công thức',
        text: [
            'Nhiều học sinh gặp khó khăn khi hình dung các hiện tượng Vật lí.',
            'Công thức trên trang sách khó cho thấy điều thực sự xảy ra khi thay đổi một đại lượng.',
        ],
        tone: 'from-primary-500 to-primary-700',
    },
    {
        no: '02',
        icon: Rocket,
        label: 'Giải Pháp',
        title: 'Thí nghiệm tương tác ngay trên trình duyệt',
        text: [
            'PhysicsLab cho phép học sinh thực hành thí nghiệm Vật lí an toàn: thay đổi thông số, quan sát kết quả và hiểu sâu hơn các định luật.',
            'Nền tảng kết hợp kiến thức Vật lí theo chương trình với mô phỏng tương tác và các mô hình 3D.',
        ],
        tone: 'from-secondary-500 to-secondary-700',
    },
    {
        no: '03',
        icon: Sprout,
        label: 'Hướng Tới',
        title: 'Tiếp tục mở rộng',
        text: [
            'PhysicsLab vẫn đang được phát triển: bổ sung mô phỏng, hoàn thiện trải nghiệm học tập.',
            'Khu Khám Phá 3D được thiết kế để mở rộng sang các lĩnh vực khoa học khác như thiên văn, địa chất, hóa học và sinh học.',
        ],
        tone: 'from-accent-500 to-accent-700',
    },
]

// Timeline: chỉ 3 mốc theo thực tế phát triển (tháng 9 – tháng 11)
const TIMELINE = [
    {
        month: 'Tháng 9',
        title: 'Khởi Đầu',
        points: [
            'Bắt đầu hình thành ý tưởng PhysicsLab.',
            'Xác định mục tiêu xây dựng nền tảng hỗ trợ dạy và học Vật lí bằng công nghệ mô phỏng.',
            'Bắt đầu xây dựng cấu trúc và định hướng phát triển dự án.',
        ],
        icon: Lightbulb,
    },
    {
        month: 'Tháng 10',
        title: 'Xây Dựng Và Phát Triển',
        points: [
            'Phát triển giao diện và các chức năng chính của website.',
            'Xây dựng, tích hợp các mô phỏng thí nghiệm Vật lí.',
            'Hoàn thiện dần hệ thống thư viện mô phỏng và trải nghiệm người dùng.',
        ],
        icon: Wrench,
    },
    {
        month: 'Tháng 11',
        title: 'Hoàn Thiện Giai Đoạn Đầu',
        points: [
            'Hoàn thiện và tối ưu giao diện website.',
            'Tiếp tục bổ sung, kiểm tra và hoàn thiện các mô phỏng.',
            'Hoàn thiện nền tảng PhysicsLab ở giai đoạn xây dựng ban đầu.',
        ],
        icon: Flag,
        final: true,
    },
]

const TEAM = [
    { role: 'Giáo Dục', icon: GraduationCap, description: 'Các thầy cô và chuyên gia giáo dục Vật lí.', tone: 'text-secondary-600 bg-secondary-50', edge: 'border-secondary-500' },
    { role: 'Công Nghệ', icon: Code, description: 'Những người đam mê đổi mới công nghệ trong giáo dục.', tone: 'text-accent-600 bg-accent-50', edge: 'border-accent-500' },
    { role: 'Vật Lý Học', icon: AtomIcon, description: 'Đảm bảo tính chính xác khoa học.', tone: 'text-primary-600 bg-primary-50', edge: 'border-primary-500' },
]

const JOIN_ROLES = ['Giáo viên Vật lý', 'Lập trình viên', 'Nhà vật lý học', 'Designer']

/* ------------------------------ Thành phần nhỏ ------------------------------ */

const SectionHead = ({ title, subtitle }) => (
    <Reveal className="text-center mb-12 md:mb-16">
        <h2 className="section-title mb-4">{title}</h2>
        <p className="section-subtitle max-w-2xl mx-auto">{subtitle}</p>
    </Reveal>
)

// Họa tiết quỹ đạo nguyên tử cho Hero (CSS thuần, chậm và nhẹ)
const OrbitArt = ({ lite }) => (
    <div className="relative w-[clamp(280px,26vw,400px)] aspect-square" aria-hidden="true">
        <div className="absolute inset-0 rounded-full bg-white/10 blur-3xl" />
        <div className={`absolute inset-0 ${lite ? '' : 'animate-orbit-spin'}`} style={{ transformStyle: 'preserve-3d' }}>
            {[0, 60, 120].map((deg) => (
                <div
                    key={deg}
                    className="absolute inset-[6%] rounded-full border border-white/35"
                    style={{ transform: `rotateZ(${deg}deg) rotateX(68deg)` }}
                >
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_14px_4px_rgba(255,255,255,0.7)]" />
                </div>
            ))}
        </div>
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[26%] aspect-square rounded-full bg-[radial-gradient(circle_at_32%_28%,#ffffff_0%,#86efac_35%,#2563eb_75%,#6d28d9_100%)] shadow-[0_0_50px_10px_rgba(255,255,255,0.35)]" />
    </div>
)

const TimelineRow = ({ item, index, lite }) => {
    const Icon = item.icon
    const right = index % 2 === 1 // md: thẻ nằm bên phải
    return (
        <div className="relative grid grid-cols-[2.5rem_1fr] md:grid-cols-[1fr_5rem_1fr] items-center gap-x-4 md:gap-x-0">
            {/* Điểm đánh dấu */}
            <div className="col-start-1 md:col-start-2 row-start-1 flex justify-center z-10">
                <motion.span
                    initial={lite ? false : { scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: '-20% 0px' }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className={`flex items-center justify-center rounded-full text-white ring-4 ring-white ${item.final
                        ? 'w-12 h-12 md:w-16 md:h-16 bg-brand shadow-glow-primary'
                        : 'w-9 h-9 md:w-12 md:h-12 bg-primary-600 shadow-depth-sm'}`}
                >
                    <Icon className={item.final ? 'w-6 h-6 md:w-7 md:h-7' : 'w-4 h-4 md:w-5 md:h-5'} aria-hidden="true" />
                </motion.span>
            </div>

            {/* Thẻ nội dung xen kẽ hai bên */}
            <motion.div
                initial={lite ? false : { opacity: 0, x: right ? 40 : -40, y: 16 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: '-15% 0px' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`col-start-2 row-start-1 ${right ? 'md:col-start-3 md:pl-10' : 'md:col-start-1 md:pr-10'}`}
            >
                <div
                    className={`rounded-2xl bg-white p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 motion-reduce:hover:translate-y-0 ${item.final
                        ? 'border-2 border-primary-400 shadow-depth-lg'
                        : 'border border-slate-200 shadow-depth hover:shadow-depth-lg'}`}
                >
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className={`text-sm font-bold px-3 py-1 rounded-full ${item.final ? 'bg-brand text-white' : 'bg-primary-50 text-primary-700'}`}>
                            {item.month}
                        </span>
                        {item.final && (
                            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-accent-50 text-accent-700">
                                Mốc kết thúc giai đoạn đầu
                            </span>
                        )}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <ul className="space-y-2">
                        {item.points.map((p) => (
                            <li key={p} className="flex gap-2.5 text-gray-600 leading-relaxed">
                                <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary-500 flex-shrink-0" aria-hidden="true" />
                                <span>{p}</span>
                            </li>
                        ))}
                    </ul>
                    {item.final && (
                        <p className="mt-4 pt-4 border-t border-slate-100 text-sm font-semibold text-gray-800">
                            Cuối tháng 11 – Hoàn thành giai đoạn phát triển ban đầu của PhysicsLab.
                        </p>
                    )}
                </div>
            </motion.div>
        </div>
    )
}

/* ------------------------------ Trang ------------------------------ */

const About = () => {
    const lite = useLiteMode()
    const lineRef = useRef(null)
    const { scrollYProgress } = useScroll({ target: lineRef, offset: ['start 65%', 'end 55%'] })
    const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 })

    return (
        <div className="bg-white">
            {/* A. Hero */}
            <section className="relative overflow-hidden bg-brand-gradient">
                <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                    <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute -bottom-32 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                </div>
                <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-[clamp(3.5rem,7vw,6rem)] grid lg:grid-cols-[1.25fr_1fr] items-center gap-10">
                    <div className="text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-white mb-6">
                            <Sparkles className="w-4 h-4" aria-hidden="true" />
                            <span className="text-sm font-semibold">Về Chúng Tôi</span>
                        </div>
                        <h1 className="text-[clamp(2.5rem,1.4rem+4vw,4.5rem)] font-extrabold text-white leading-[1.08] mb-5">
                            Về PhysicsLab
                        </h1>
                        <p className="text-[clamp(1.0625rem,0.95rem+0.5vw,1.375rem)] text-white/90 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            PhysicsLab là nền tảng hỗ trợ dạy và học Vật lí bằng mô phỏng tương tác ngay trên trình duyệt.
                            Chúng tôi tin rằng học Vật lí nên là một hành trình khám phá trực quan và dễ tiếp cận.
                        </p>
                    </div>
                    <div className="hidden lg:flex justify-center">
                        <OrbitArt lite={lite} />
                    </div>
                </div>
            </section>

            {/* B. Giá trị cốt lõi */}
            <section className="py-[clamp(3.5rem,7vw,6rem)] px-4 sm:px-6">
                <div className="max-w-6xl mx-auto">
                    <SectionHead title="Giá Trị Cốt Lõi" subtitle="Những nguyên tắc định hướng mọi hoạt động của chúng tôi" />

                    <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-8 lg:mb-10">
                        {VALUES.map((v, i) => {
                            const Icon = v.icon
                            return (
                                <Reveal key={v.title} delay={i * 0.08} className="h-full">
                                    <TiltCard className="h-full rounded-2xl">
                                        <div className="relative h-full bg-white rounded-2xl border border-slate-200 shadow-depth p-7 md:p-8 overflow-hidden transition-shadow duration-300 hover:shadow-depth-lg">
                                            <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${v.bar}`} />
                                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ring-1 mb-5 ${v.tone}`}>
                                                <Icon className="w-8 h-8" aria-hidden="true" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{v.title}</h3>
                                            <p className="text-gray-600 text-[1.0625rem] leading-relaxed">{v.description}</p>
                                        </div>
                                    </TiltCard>
                                </Reveal>
                            )
                        })}
                    </div>

                    {/* Bốn giá trị: dạng danh sách ngang gọn, khác kiểu thẻ phía trên */}
                    <Reveal>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 rounded-2xl bg-slate-50 border border-slate-200 divide-y sm:divide-y-0 lg:divide-x divide-slate-200 overflow-hidden">
                            {CORE_VALUES.map((v) => {
                                const Icon = v.icon
                                return (
                                    <div key={v.title} className="p-6 transition-colors duration-300 hover:bg-white">
                                        <Icon className="w-7 h-7 text-primary-600 mb-3" aria-hidden="true" />
                                        <h4 className="text-lg font-bold text-gray-900 mb-1.5">{v.title}</h4>
                                        <p className="text-gray-600 leading-relaxed">{v.description}</p>
                                    </div>
                                )
                            })}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* C. Câu chuyện */}
            <section className="py-[clamp(3.5rem,7vw,6rem)] px-4 sm:px-6 bg-slate-50 border-y border-slate-200/70">
                <div className="max-w-6xl mx-auto">
                    <SectionHead title="Câu Chuyện Của Chúng Tôi" subtitle="Hành trình từ ý tưởng đến hiện thực" />
                    <div className="space-y-8 md:space-y-12">
                        {STORY.map((s, i) => {
                            const Icon = s.icon
                            const flip = i % 2 === 1
                            return (
                                <Reveal key={s.label}>
                                    <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center gap-6 md:gap-12">
                                        <div className={`relative h-48 md:h-60 rounded-3xl bg-gradient-to-br ${s.tone} shadow-depth flex items-center justify-center overflow-hidden ${flip ? 'md:order-2' : ''}`}>
                                            <span className="absolute -right-2 -bottom-6 text-[9rem] md:text-[11rem] font-extrabold leading-none text-white/15 select-none" aria-hidden="true">{s.no}</span>
                                            <Icon className="relative w-16 h-16 text-white drop-shadow" aria-hidden="true" />
                                        </div>
                                        <div className={flip ? 'md:order-1' : ''}>
                                            <p className="text-sm font-bold uppercase tracking-wider text-primary-700 mb-2">{s.label}</p>
                                            <h3 className="text-[clamp(1.5rem,1.2rem+1vw,2rem)] font-bold text-gray-900 mb-4 leading-snug">{s.title}</h3>
                                            <div className="space-y-3">
                                                {s.text.map((t) => (
                                                    <p key={t} className="text-gray-700 text-[1.0625rem] md:text-lg leading-relaxed">{t}</p>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </Reveal>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* D. Hành trình phát triển */}
            <section className="py-[clamp(3.5rem,7vw,6rem)] px-4 sm:px-6">
                <div className="max-w-5xl mx-auto">
                    <SectionHead title="Hành Trình Phát Triển" subtitle="Từ tháng 9 đến hết tháng 11 – giai đoạn xây dựng ban đầu của PhysicsLab" />

                    <div className="relative" ref={lineRef}>
                        {/* Đường nối (nền) + phần đã “đi qua” theo tiến trình cuộn */}
                        <div className="absolute top-4 bottom-4 left-5 md:left-1/2 w-1 -translate-x-1/2 rounded-full bg-slate-200" aria-hidden="true" />
                        <motion.div
                            className="absolute top-4 bottom-4 left-5 md:left-1/2 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-primary-500 via-secondary-500 to-accent-600 origin-top"
                            style={{ scaleY: lite ? 1 : fill }}
                            aria-hidden="true"
                        />
                        <div className="space-y-10 md:space-y-14">
                            {TIMELINE.map((item, i) => (
                                <TimelineRow key={item.month} item={item} index={i} lite={lite} />
                            ))}
                        </div>
                    </div>

                    <Reveal className="mt-12 text-center">
                        <p className="inline-block max-w-2xl text-gray-600 leading-relaxed">
                            Đây là điểm kết thúc của <strong className="text-gray-900">giai đoạn phát triển ban đầu</strong>.
                            PhysicsLab vẫn tiếp tục được mở rộng và hoàn thiện.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* E. Đội ngũ + F. Tham gia */}
            <section className="py-[clamp(3.5rem,7vw,6rem)] px-4 sm:px-6 bg-slate-50 border-t border-slate-200/70">
                <div className="max-w-6xl mx-auto">
                    <SectionHead title="Đội Ngũ Của Chúng Tôi" subtitle="Những người đứng sau PhysicsLab" />

                    <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                        {TEAM.map((m, i) => {
                            const Icon = m.icon
                            return (
                                <Reveal key={m.role} delay={i * 0.08} className="h-full">
                                    <div className={`h-full flex items-start gap-5 bg-white rounded-2xl border border-slate-200 border-l-4 ${m.edge} shadow-depth-sm p-6 md:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-depth motion-reduce:hover:translate-y-0`}>
                                        <span className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center ${m.tone}`}>
                                            <Icon className="w-7 h-7" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 mb-1.5">{m.role}</h3>
                                            <p className="text-gray-600 leading-relaxed">{m.description}</p>
                                        </div>
                                    </div>
                                </Reveal>
                            )
                        })}
                    </div>

                    <Reveal className="mt-14 md:mt-20">
                        <div className="relative overflow-hidden text-center bg-brand-gradient rounded-3xl shadow-depth-lg px-6 py-12 md:py-16">
                            <div className="absolute -top-20 -right-16 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
                            <Users className="relative w-14 h-14 text-white mx-auto mb-5" aria-hidden="true" />
                            <h3 className="relative text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-bold text-white mb-4">Tham Gia Cùng Chúng Tôi</h3>
                            <p className="relative text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] text-white/90 mb-7 max-w-2xl mx-auto leading-relaxed">
                                Chúng tôi luôn tìm kiếm những người tài năng và đam mê giáo dục để cùng xây dựng tương lai của việc học Vật lí.
                            </p>
                            <ul className="relative flex flex-wrap justify-center gap-3 mb-9">
                                {JOIN_ROLES.map((role) => (
                                    <li key={role} className="px-5 py-2.5 bg-white/20 backdrop-blur-sm rounded-full text-white font-semibold border border-white/30">
                                        {role}
                                    </li>
                                ))}
                            </ul>
                            <Link
                                to="/explore"
                                className="relative inline-flex items-center justify-center gap-2 min-h-[52px] px-8 rounded-xl bg-white text-primary-700 font-bold shadow-depth transition-all hover:-translate-y-0.5 hover:shadow-depth-lg motion-reduce:hover:translate-y-0"
                            >
                                Khám phá thư viện thí nghiệm
                                <ArrowRight className="w-5 h-5" aria-hidden="true" />
                            </Link>
                        </div>
                    </Reveal>
                </div>
            </section>

            <p className="bg-white px-4 pb-8 text-center text-xs text-gray-500">
                Ảnh bề mặt hành tinh ở trang chủ: <a className="underline hover:text-primary-700" href="https://www.solarsystemscope.com/textures/" target="_blank" rel="noopener noreferrer">Solar System Scope</a> (CC BY 4.0), dựa trên dữ liệu của NASA.
            </p>
        </div>
    )
}

export default About
