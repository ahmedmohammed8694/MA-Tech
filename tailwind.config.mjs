/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--bg-primary)",
                foreground: "var(--text-primary)",
                primary: {
                    DEFAULT: "var(--accent-cyan)",
                    dim: "var(--accent-cyan-dim)",
                },
                secondary: {
                    DEFAULT: "var(--bg-secondary)",
                },
                accent: {
                    cyan: "var(--accent-cyan)",
                    gold: "var(--accent-gold)",
                    blue: "var(--accent-blue)",
                },
                border: {
                    subtle: "var(--border-subtle)",
                    medium: "var(--border-medium)",
                    bright: "var(--border-bright)",
                },
            },
            borderRadius: {
                lg: "var(--radius-lg)",
                md: "var(--radius-md)",
                sm: "var(--radius-sm)",
            },
            animation: {
                'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
                'float': 'float 4s ease-in-out infinite',
            },
            keyframes: {
                pulseGlow: {
                    '0%, 100%': { boxShadow: '0 0 15px rgba(0, 210, 255, 0.3), 0 0 40px rgba(0, 210, 255, 0.1)' },
                    '50%': { boxShadow: '0 0 30px rgba(0, 210, 255, 0.6), 0 0 80px rgba(0, 210, 255, 0.25)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-12px)' },
                },
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
}
