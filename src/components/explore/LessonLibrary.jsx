import { useMemo, useState } from 'react';

import { ArrowRight, BookOpen, GraduationCap, Search, X } from 'lucide-react';

import { DIMENSIONS, DIMENSION_LABEL, GRADES } from '../../data/lessons';

// Bỏ dấu tiếng Việt để tìm kiếm không phân biệt dấu
const normalize = (s) =>
    String(s || '')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/đ/g, 'd')
        .replace(/Đ/g, 'D')
        .toLowerCase()

// "Chương 3. Từ trường" -> { no: 3, name: 'Từ trường' }; không khớp thì giữ nguyên chuỗi
const parseChapter = (desc) => {
    const m = /^Chương\s+(\d+)\.?\s*(.*)$/.exec(desc || '')
    return m ? { no: Number(m[1]), name: m[2] || desc } : { no: 0, name: desc || 'Khác' }
}

const chapterKey = (c) => `${c.no}|${c.name}`

const chipClass = (active, disabled) =>
    `h-10 px-3.5 rounded-xl text-sm font-semibold border transition-all ${active
        ? 'bg-brand text-white border-transparent shadow-depth-sm'
        : disabled
            ? 'bg-slate-50 text-gray-400 border-slate-200'
            : 'bg-white text-gray-700 border-slate-200 hover:border-primary-300 hover:text-primary-700'
    }`

const DIM_BADGE = {
    '2d': 'bg-sky-50 text-sky-700',
    '2.5d': 'bg-accent-50 text-accent-700',
    '3d': 'bg-violet-100 text-violet-800',
}

const LessonLibrary = ({ onOpen }) => {
    const [query, setQuery] = useState('')
    const [gradeId, setGradeId] = useState('all')
    const [chapter, setChapter] = useState('all')
    const [dim, setDim] = useState('all')

    // Gắn lớp + chương vào từng bài (không sửa dữ liệu gốc). Thứ tự giữ đúng như trong dữ liệu.
    const items = useMemo(
        () => GRADES.flatMap((g) => g.lessons.map((lesson) => ({ lesson, grade: g, chapter: parseChapter(lesson.description) }))),
        [],
    )

    // Danh sách chương theo lớp đang chọn
    const chapterOptions = useMemo(() => {
        const map = new Map()
        for (const x of items) {
            if (gradeId !== 'all' && x.grade.id !== gradeId) continue
            const k = chapterKey(x.chapter)
            if (!map.has(k)) map.set(k, { key: k, ...x.chapter, grade: x.grade })
        }
        return [...map.values()].sort((a, b) => a.no - b.no)
    }, [items, gradeId])

    const changeGrade = (id) => {
        setGradeId(id)
        setChapter('all') // chương phụ thuộc lớp
    }

    const filtered = useMemo(() => {
        const words = normalize(query.trim()).split(/\s+/).filter(Boolean)
        return items.filter(({ lesson, grade, chapter: ch }) => {
            if (gradeId !== 'all' && grade.id !== gradeId) return false
            if (chapter !== 'all' && chapterKey(ch) !== chapter) return false
            if (dim !== 'all' && lesson.dimension !== dim) return false
            if (!words.length) return true
            const hay = normalize(`bai ${lesson.lessonNumber} ${lesson.name || ''} ${lesson.title} ${lesson.description} ${grade.label} lop ${grade.short}`)
            return words.every((w) => hay.includes(w))
        })
    }, [items, query, gradeId, chapter, dim])

    // Nhóm: lớp -> chương (giữ thứ tự dữ liệu trong từng chương)
    const groups = useMemo(() => {
        const out = []
        for (const g of GRADES) {
            const inGrade = filtered.filter((x) => x.grade.id === g.id)
            if (!inGrade.length) continue
            const chapters = []
            for (const x of inGrade) {
                let c = chapters.find((c) => chapterKey(c) === chapterKey(x.chapter))
                if (!c) {
                    c = { ...x.chapter, list: [] }
                    chapters.push(c)
                }
                c.list.push(x)
            }
            chapters.sort((a, b) => a.no - b.no)
            out.push({ grade: g, chapters })
        }
        return out
    }, [filtered])

    const hasFilter = query.trim() !== '' || gradeId !== 'all' || chapter !== 'all' || dim !== 'all'
    const clearAll = () => { setQuery(''); setGradeId('all'); setChapter('all'); setDim('all') }
    const dimCount = (d) => items.filter((x) => x.lesson.dimension === d).length
    const selectedGrade = GRADES.find((g) => g.id === gradeId)
    const gradeIsEmpty = selectedGrade && selectedGrade.lessons.length === 0

    return (
        <div className="h-full overflow-y-auto bg-slate-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
                <div className="mb-6">
                    <h1 className="text-[clamp(1.5rem,1.1rem+1.2vw,2.125rem)] font-extrabold text-gray-900 leading-tight">
                        Thư Viện <span className="gradient-text">Thí Nghiệm</span>
                    </h1>
                    <p className="mt-1.5 text-gray-600 text-[0.9375rem]">
                        Chọn một bài để mở mô phỏng ngay trên trình duyệt. Hiện có {items.length} bài thí nghiệm.
                    </p>
                </div>

                {/* Tìm kiếm + bộ lọc */}
                <div className="mb-6 rounded-2xl bg-white border border-slate-200 shadow-depth-sm p-3 sm:p-4 space-y-3">
                    <div className="flex flex-col md:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" aria-hidden="true" />
                            <input
                                type="search"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Tìm theo tên bài, chương, lớp… (vd: boyle, từ trường, bài 9)"
                                aria-label="Tìm bài thí nghiệm"
                                className="w-full h-11 pl-10 pr-10 rounded-xl border border-slate-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200 [&::-webkit-search-cancel-button]:hidden"
                            />
                            {query && (
                                <button
                                    type="button"
                                    onClick={() => setQuery('')}
                                    aria-label="Xóa nội dung tìm kiếm"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-md text-gray-400 hover:text-gray-700 hover:bg-slate-100"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                        <select
                            value={chapter}
                            onChange={(e) => setChapter(e.target.value)}
                            aria-label="Lọc theo chương"
                            className="h-11 md:w-64 rounded-xl border border-slate-200 bg-white px-3 text-sm text-gray-800 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200"
                        >
                            <option value="all">Tất cả chương</option>
                            {chapterOptions.map((c) => (
                                <option key={c.key} value={c.key}>
                                    {gradeId === 'all' ? `Lớp ${c.grade.short} · ` : ''}{c.no ? `Chương ${c.no}. ` : ''}{c.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
                        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Lọc theo lớp">
                            <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 mr-1">Lớp</span>
                            {[{ id: 'all', label: 'Tất cả', count: items.length }, ...GRADES.map((g) => ({ id: g.id, label: g.short, count: g.lessons.length }))].map((c) => (
                                <button key={c.id} type="button" onClick={() => changeGrade(c.id)} aria-pressed={gradeId === c.id} className={chipClass(gradeId === c.id, c.count === 0)}>
                                    {c.label}
                                    <span className={`ml-1.5 text-xs font-bold ${gradeId === c.id ? 'text-white/80' : 'text-gray-400'}`}>{c.count}</span>
                                </button>
                            ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Lọc theo loại mô phỏng">
                            <span className="text-xs font-semibold uppercase tracking-wide text-gray-500 mr-1">Loại</span>
                            {[{ id: 'all', label: 'Tất cả' }, ...DIMENSIONS.map((d) => ({ id: d, label: DIMENSION_LABEL[d], count: dimCount(d) }))].map((c) => (
                                <button key={c.id} type="button" onClick={() => setDim(c.id)} aria-pressed={dim === c.id} className={chipClass(dim === c.id, c.count === 0)}>
                                    {c.label}
                                    {c.count !== undefined && <span className={`ml-1.5 text-xs font-bold ${dim === c.id ? 'text-white/80' : 'text-gray-400'}`}>{c.count}</span>}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                        <p className="text-sm text-gray-600 pt-2" role="status" aria-live="polite">
                            Hiển thị <strong className="text-gray-900">{filtered.length}</strong> / {items.length} bài
                        </p>
                        {hasFilter && (
                            <button type="button" onClick={clearAll} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800">
                                <X className="w-4 h-4" aria-hidden="true" /> Xóa bộ lọc
                            </button>
                        )}
                    </div>
                </div>

                {/* Kết quả */}
                {filtered.length === 0 ? (
                    <div className="py-14 text-center">
                        <GraduationCap className="w-12 h-12 mx-auto text-primary-300 mb-3" aria-hidden="true" />
                        <h2 className="text-lg font-bold text-gray-800">
                            {gradeIsEmpty && !query && chapter === 'all' && dim === 'all' ? `${selectedGrade.label} chưa có bài học` : 'Không tìm thấy bài phù hợp'}
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                            {gradeIsEmpty && !query && chapter === 'all' && dim === 'all' ? 'Nội dung sẽ được bổ sung sau.' : 'Thử từ khóa khác hoặc bớt điều kiện lọc.'}
                        </p>
                        {hasFilter && (
                            <button type="button" onClick={clearAll} className="mt-4 btn-ghost px-5 py-2.5 text-sm">
                                Xóa bộ lọc
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="space-y-10">
                        {groups.map(({ grade, chapters }) => (
                            <section key={grade.id} aria-label={grade.label}>
                                <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 mb-4">
                                    <GraduationCap className="w-5 h-5 text-primary-600" aria-hidden="true" />
                                    {grade.label}
                                </h2>
                                <div className="space-y-6">
                                    {chapters.map((ch) => (
                                        <div key={chapterKey(ch)}>
                                            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                                                {ch.no ? `Chương ${ch.no}. ` : ''}{ch.name}
                                                <span className="ml-2 normal-case font-medium text-gray-400">· {ch.list.length} bài</span>
                                            </h3>
                                            <ul className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 auto-rows-fr">
                                                {ch.list.map(({ lesson, grade: g }) => {
                                                    const Icon = lesson.icon || BookOpen
                                                    return (
                                                        <li key={lesson.id}>
                                                            <button
                                                                type="button"
                                                                onClick={() => onOpen(lesson)}
                                                                className="group w-full h-full flex flex-col text-left rounded-2xl bg-white border border-slate-200 p-4 shadow-depth-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-depth hover:border-primary-300 motion-reduce:hover:translate-y-0"
                                                            >
                                                                <div className="flex items-start justify-between gap-2">
                                                                    <span className="w-12 h-12 rounded-xl bg-brand text-white flex items-center justify-center shadow-depth-sm transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                                                                        <Icon className="w-6 h-6" aria-hidden="true" />
                                                                    </span>
                                                                    <span className="flex flex-wrap justify-end gap-1.5">
                                                                        {lesson.dimension && (
                                                                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${DIM_BADGE[lesson.dimension]}`}>
                                                                                {DIMENSION_LABEL[lesson.dimension]}
                                                                            </span>
                                                                        )}
                                                                        <span className="text-xs font-bold px-2 py-1 rounded-full bg-primary-50 text-primary-700">Lớp {g.short}</span>
                                                                    </span>
                                                                </div>
                                                                <p className="mt-3 text-xs font-semibold text-primary-700">{lesson.name ? `Bài ${lesson.lessonNumber}` : '\u00A0'}</p>
                                                                <h4 className="text-base font-bold text-gray-900 leading-snug min-h-[2.75rem]">
                                                                    {lesson.name || `Bài ${lesson.lessonNumber}`}
                                                                </h4>
                                                                <p className="text-sm text-gray-500 leading-snug mt-0.5">
                                                                    {ch.no ? `Chương ${ch.no}. ` : ''}{ch.name}
                                                                </p>
                                                                <span className="mt-auto pt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
                                                                    Mở thí nghiệm
                                                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                                                </span>
                                                            </button>
                                                        </li>
                                                    )
                                                })}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default LessonLibrary
