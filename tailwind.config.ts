import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'school-blue': '#1352CC',
        'school-blue-deep': '#081640',
        'school-blue-mid': '#1B6FE8',
        'school-blue-light': '#E8F1FD',
        'school-blue-sky': '#38C2F5',
        'school-pink': '#E91E8C',
        'school-pink-dark': '#B5006E',
        'school-pink-light': '#FDE8F4',
        'school-ink': '#0D1B40',
        'school-ink-muted': '#5A6A8A',
        'school-cream': '#FFFDF8',
        'school-border': '#DDE6F8',
      },
      fontFamily: {
        display: ['var(--font-baloo)', 'sans-serif'],
        body: ['var(--font-nunito)', 'sans-serif'],
      },
      keyframes: {
        heroFloat: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '40%': { transform: 'translateY(-22px) rotate(4deg)' },
          '70%': { transform: 'translateY(-10px) rotate(-2deg)' },
        },
        heroFloatSlow: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-28px) scale(1.04)' },
        },
        shimmerBtn: {
          to: { backgroundPosition: '200% center' },
        },
        gradMove: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        activityBounce: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.28)' },
        },
        fadeSlideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'hero-float': 'heroFloat 8s ease-in-out infinite',
        'hero-float-slow': 'heroFloatSlow 10s ease-in-out infinite',
        'shimmer-btn': 'shimmerBtn 3s linear infinite',
        'grad-move': 'gradMove 5s ease infinite',
        'activity-bounce': 'activityBounce .5s cubic-bezier(.34,1.56,.64,1)',
        'fade-slide-up': 'fadeSlideUp .6s cubic-bezier(.16,1,.3,1) both',
      },
      boxShadow: {
        'card': '0 4px 20px rgba(13,27,64,.08)',
        'card-hover': '0 12px 40px rgba(13,27,64,.16)',
        'pink': '0 8px 28px rgba(233,30,140,.28)',
        'blue': '0 8px 28px rgba(19,82,204,.28)',
      },
    },
  },
  plugins: [],
};

export default config;
