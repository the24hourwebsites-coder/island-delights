/** @type {import('tailwindcss').Config} */
// Brand tokens live here AND as CSS variables in src/index.css.
// Edit a colour or font once, it updates everywhere.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        green: {
          900: '#0E4429', // deep — dark sections, footer, headings on light
          700: '#12652E', // primary brand green — buttons, accents
          500: '#1E874A', // hover / secondary / "fresh" cues
        },
        gold: {
          500: '#F2B705', // primary CTA fill, prices, badges
          300: '#FBD35B', // gold hover / soft highlight
        },
        scotch: {
          600: '#D6472A', // spice / heat, sale tags — rare punch
        },
        charcoal: {
          950: '#141210', // warm near-black body text / dark overlays
        },
        cream: {
          50: '#FBF6EC', // page background
          100: '#F3EAD8', // alternating section background
        },
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'sans-serif'],
        body: ['"Plus Jakarta Sans Variable"', 'system-ui', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        card: '16px',
      },
      boxShadow: {
        card: '0 12px 30px -12px rgba(20, 18, 16, 0.25)',
        lift: '0 20px 45px -18px rgba(20, 18, 16, 0.4)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}
