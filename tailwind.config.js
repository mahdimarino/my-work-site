/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08080a',
        panel: '#111114',
        panel2: '#17171b',
        line: '#26262c',
        fog: '#8b8b95',
        chalk: '#eeeef1',
        amber: {
          DEFAULT: '#e8a33d',
          soft: '#f2c380',
        },
        violet: {
          DEFAULT: '#7c6cf0',
          soft: '#a89bff',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'skyline-glow':
          'radial-gradient(120% 120% at 50% 0%, rgba(124,108,240,0.18) 0%, rgba(8,8,10,0) 55%), radial-gradient(80% 60% at 85% 20%, rgba(232,163,61,0.14) 0%, rgba(8,8,10,0) 60%)',
      },
    },
  },
  plugins: [],
}
