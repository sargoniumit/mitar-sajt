module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FAF4EC',
          100: '#F0E4D3',
          200: '#DFC3A0',
          500: '#A66326',
          600: '#A66326',
          700: '#874E1B',
          900: '#3D2A18',
        },
        cream: '#FAF8F5',
        sand: '#F2EDE4',
        ink: '#1F1D1A',
        muted: '#5C554C',
        line: '#E6DFD5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
