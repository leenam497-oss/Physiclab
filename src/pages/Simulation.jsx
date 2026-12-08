import { useState } from 'react';

import {
  Atom,
  Orbit,
} from 'lucide-react';

const Simulation = () => {
    const simulations = [
        {
            id: 1,
            title: 'Cấu Trúc Trái đất',
            icon: <Orbit className="w-5 h-5" />,
            description: 'Khám phá cấu trúc của Trái Đất trong không gian 3D',
            iframeUrl: '/simulations/MP-3D/TĐ/index.html'
        },
    ];

    const [selectedSimulation, setSelectedSimulation] = useState(simulations[0]);

    return (
        <div className="bg-slate-50 flex" style={{ height: 'calc(100vh - 64px)' }}>
            {/* Sidebar - Danh sách mô phỏng */}
            <aside className="w-80 bg-white border-r border-slate-200 flex flex-col">
                <div className="p-6 flex-shrink-0">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Mô Phỏng 3D</h2>
                    <p className="text-sm text-gray-600 mb-6">Chọn một mô phỏng để bắt đầu</p>
                </div>

                <div className="flex-1 overflow-y-auto px-6 pb-6">
                    <div className="space-y-2">
                        {simulations.map((simulation) => (
                            <button
                                key={simulation.id}
                                onClick={() => setSelectedSimulation(simulation)}
                                className={`w-full text-left p-4 rounded-lg transition-all duration-200 ${selectedSimulation.id === simulation.id
                                    ? 'bg-primary-50 border-2 border-primary-500 shadow-sm'
                                    : 'bg-slate-50 border-2 border-transparent hover:bg-slate-100 hover:border-slate-300'
                                    }`}
                            >
                                <div className="flex items-start space-x-3">
                                    <div className={`mt-1 ${selectedSimulation.id === simulation.id
                                        ? 'text-primary-600'
                                        : 'text-gray-600'
                                        }`}>
                                        {simulation.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className={`font-semibold mb-1 ${selectedSimulation.id === simulation.id
                                            ? 'text-primary-900'
                                            : 'text-gray-900'
                                            }`}>
                                            {simulation.title}
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            {simulation.description}
                                        </p>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            </aside>

            {/* Main Content - Preview */}
            <main className="flex-1 flex flex-col bg-slate-100">
                {/* Header */}
                <div className="bg-white border-b border-slate-200 px-6 py-4 flex-shrink-0">
                    <div className="flex items-center space-x-3">
                        <div className="text-primary-600">
                            {selectedSimulation.icon}
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {selectedSimulation.title}
                            </h1>
                            <p className="text-sm text-gray-600">
                                {selectedSimulation.description}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Preview - 3D Model */}
                <div className="flex-1 p-6">
                    <div className="w-full h-full bg-white rounded-lg shadow-lg">
                        <iframe
                            src={selectedSimulation.iframeUrl}
                            className="w-full h-full rounded-lg"
                            style={{ border: 'none' }}
                            allowFullScreen
                            allow="autoplay; fullscreen; xr-spatial-tracking"
                            title={selectedSimulation.title}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Simulation;
