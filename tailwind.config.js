/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0fdf4',
                    100: '#dcfce7',
                    200: '#bbf7d0',
                    300: '#86efac',
                    400: '#4ade80',
                    500: '#22c55e',
                    600: '#16a34a',
                    700: '#15803d',
                    800: '#166534',
                    900: '#14532d',
                    950: '#052e16',
                },
                accent: {
                    50: '#faf5ff',
                    100: '#f3e8ff',
                    200: '#e9d5ff',
                    300: '#d8b4fe',
                    400: '#c084fc',
                    500: '#a855f7',
                    600: '#9333ea',
                    700: '#7e22ce',
                    800: '#6b21a8',
                    900: '#581c87',
                },
                navy: {
                    line: "#26344b",   // --line của mô phỏng
                    700: "#111a2b",    // --panel
                    800: "#0d1626",    // --panel2
                    900: "#080e19",    // --bg (nền mô phỏng VL12-*)
                    950: "#070b16",    // nền MP-3D
                },
                secondary: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                    950: '#172554',
                },
            },
            fontFamily: {
                sans: ['"Be Vietnam Pro"', 'Inter', 'ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', 'sans-serif'],
            },
            boxShadow: {
                'depth-sm': '0 1px 2px rgba(15,23,42,.06), 0 4px 8px -2px rgba(15,23,42,.08)',
                'depth': '0 2px 4px rgba(15,23,42,.05), 0 8px 16px -4px rgba(15,23,42,.10), 0 20px 40px -12px rgba(15,23,42,.12)',
                'depth-lg': '0 4px 8px rgba(15,23,42,.06), 0 16px 32px -8px rgba(15,23,42,.14), 0 40px 80px -20px rgba(15,23,42,.18)',
                'glow-primary': '0 0 0 1px rgba(34,197,94,.25), 0 8px 30px -4px rgba(34,197,94,.35)',
                'glow-navy': '0 0 0 1px rgba(96,165,250,.25), 0 0 40px -8px rgba(59,130,246,.45)',
            },
            backgroundImage: {
                'brand-gradient': 'linear-gradient(135deg, #16a34a 0%, #2563eb 55%, #7e22ce 100%)',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-12px)' },
                },
                shimmer: {
                    '100%': { transform: 'translateX(100%)' },
                },
                'drift-a': {
                    '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
                    '33%': { transform: 'translate(6px, -10px) rotate(2deg)' },
                    '66%': { transform: 'translate(-5px, -4px) rotate(-1.5deg)' },
                },
                'drift-b': {
                    '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
                    '40%': { transform: 'translate(-7px, -8px) rotate(-2deg)' },
                    '75%': { transform: 'translate(5px, 4px) rotate(1.5deg)' },
                },
                'orbit-sway': {
                    '0%': { transform: 'rotateY(-38deg)' },
                    '100%': { transform: 'rotateY(38deg)' },
                },
                twinkle: {
                    '0%, 100%': { opacity: '0.15', transform: 'scale(0.8)' },
                    '50%': { opacity: '0.95', transform: 'scale(1.15)' },
                },
                shoot: {
                    '0%': { transform: 'translate3d(0,0,0) rotate(28deg)', opacity: '0' },
                    '3%': { opacity: '1' },
                    '9%': { transform: 'translate3d(280px,150px,0) rotate(28deg)', opacity: '0' },
                    '100%': { transform: 'translate3d(280px,150px,0) rotate(28deg)', opacity: '0' },
                },
                'orbit-spin': {
                    to: { transform: 'rotateY(360deg)' },
                },
                'grid-flow': {
                    '0%': { backgroundPosition: '0 0' },
                    '100%': { backgroundPosition: '0 64px' },
                },
            },
            animation: {
                float: 'float 6s ease-in-out infinite',
                shimmer: 'shimmer 1.6s infinite',
                'orbit-spin': 'orbit-spin 24s linear infinite',
                'orbit-sway': 'orbit-sway 18s ease-in-out infinite alternate',
                twinkle: 'twinkle 5s ease-in-out infinite',
                shoot: 'shoot 12s linear infinite',
                'drift-a': 'drift-a 14s ease-in-out infinite',
                'drift-b': 'drift-b 18s ease-in-out infinite',
                'grid-flow': 'grid-flow 3s linear infinite',
            },
        },
    },
    plugins: [],
}
