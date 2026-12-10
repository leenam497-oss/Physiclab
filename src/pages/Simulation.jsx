import { useEffect, useMemo, useState } from 'react';

import { ArrowRight, LayoutGrid, Maximize, Minimize, Rotate3d, Search, X } from 'lucide-react';

import { CATEGORIES_3D, MODELS_3D } from '../data/models3d';
import { modelContext, useChatContext } from '../services/chatContext';

// Chuẩn hóa để tìm kiếm không phân biệt dấu
const normalize = (s) =>
    String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase()

// Màu theo tông thương hiệu (xanh lá / xanh dương / tím). Viết đầy đủ để Tailwind nhận diện.
const TONE = {
    primary: { badge: 'bg-primary-50 text-primary-700', tile: 'from-primary-500 to-primary-700' },
    secondary: { badge: 'bg-secondary-50 text-secondary-700', tile: 'from-secondary-500 to-secondary-700' },
    accent: { badge: 'bg-accent-50 text-accent-700', tile: 'from-accent-500 to-accent-700' },
}

const chipClass = (active, empty) =>
    `h-10 px-3.5 rounded-xl text-sm font-semibold border transition-all inline-flex items-center gap-1.5 ${active
        ? 'bg-brand text-white border-transparent shadow-depth-sm'
        : empty
            ? 'bg-slate-50 text-gray-400 border-slate-200 hover:text-gray-600'
            : 'bg-white text-gray-700 border-slate-200 hover:border-primary-300 hover:text-primary-700'
    }`

const Simulation = () => {
    const [query, setQuery] = useState('')
    const [categoryId, setCategoryId] = useState('all')
    const [selected, setSelected] = useState(null) // mô hình đang mở; null = đang ở thư viện
    const [loading, setLoading] = useState(true)
    const [fullscreen, setFullscreen] = useState(false)

    const catById = useMemo(() => Object.fromEntries(CATEGORIES_3D.map((c) => [c.id, c])), [])
    const countOf = (id) => MODELS_3D.filter((m) => m.category === id).length

    // Báo cho chatbot biết mô hình đang mở
    useChatContext(selected ? modelContext(selected, catById[selected.category]?.label) : null)

    const filtered = useMemo(() => {
        const words = normalize(query.trim()).split(/\s+/).filter(Boolean)
        return MODELS_3D.filter((m) => {
            if (categoryId !== 'all' && m.category !== categoryId) return false
            if (!words.length) return true
            const hay = normalize(`${m.name} ${m.description} ${catById[m.category].label}`)
            return words.every((w) => hay.includes(w))
        })
    }, [query, categoryId, catById])

    const hasFilter = query.trim() !== '' || categoryId !== 'all'
    const clearAll = () => { setQuery(''); setCategoryId('all') }
    const activeCat = categoryId !== 'all' ? catById[categoryId] : null

    const open = (model) => { setLoading(true); setSelected(model) }
    const close = () => { setSelected(null); setFullscreen(false) }

    // Esc thoát toàn cảnh
    useEffect(() => {
        if (!fullscreen) return
        const onKey = (e) => { if (e.key === 'Escape') setFullscreen(false) }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [fullscreen])

    /* ---------------- Màn hình xem mô hình (vùng quan sát rộng) ---------------- */
    if (selected) {
        const cat = catById[selected.category]
        const CatIcon = cat.icon
        return (
            <div className={`bg-slate-100 flex flex-col ${fullscreen ? 'fixed inset-0 z-[60]' : 'h-app'}`}>
                <div className="flex-shrink-0 bg-white border-b border-slate-200 px-3 sm:px-4 py-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            onClick={close}
                            aria-label="Quay lại thư viện Khám Phá 3D"
                            className="flex-shrink-0 flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200 text-sm font-semibold text-gray-700 hover:bg-primary-50 hover:text-primary-700 hover:border-primary-300 transition-colors"
                        >
                            <LayoutGrid className="w-4 h-4" />
                            <span className="hidden sm:inline">Thư viện</span>
                        </button>
                        <CatIcon className="w-5 h-5 flex-shrink-0 text-primary-600 hidden sm:block" aria-hidden="true" />
                        <div className="min-w-0">
                            <h1 className="text-base sm:text-lg font-bold text-gray-900 leading-tight truncate">{selected.name}</h1>
                            <p className="text-xs text-gray-600 truncate">{cat.label} · {selected.description}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => setFullscreen((f) => !f)}
                        aria-pressed={fullscreen}
                        className={`flex-shrink-0 flex items-center gap-2 h-9 px-3 rounded-lg text-sm font-semibold transition-colors ${fullscreen
                            ? 'bg-red-500 text-white hover:bg-red-600 shadow-lg'
                            : 'border border-primary-300 text-primary-700 hover:bg-primary-50'}`}
                    >
                        {fullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
                        <span className="hidden sm:inline">{fullscreen ? 'Thoát toàn cảnh (Esc)' : 'Toàn cảnh'}</span>
                    </button>
                </div>

                <div className="flex-1 min-h-0 p-1.5 sm:p-2">
                    <div className="relative w-full h-full">
                        {loading && (
                            <div className="skeleton absolute inset-0 rounded-lg flex items-center justify-center text-sm font-medium text-gray-500" role="status">
                                Đang tải mô hình…
                            </div>
                        )}
                        <iframe
                            key={selected.id}
                            src={selected.iframeUrl}
                            className="w-full h-full rounded-lg shadow-lg bg-white"
                            style={{ border: 'none' }}
                            allowFullScreen
                            allow="autoplay; fullscreen; xr-spatial-tracking"
                            onLoad={() => setLoading(false)}
                            title={selected.name}
                        />
                    </div>
                </div>
            </div>
        )
    }

    /* ---------------- Thư viện ---------------- */
    return (
        <div className="h-app overflow-y-auto bg-slate-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
                <div className="mb-6">
                    <h1 className="text-[clamp(1.5rem,1.05rem+1.4vw,2.125rem)] font-extrabold text-gray-900 leading-tight">
                        Không gian khám phá <span className="gradient-text">khoa học 3D</span>
                    </h1>
                    <p className="mt-1.5 max-w-2xl text-gray-600 text-[0.9375rem]">
                        Khám phá và tương tác với các mô hình khoa học trực quan trong không gian ba chiều
                    </p>
                </div>

                <div className="mb-6 rounded-2xl bg-white border border-slate-200 shadow-depth-sm p-3 sm:p-4 space-y-3">
                    <div className="relative">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" aria-hidden="true" />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Tìm mô hình theo tên, mô tả hoặc lĩnh vực…"
                            aria-label="Tìm mô hình 3D"
                            className="w-full h-11 pl-10 pr-10 rounded-xl border border-slate-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-200 [&::-webkit-search-cancel-button]:hidden"
                        />
                        {query && (
                            <button type="button" onClick={() => setQuery('')} aria-label="Xóa nội dung tìm kiếm"
                                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-md text-gray-400 hover:text-gray-700 hover:bg-slate-100">
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc theo lĩnh vực">
                        <button type="button" onClick={() => setCategoryId('all')} aria-pressed={categoryId === 'all'} className={chipClass(categoryId === 'all', false)}>
                            Tất cả <span className={`text-xs font-bold ${categoryId === 'all' ? 'text-white/80' : 'text-gray-400'}`}>{MODELS_3D.length}</span>
                        </button>
                        {CATEGORIES_3D.map((c) => {
                            const Icon = c.icon
                            const active = categoryId === c.id
                            const n = countOf(c.id)
                            return (
                                <button key={c.id} type="button" onClick={() => setCategoryId(c.id)} aria-pressed={active} className={chipClass(active, n === 0)}>
                                    <Icon className="w-4 h-4" aria-hidden="true" />
                                    {c.label}
                                    <span className={`text-xs font-bold ${active ? 'text-white/80' : 'text-gray-400'}`}>{n}</span>
                                </button>
                            )
                        })}
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                        <p className="text-sm text-gray-600 pt-2" role="status" aria-live="polite">
                            Hiển thị <strong className="text-gray-900">{filtered.length}</strong> / {MODELS_3D.length} mô hình
                        </p>
                        {hasFilter && (
                            <button type="button" onClick={clearAll} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800">
                                <X className="w-4 h-4" aria-hidden="true" /> Xóa bộ lọc
                            </button>
                        )}
                    </div>
                </div>

                {filtered.length > 0 ? (
                    <ul className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
                        {filtered.map((m) => {
                            const cat = catById[m.category]
                            const Icon = cat.icon
                            const tone = TONE[cat.tone] || TONE.primary
                            return (
                                <li key={m.id}>
                                    <button
                                        type="button"
                                        onClick={() => open(m)}
                                        className="group w-full h-full flex flex-col text-left rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-depth-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-depth hover:border-primary-300 motion-reduce:hover:translate-y-0"
                                    >
                                        {/* Ảnh xem trước: dùng m.preview nếu có, nếu không dùng biểu tượng lĩnh vực */}
                                        <div className={`relative h-36 flex items-center justify-center bg-gradient-to-br ${tone.tile}`}>
                                            {m.preview
                                                ? <img src={m.preview} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                                                : <Icon className="w-14 h-14 text-white/90 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" aria-hidden="true" />}
                                            <span className="absolute top-3 left-3 inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-white/90 text-gray-800 backdrop-blur">
                                                <Rotate3d className="w-3.5 h-3.5 text-primary-600" aria-hidden="true" /> 3D tương tác
                                            </span>
                                        </div>
                                        <div className="flex flex-col flex-1 p-4">
                                            <span className={`self-start text-xs font-bold px-2 py-1 rounded-full ${tone.badge}`}>{cat.label}</span>
                                            <h2 className="mt-2 text-lg font-bold text-gray-900 leading-snug">{m.name}</h2>
                                            <p className="mt-1 text-sm text-gray-600 leading-snug">{m.description}</p>
                                            <span className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
                                                Khám phá ngay
                                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                            </span>
                                        </div>
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                ) : (
                    <div className="py-12 text-center max-w-xl mx-auto">
                        {activeCat && !query.trim() ? (
                            <>
                                <activeCat.icon className="w-12 h-12 mx-auto text-primary-300 mb-3" aria-hidden="true" />
                                <h2 className="text-lg font-bold text-gray-800">{activeCat.label}: chưa có mô hình</h2>
                                <p className="text-sm text-gray-500 mt-1">Nội dung sẽ được bổ sung sau. Định hướng phát triển:</p>
                                <ul className="mt-3 flex flex-wrap justify-center gap-2">
                                    {activeCat.planned.map((t) => (
                                        <li key={t} className="text-xs font-medium px-3 py-1.5 rounded-full bg-white border border-dashed border-slate-300 text-gray-600">{t}</li>
                                    ))}
                                </ul>
                            </>
                        ) : (
                            <>
                                <Search className="w-12 h-12 mx-auto text-primary-300 mb-3" aria-hidden="true" />
                                <h2 className="text-lg font-bold text-gray-800">Không tìm thấy mô hình phù hợp</h2>
                                <p className="text-sm text-gray-500 mt-1">Thử từ khóa khác hoặc đổi lĩnh vực.</p>
                            </>
                        )}
                        {hasFilter && (
                            <button type="button" onClick={clearAll} className="mt-5 btn-ghost px-5 py-2.5 text-sm">Xóa bộ lọc</button>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Simulation
