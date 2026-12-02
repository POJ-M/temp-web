/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,ts}'],
  theme: {
    extend: {
      colors: {
        jr: {
          crimson: '#880E1B',
          crimsonHover: '#6B0B15',
          crimsonLight: '#FFF1F2',
          navy: '#0B2545',
          royal: '#134E8E',
          gold: '#C98A19',
          goldDark: '#9A6409',
          goldLight: '#FEF9EE',
          bgLight: '#F8F9FA',
          cardBg: '#FFFFFF',
          border: '#E2E8F0',
          textDark: '#1E293B',
          textMuted: '#64748B',
        },
      },
      fontFamily: {
        // Cinzel has no Tamil glyphs, so Tamil text in serif headings falls back to Noto Sans Tamil.
        serif: ['Cinzel', 'Noto Sans Tamil', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Noto Sans Tamil', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'sans-serif'],
      },
      boxShadow: {
        'jr-card': '0 4px 20px -2px rgba(136, 14, 27, 0.06), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
        'jr-dropdown': '0 12px 30px -4px rgba(11, 37, 69, 0.16), 0 4px 10px rgba(0, 0, 0, 0.05)',
        'jr-floating': '0 20px 40px -6px rgba(136, 14, 27, 0.22)',
      },
    },
  },
  plugins: [],
};
