/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: 'hsl(160, 70%, 45%)',
        primary: 'hsl(210, 70%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        background: 'hsl(0, 0%, 98%)',
        'text-primary': 'hsl(220, 15%, 25%)',
        'text-secondary': 'hsl(220, 15%, 50%)',
        dark: {
          surface: 'hsl(222, 84%, 4.9%)',
          background: 'hsl(222, 84%, 3%)',
          border: 'hsl(217, 32%, 17%)',
          card: 'hsl(222, 84%, 6%)',
          'text-primary': 'hsl(210, 40%, 98%)',
          'text-secondary': 'hsl(215, 20.2%, 65.1%)',
        }
      },
      borderRadius: {
        'lg': '1rem',
        'md': '0.625rem',
        'sm': '0.375rem',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 12px 32px hsla(0, 0%, 0%, 0.16)',
      },
      spacing: {
        'lg': '1.25rem',
        'md': '0.75rem',
        'sm': '0.5rem',
        'xl': '2rem',
      },
      transitionTimingFunction: {
        'custom': 'cubic-bezier(0.22,1,0.36,1)',
      },
    },
  },
  plugins: [],
}