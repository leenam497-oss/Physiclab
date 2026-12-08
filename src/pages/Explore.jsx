import { useEffect, useState } from 'react';

import {
  Atom,
  ChevronsLeft,
  ChevronsRight,
  Droplet,
  Flame,
  FlaskConical,
  TestTube,
  Zap,
} from 'lucide-react';

import MoleculeViewer from '../components/MoleculeViewer';

const SIDEBAR_KEY = 'physicslab.explore.sidebarCollapsed'

const Explore = () => {
    const experiments = [
        {
            id: 1,
            title: 'Vật lý lớp 12',
            icon: <FlaskConical className="w-5 h-5" />,
            description: 'Chương 1. Vật lý nhiệt',
            iframeUrl: '/simulations/VL12-B1/index.html'
        },
        {
            id: 2,
            title: 'Vật lý lớp 12',
            icon: <Atom className="w-5 h-5" />,
            description: 'Chương 1. Vật lý nhiệt',
            iframeUrl: '/simulations/VL12-B2/index.html'
        },
        {
            id: 3,
            title: 'Vật lý lớp 12',
            icon: <Atom className="w-5 h-5" />,
            description: 'Chương 1. Vật lý nhiệt',
            iframeUrl: '/simulations/VL12-B4/index.html'
        },
        {
            id: 4,
            title: 'Vật lý lớp 12',
            icon: <Atom className="w-5 h-5" />,
            description: 'Chương 1. Vật lý nhiệt',
            iframeUrl: '/simulations/VL12-B5/index.html'
        },
        {
            id: 5,
            title: 'Vật lý lớp 12',
            icon: <Atom className="w-5 h-5" />,
            description: 'Chương 1. Vật lý nhiệt',
            iframeUrl: '/simulations/VL12-B6/index.html'
        },
        {
            id: 6,
            title: 'Vật lý lớp 12',
            icon: <Atom className="w-5 h-5" />,
            description: 'Chương 2. Khí lí tưởng',
            iframeUrl: '/simulations/VL12-B9/index.html'
        },
        {
            id: 7,
            title: 'Vật lý lớp 12',
            icon: <Atom className="w-5 h-5" />,
            description: 'Chương 2. Khí lí tưởng',
            iframeUrl: '/simulations/VL12-B10/index.html'
        },
        {
            id: 8,
            title: 'Vật lý lớp 12',
            icon: <Atom className="w-5 h-5" />,
            description: 'Chương 2. Khí lí tưởng',
            iframeUrl: '/simulations/VL12-B11/index.html'
        },
        {
            id: 9,
            title: 'Vật lý lớp 12',
            icon: <Atom className="w-5 h-5" />,
            description: 'Chương 3. Từ trường',
            iframeUrl: '/simulations/VL12-B14/index.html'
        },
        {
            id: 10,
            title: 'Vật lý lớp 12',
            icon: <Atom className="w-5 h-5" />,
            description: 'Chương 3. Từ trường',
            iframeUrl: '/simulations/VL12-B16/index.html'
        },
        {
            id: 11,
            title: 'Vật lý lớp 12',
            icon: <Atom className="w-5 h-5" />,
            description: 'Chương 3. Từ trường',
            iframeUrl: '/simulations/VL12-B17/index.html'
        },
    ]

    const [selectedExperiment, setSelectedExperiment] = useState(experiments[0])
    const [collapsed, setCollapsed] = useState(() => {
        try {
            return localStorage.getItem(SIDEBAR_KEY) === '1'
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

    const showTooltip = (e, experiment) => {
        if (!collapsed) return
        const rect = e.currentTarget.getBoundingClientRect()
        setTooltip({
            top: rect.top + rect.height / 2,
            left: rect.right + 10,
            title: experiment.title,
            description: experiment.description,
        })
    }

    return (
        <div className="bg-slate-50 flex" style={{ height: 'calc(100vh - 64px)' }}>
            {/* Sidebar - Danh sách thí nghiệm */}
            <aside
                className={`${collapsed ? 'w-16' : 'w-[220px]'} flex-shrink-0 bg-white border-r border-slate-200 flex flex-col transition-[width] duration-300 ease-in-out overflow-hidden`}
            >
                <div className={`flex-shrink-0 flex items-center ${collapsed ? 'justify-center p-3' : 'justify-between p-3 pl-4'}`}>
                    {!collapsed && (
                        <div className="min-w-0">
                            <h2 className="text-lg font-bold text-gray-900 leading-tight">Thí Nghiệm</h2>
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
                    className="flex-1 overflow-y-auto overflow-x-hidden px-2 pb-3"
                    onScroll={() => setTooltip(null)}
                >
                    <div className="space-y-2">
                        {experiments.map((experiment) => {
                            const active = selectedExperiment.id === experiment.id
                            return (
                                <button
                                    key={experiment.id}
                                    onClick={() => setSelectedExperiment(experiment)}
                                    onMouseEnter={(e) => showTooltip(e, experiment)}
                                    onMouseLeave={() => setTooltip(null)}
                                    onFocus={(e) => showTooltip(e, experiment)}
                                    onBlur={() => setTooltip(null)}
                                    aria-label={`${experiment.title} - ${experiment.description}`}
                                    className={`w-full text-left rounded-lg transition-all duration-200 ${collapsed ? 'p-2.5 flex justify-center' : 'p-3'} ${active
                                        ? 'bg-primary-50 border-2 border-primary-500 shadow-sm'
                                        : 'bg-slate-50 border-2 border-transparent hover:bg-slate-100 hover:border-slate-300'
                                        }`}
                                >
                                    <div className="flex items-start space-x-3">
                                        <div className={`${collapsed ? '' : 'mt-0.5'} flex-shrink-0 ${active ? 'text-primary-600' : 'text-gray-600'}`}>
                                            {experiment.icon}
                                        </div>
                                        {!collapsed && (
                                            <div className="flex-1 min-w-0">
                                                <h3 className={`text-sm font-semibold leading-snug truncate ${active ? 'text-primary-900' : 'text-gray-900'}`}>
                                                    {experiment.title}
                                                </h3>
                                                <p className="text-xs text-gray-600 leading-snug">
                                                    {experiment.description}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </button>
                            )
                        })}
                    </div>
                </div>
            </aside>

            {/* Tooltip nổi khi sidebar thu gọn */}
            {collapsed && tooltip && (
                <div
                    role="tooltip"
                    className="fixed z-50 pointer-events-none -translate-y-1/2 px-3 py-2 rounded-lg bg-slate-900 text-white shadow-xl border border-primary-500/40"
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
                    <div className="flex items-center space-x-3">
                        <div className="text-primary-600">
                            {selectedExperiment.icon}
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-gray-900 leading-tight">
                                {selectedExperiment.title}
                            </h1>
                            <p className="text-xs text-gray-600">
                                {selectedExperiment.description}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Preview - 3D Molecule or Iframe */}
                <div className="flex-1 min-h-0 p-2">
                    {selectedExperiment.type === '3d' ? (
                        <div className="w-full h-full bg-white rounded-lg shadow-lg">
                            <MoleculeViewer
                                moleculeData={selectedExperiment.moleculeData}
                                style="stick"
                                backgroundColor="#f8fafc"
                            />
                        </div>
                    ) : (
                        <iframe
                            src={selectedExperiment.iframeUrl}
                            className="w-full h-full rounded-lg shadow-lg"
                            style={{ border: 'none' }}
                            allowFullScreen
                            title={selectedExperiment.title}
                        />
                    )}
                </div>
            </main>
        </div>
    )
}

export default Explore
