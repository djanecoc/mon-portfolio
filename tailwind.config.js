/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Warm editorial palette
                base: '#f5f1ea',
                surface: '#ffffff',
                ink: '#111014',
                muted: '#5e5a54',
                line: '#ded7cd',
                accent: '#e4572e',
                accent2: '#1f7a8c',
                highlight: '#f2c14e'
            },
            fontFamily: {
                sans: ['Sora', 'system-ui', 'sans-serif'],
                serif: ['Fraunces', 'Georgia', 'serif']
            },
            animation: {
                'fade-in': 'fadeIn 0.7s ease-out forwards',
                'slide-up': 'slideUp 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
                'scale-in': 'scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.95)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                }
            }
        },
    },
    plugins: [],
}
