const accent = 'rgb(var(--accent-rgb) / <alpha-value>)';
const shades = Object.fromEntries([50,100,200,300,400,500,600,700,800,900,950].map(level => [level, accent]));

module.exports = {
  content: ['./src/**/*.{html,ts,scss}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        blue: shades, cyan: shades, purple: shades, amber: shades, emerald: shades, green: shades,
        slate: { 200:'var(--ink)', 300:'var(--ink)', 400:'var(--secondary)', 500:'var(--muted)', 600:'var(--muted)', 700:'var(--rule)', 800:'var(--surface)' },
        dark: { 900:'var(--base)', 800:'var(--surface)', 700:'var(--rule)' }
      },
      fontFamily: {
        display: ['Source Serif 4', 'Georgia', 'serif'],
        body: ['Instrument Sans', 'Arial', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace']
      }
    }
  }
};
