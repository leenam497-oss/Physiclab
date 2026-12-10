import {
  useEffect,
  useState,
} from 'react';

import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import {
  Atom,
  Compass,
  Home,
  Info,
  Menu,
  Rocket,
  X,
} from 'lucide-react';
import {
  Link,
  useLocation,
} from 'react-router-dom';

const navLinks = [
    { name: 'Trang Chủ', path: '/', icon: Home },
    { name: 'Khám Phá', path: '/explore', icon: Compass },
    { name: 'Khám Phá 3D', path: '/simulation', icon: Rocket },
    { name: 'Giới Thiệu', path: '/about', icon: Info }
]

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()

    // Thanh tiến độ cuộn trang
    const { scrollYProgress } = useScroll()
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })

    const toggleMenu = () => setIsOpen((o) => !o)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Đóng menu mobile mỗi khi đổi trang (kể cả nút Back/Forward)
    useEffect(() => {
        setIsOpen(false)
    }, [location.pathname])

    const isActive = (path) => location.pathname === path

    return (
        <nav className={`sticky top-0 z-50 transition-all duration-300 border-b ${scrolled
            ? 'bg-white/75 backdrop-blur-xl shadow-depth-sm border-slate-200/70'
            : 'bg-white/95 backdrop-blur-md border-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-[var(--nav-h)]">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3 group" aria-label="PhysicsLab - Trang chủ">
                        <div className="relative">
                            <div className="absolute inset-0 bg-primary-600 rounded-xl blur-md opacity-30 group-hover:opacity-60 transition-opacity"></div>
                            <div className="relative bg-gradient-to-br from-primary-600 to-blue-600 p-2 md:p-2.5 rounded-xl transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                                <Atom className="w-5 h-5 md:w-6 md:h-6 text-white" />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl md:text-2xl font-extrabold bg-gradient-to-r from-primary-600 to-blue-600 bg-clip-text text-transparent leading-tight">
                                PhysicsLab
                            </span>
                            <span className="text-[11px] md:text-xs text-gray-500 font-medium -mt-0.5 md:-mt-1">
                                3D Physics Lab
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
                        {navLinks.map((link) => {
                            const active = isActive(link.path)
                            const Icon = link.icon
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    aria-current={active ? 'page' : undefined}
                                    className={`group relative flex items-center gap-2 px-4 lg:px-5 py-2.5 rounded-xl font-semibold transition-colors duration-300 ${active
                                        ? 'text-white'
                                        : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                                        }`}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="nav-active-pill"
                                            className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary-600 to-blue-600 shadow-glow-primary"
                                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                        />
                                    )}
                                    <span className={`relative z-10 transition-transform duration-300 ${active ? '' : 'group-hover:rotate-12 group-hover:scale-110'}`}>
                                        <Icon className="w-4 h-4" />
                                    </span>
                                    <span className="relative z-10">{link.name}</span>
                                </Link>
                            )
                        })}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={toggleMenu}
                        aria-label={isOpen ? 'Đóng menu' : 'Mở menu'}
                        aria-expanded={isOpen}
                        className="md:hidden relative w-11 h-11 flex items-center justify-center rounded-xl text-gray-700 hover:text-primary-600 hover:bg-primary-50 active:scale-95 transition-all duration-300"
                    >
                        <div className="relative w-6 h-6">
                            <Menu className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${isOpen ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
                                }`} />
                            <X className={`w-6 h-6 absolute inset-0 transition-all duration-300 ${isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'
                                }`} />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        key="mobile-menu"
                        className="md:hidden overflow-hidden"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="bg-gradient-to-b from-slate-50 to-white border-t border-slate-200 px-4 py-3 space-y-1.5">
                            {navLinks.map((link, index) => {
                                const active = isActive(link.path)
                                const Icon = link.icon
                                return (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: -12 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.05 * index, duration: 0.25 }}
                                    >
                                        <Link
                                            to={link.path}
                                            aria-current={active ? 'page' : undefined}
                                            className={`flex items-center gap-3 px-4 min-h-[48px] rounded-xl font-semibold transition-all duration-300 active:scale-[0.98] ${active
                                                ? 'text-white bg-gradient-to-r from-primary-600 to-blue-600 shadow-glow-primary'
                                                : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                                                }`}
                                        >
                                            <Icon className="w-5 h-5" />
                                            <span>{link.name}</span>
                                        </Link>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Thanh tiến độ cuộn (gradient thương hiệu) */}
            <motion.div
                aria-hidden
                className="absolute left-0 bottom-0 h-0.5 w-full origin-left bg-brand-gradient"
                style={{ scaleX: progress, opacity: scrolled ? 1 : 0 }}
            />
        </nav>
    )
}

export default Navbar
