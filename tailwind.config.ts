import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

export default {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Primary Colors - Spec v1.0
                'xeroso-orange': '#FF6B35',
                'xeroso-orange-dark': '#E55A2B',
                'xeroso-amber': '#D4A574',
                'xeroso-gray': '#2C3E50',
                'xeroso-green': '#4ECDC4',
                // Neutrals
                'cream-warm': '#FFF8E7',
                'charcoal': '#1A1A1A',
                'gray-soft': '#E8E8E8',
            },
            fontFamily: {
                'poppins': ['var(--font-poppins)', 'sans-serif'],
                'inter': ['var(--font-inter)', 'sans-serif'],
            },
            borderRadius: {
                'button': '24px',
                'card-primary': '16px',
                'card-secondary': '12px',
                'input': '8px',
            },
            boxShadow: {
                'card': '0 4px 12px rgba(0,0,0,0.08)',
                'highlight': '0 8px 24px rgba(0,0,0,0.12)',
                'interaction': '0 12px 32px rgba(0,0,0,0.16)',
                'orange': '0 4px 12px rgba(255,107,53,0.3)',
                'glass': '0 8px 32px rgba(0,0,0,0.1), inset 0 1px 0 rgba(255,255,255,0.4)',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 4s ease-in-out infinite',
                'breathe': 'breathe 3s ease-in-out infinite',
                'spin-slow': 'spinSlow 12s linear infinite',
                'bounce-in': 'bounceIn 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                'fade-in-up': 'fadeInUp 0.5s ease-out',
                'glow-pulse': 'glowPulse 2.5s ease-in-out infinite',
            },
            spacing: {
                '18': '4.5rem',
                '22': '5.5rem',
            },
        },
    },
    plugins: [
        plugin(function ({ addUtilities }) {
            addUtilities({
                '.scrollbar-hide': {
                    '-ms-overflow-style': 'none',
                    'scrollbar-width': 'none',
                    '&::-webkit-scrollbar': {
                        display: 'none',
                    },
                },
            });
        }),
    ],
} satisfies Config;
