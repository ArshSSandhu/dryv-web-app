module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f8fbff',
          100: '#eef6ff',
          500: '#0ea5e9', // bright blue
          700: '#0369a1'
        },
        primary: {
          500: '#EF4444' // red CTA
        },
        ui: {
          900: '#1F2937' // cool gray for backgrounds/dividers
        },
        accent: {
          500: '#f59e0b' // bold yellow-ish
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui']
      }
    },
  },
  plugins: [],
}
