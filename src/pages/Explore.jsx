import { useEffect, useRef, useState } from 'react';

import {
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
  GraduationCap,
  LayoutGrid,
  Maximize,
  Minimize,
} from 'lucide-react';

import LessonLibrary from '../components/explore/LessonLibrary';
import MoleculeViewer from '../components/MoleculeViewer';
import { GRADES } from '../data/lessons';
import { lessonContext, setSimState, useChatContext } from '../services/chatContext';
import { hasSimState, sanitizeSimState, SIM_STATE_REQUEST_TYPE } from '../services/simState';

const SIDEBAR_KEY = 'physicslab.explore.sidebarCollapsed'

const Explore = () => {
    // Dữ liệu bài học nằm trong src/data/lessons/ (grade10.js, grade11.js, grade12.js)
    const [selectedExperiment, setSelectedExperiment] = useState(GRADES[0].lessons[0] || null)
    // Nhóm lớp đang mở (mặc định mở lớp 12)
    const [openGrades, setOpenGrades] = useState({ [GRADES[0].id]: true })
    // Lớp trống đang được chọn xem (để hiện thông báo ở vùng chính)
    const [emptyGrade, setEmptyGrade] = useState(null)
    const [fullscreen, setFullscreen] = useState(false)
    // 'library' = lưới thẻ chọn bài; 'viewer' = sidebar + vùng xem thí nghiệm
    const [view, setView] = useState('library')
    const [iframeLoading, setIframeLoading] = useState(true)
    const [collapsed, setCollapsed] = useState(() => {
        try {
            const saved = localStorage.getItem(SIDEBAR_KEY)
            if (saved !== null) return saved === '1'
            return window.innerWidth < 1024 // máy tính bảng: mặc định thu gọn
        } catch {
            return false
        }
    })
    // Tooltip nổi (position: fixed để không bị overflow của sidebar cắt)
    const [tooltip, setTooltip] = useState(null)

    useEffect(() => {
        try {
            localStorage.setItem(SIDEBAR_KEY, collapsed ? '1' : '0')
        } catch {
            /* bỏ qua nếu localStorage không khả dụng */
        }
        setTooltip(null)
    }, [collapsed])

    // Phím Esc để thoát chế độ toàn cảnh
    useEffect(() => {
        if (!fullscreen) return
        const onKey = (e) => { if (e.key === 'Escape') setFullscreen(false) }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [fullscreen])

    const toggleGrade = (grade) => {
        const willOpen = !openGrades[grade.id]
        setOpenGrades((prev) => ({ ...prev, [grade.id]: willOpen }))
        setEmptyGrade(willOpen && grade.lessons.length === 0 ? grade : null)
    }

    // Khi sidebar đang thu gọn: bấm nhóm lớp sẽ mở rộng sidebar và mở nhóm đó
    const onGradeClick = (grade) => {
        if (collapsed) {
            setCollapsed(false)
            setOpenGrades((prev) => ({ ...prev, [grade.id]: true }))
            setEmptyGrade(grade.lessons.length === 0 ? grade : null)
        } else {
            toggleGrade(grade)
        }
    }

    const selectLesson = (lesson) => {
        if (lesson.id !== selectedExperiment?.id) setIframeLoading(true)
        setSelectedExperiment(lesson)
        setEmptyGrade(null)
    }

    const openFromLibrary = (lesson) => {
        selectLesson(lesson)
        // mở nhóm lớp của bài vừa chọn trên sidebar
        const g = GRADES.find((x) => x.lessons.some((l) => l.id === lesson.id))
        if (g) setOpenGrades((prev) => ({ ...prev, [g.id]: true }))
        setView('viewer')
    }

    const showTooltip = (e, experiment) => {
        if (!collapsed) return
        const rect = e.currentTarget.getBoundingClientRect()
        setTooltip({
            top: rect.top + rect.height / 2,
            left: rect.right + 10,
            title: `Bài ${experiment.lessonNumber}: ${(experiment.name || experiment.title)}`,
            description: experiment.description,
        })
    }

    // Báo cho chatbot biết bài đang mở (chỉ khi đang ở chế độ xem bài)
    const openGrade = selectedExperiment && GRADES.find((g) => g.lessons.some((l) => l.id === selectedExperiment.id))
    useChatContext(view === 'viewer' && !emptyGrade ? lessonContext(selectedExperiment, openGrade) : null)

    // Nhận trạng thái sống từ mô phỏng (postMessage) cho chatbot. Chỉ nhận từ đúng iframe đang mở,
    // cùng origin; dữ liệu được làm sạch (services/simState.js). Xóa khi đổi bài hoặc đóng mô phỏng.
    const iframeRef = useRef(null)
    const simLessonId = view === 'viewer' && !emptyGrade ? selectedExperiment?.id : null
    useEffect(() => {
        setSimState(null)
        if (!simLessonId || !hasSimState(simLessonId)) return undefined
        const onMessage = (e) => {
            const win = iframeRef.current?.contentWindow
            if (!win || e.source !== win || e.origin !== window.location.origin) return
            const st = sanitizeSimState(e.data, simLessonId)
            if (st) setSimState(st)
        }
        window.addEventListener('message', onMessage)
        return () => {
            window.removeEventListener('message', onMessage)
            setSimState(null)
        }
    }, [simLessonId])

    const HeaderIcon = selectedExperiment && !emptyGrade ? selectedExperiment.icon : null

    if (view === 'library') {
        return (
            <div className="h-app">
                <LessonLibrary onOpen={openFromLibrary} />
            </div>
        )
    }

    return (
        <div className={`bg-slate-50 flex ${fullscreen ? 'fixed inset-0 z-[60]' : 'h-app'}`}>
            {/* Sidebar - Danh mục bài học theo lớp */}
            <aside
                className={`${fullscreen ? 'hidden' : ''} ${collapsed ? 'w-16' : 'w-[260px]'} flex-shrink-0 bg-white border-r border-slate-200 flex flex-col transition-[width] duration-300 ease-in-out overflow-hidden`}
            >
                <div className={`flex-shrink-0 flex items-center ${collapsed ? 'justify-center p-3' : 'justify-between p-3 pl-4'}`}>
                    {!collapsed && (
                        <div className="min-w-0">
                            <h2 className="text-lg font-bold text-gray-900 leading-tight">Danh Mục Bài Học</h2>
                            <p className="text-xs text-gray-500 truncate">Chọn một thí nghiệm</p>
                        </div>
                    )}
                    <button
                        onClick={() => setCollapsed((c) => !c)}
                        aria-label={collapsed ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên'}
                        aria-expanded={!collapsed}
                        className="w-9 h-9 flex-shrink-0 flex items-center justify-center rounded-lg border border-slate-200 text-gray-600 hover:bg-primary-50 hover:text-primary-600 hover:border-primary-300 transition-colors"
                    >
                        {collapsed ? <ChevronsRight className="w-4 h-4" /> : <ChevronsLeft className="w-4 h-4" />}
                    </button>
                </div>

                <div
                    className="flex-1 overflow-y-auto overflow-x-hidden px-2 pb-3 space-y-2"
                    onScroll={() => setTooltip(null)}
                >
                    {GRADES.map((grade) => {
                        const isOpen = !!openGrades[grade.id]
                        return (
                            <section key={grade.id} className="rounded-xl border border-slate-200 bg-slate-50/60">
                                <button
                                    onClick={() => onGradeClick(grade)}
                                    aria-expanded={isOpen}
                                    aria-label={grade.label}
                                    className={`w-full flex items-center ${collapsed ? 'flex-col justify-center p-2' : 'gap-2 p-3'} rounded-xl hover:bg-primary-50 transition-colors`}
                                >
                                    <GraduationCap className="w-5 h-5 flex-shrink-0 text-primary-600" />
                                    {collapsed ? (
                                        <span className="text-[11px] font-bold text-gray-700">{grade.short}</span>
                                    ) : (
                                        <>
                                            <span className="flex-1 text-left text-sm font-bold text-gray-900 truncate">{grade.label}</span>
                                            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary-100 text-primary-700">
                                                {grade.lessons.length} bài
                                            </span>
                                            <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                                        </>
                                    )}
                                </button>

                                {/* Danh sách bài (có thanh cuộn riêng nếu dài) */}
                                {isOpen && !collapsed && (
                                    <div className="px-2 pb-2 space-y-1.5 max-h-[50vh] overflow-y-auto">
                                        {grade.lessons.length === 0 && (
                                            <p className="text-xs text-gray-500 italic px-2 py-3">
                                                Chưa có bài học. Nội dung sẽ được bổ sung sau.
                                            </p>
                                        )}
                                        {grade.lessons.map((experiment) => {
                                            const active = selectedExperiment?.id === experiment.id && !emptyGrade
                                            const Icon = experiment.icon
                                            return (
                                                <button
                                                    key={experiment.id}
                                                    onClick={() => selectLesson(experiment)}
                                                    aria-current={active ? 'true' : undefined}
                                                    className={`w-full text-left rounded-lg p-2.5 transition-all duration-200 ${active
                                                        ? 'bg-primary-50 border-2 border-primary-500 shadow-sm'
                                                        : 'bg-white border-2 border-transparent hover:bg-slate-100 hover:border-slate-300'
                                                        }`}
                                                >
                                                    <div className="flex items-start space-x-2.5">
                                                        <div className={`mt-0.5 flex-shrink-0 ${active ? 'text-primary-600' : 'text-gray-600'}`}>
                                                            {Icon && <Icon className="w-5 h-5" />}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <h3 className={`text-sm font-semibold leading-snug ${active ? 'text-primary-900' : 'text-gray-900'}`}>
                                                                Bài {experiment.lessonNumber}: {experiment.name || experiment.title}
                                                            </h3>
                                                            <p className="text-xs text-gray-600 leading-snug">
                                                                {experiment.description}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </button>
                                            )
                                        })}
                                    </div>
                                )}

                                {/* Chế độ thu gọn: chỉ hiện số bài + tooltip */}
                                {isOpen && collapsed && grade.lessons.map((experiment) => {
                                    const active = selectedExperiment?.id === experiment.id && !emptyGrade
                                    return (
                                        <button
                                            key={experiment.id}
                                            onClick={() => selectLesson(experiment)}
                                            onMouseEnter={(e) => showTooltip(e, experiment)}
                                            onMouseLeave={() => setTooltip(null)}
                                            onFocus={(e) => showTooltip(e, experiment)}
                                            onBlur={() => setTooltip(null)}
                                            aria-label={`Bài ${experiment.lessonNumber} - ${experiment.description}`}
                                            className={`w-full py-2 text-sm font-bold ${active ? 'text-primary-700 bg-primary-50' : 'text-gray-600 hover:bg-slate-100'}`}
                                        >
                                            {experiment.lessonNumber}
                                        </button>
                                    )
                                })}
                            </section>
                        )
                    })}
                </div>
            </aside>

            {/* Tooltip nổi khi sidebar thu gọn */}
            {collapsed && tooltip && (
                <div
                    role="tooltip"
                    className="fixed z-[70] pointer-events-none -translate-y-1/2 px-3 py-2 rounded-lg bg-slate-900 text-white shadow-xl border border-primary-500/40"
                    style={{ top: tooltip.top, left: tooltip.left }}
                >
                    <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 rotate-45 bg-slate-900 border-l border-b border-primary-500/40" />
                    <div className="text-sm font-semibold whitespace-nowrap">{tooltip.title}</div>
                    <div className="text-xs text-primary-200 whitespace-nowrap">{tooltip.description}</div>
                </div>
            )}

            {/* Main Content - Preview */}
            <main className="flex-1 min-w-0 flex flex-col bg-slate-100">
                {/* Header */}
                <div className="bg-white border-b border-slate-200 px-4 py-2 flex-shrink-0">
                    <div className="flex items-center justify-between space-x-3">
                        <div className="flex items-center space-x-3 min-w-0">
                            <button
                                onClick={() => setView('library')}
                                aria-label="Quay lại thư viện thí nghiệm"
                                className="flex-shrink-0 flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200 text-sm font-semibold text-gray-700 hover:bg-primary-50 hover:text-primary-700 hover:border-primary-300 transition-colors"
                            >
                                <LayoutGrid className="w-4 h-4" />
                                <span className="hidden sm:inline">Thư viện</span>
                            </button>
                            <div className="text-primary-600">
                                {HeaderIcon && <HeaderIcon className="w-5 h-5" />}
                            </div>
                            <div className="min-w-0">
                                <h1 className="text-lg font-bold text-gray-900 leading-tight truncate">
                                    {emptyGrade
                                        ? emptyGrade.label
                                        : selectedExperiment
                                            ? `Bài ${selectedExperiment.lessonNumber}: ${selectedExperiment.name || selectedExperiment.title}`
                                            : 'Chưa có bài học'}
                                </h1>
                                <p className="text-xs text-gray-600 truncate">
                                    {emptyGrade ? 'Chưa có bài học' : selectedExperiment?.description}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={() => setFullscreen((f) => !f)}
                            aria-pressed={fullscreen}
                            className={`flex-shrink-0 flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${fullscreen
                                ? 'bg-red-500 text-white hover:bg-red-600 shadow-lg'
                                : 'border border-primary-300 text-primary-700 hover:bg-primary-50'
                                }`}
                        >
                            {fullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
                            <span className="hidden sm:inline">{fullscreen ? 'Thoát toàn cảnh (Esc)' : 'Toàn cảnh thí nghiệm'}</span>
                        </button>
                    </div>
                </div>

                {/* Preview - 3D Molecule or Iframe */}
                <div className="flex-1 min-h-0 p-2">
                    {emptyGrade || !selectedExperiment ? (
                        <div className="w-full h-full bg-white rounded-lg shadow-lg flex flex-col items-center justify-center text-center p-6">
                            <GraduationCap className="w-12 h-12 text-primary-300 mb-3" />
                            <h2 className="text-lg font-bold text-gray-800">{emptyGrade ? emptyGrade.label : 'Chưa có bài học'}</h2>
                            <p className="text-sm text-gray-500 mt-1">Chưa có bài học. Nội dung sẽ được bổ sung sau.</p>
                        </div>
                    ) : selectedExperiment.type === '3d' ? (
                        <div className="w-full h-full bg-white rounded-lg shadow-lg">
                            <MoleculeViewer
                                moleculeData={selectedExperiment.moleculeData}
                                style="stick"
                                backgroundColor="#f8fafc"
                            />
                        </div>
                    ) : (
                        <div className="relative w-full h-full">
                            {iframeLoading && (
                                <div className="skeleton absolute inset-0 rounded-lg flex items-center justify-center text-sm font-medium text-gray-500" role="status">
                                    Đang tải thí nghiệm…
                                </div>
                            )}
                            <iframe
                                key={selectedExperiment.id}
                                ref={iframeRef}
                                src={selectedExperiment.iframeUrl}
                                className="w-full h-full rounded-lg shadow-lg"
                                style={{ border: 'none' }}
                                allowFullScreen
                                onLoad={() => {
                                    setIframeLoading(false)
                                    // hỏi trạng thái hiện tại (mô phỏng không hỗ trợ sẽ bỏ qua)
                                    try { iframeRef.current?.contentWindow?.postMessage({ type: SIM_STATE_REQUEST_TYPE }, window.location.origin) } catch { /* bỏ qua */ }
                                }}
                                title={selectedExperiment.title}
                            />
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}

export default Explore
