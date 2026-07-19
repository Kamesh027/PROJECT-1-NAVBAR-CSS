/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FBF6EE',
        background: '#FFFFFF',
        foreground: '#111111',
        'muted-foreground': '#4B4B4B',
        coral: '#FF6B6B',
        gold: '#F5B400',
        border: '#E7E1D6',
        'urgency-yellow': '#FACC15',
        'urgency-red': '#DC2626',
        'cyan-cta': '#22D3EE',
        'deep-navy': '#020617',
        sky: '#0EA5E9',
      },
      fontFamily: {
        display: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'card': '1.5rem',
        'card-lg': '2rem',
        'button': '0.75rem',
      },
      boxShadow: {
        'card': '0 10px 30px -8px rgba(0,0,0,0.25)',
      },
      keyframes: {
        jump: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        dance: {
          '0%,100%': { transform: 'rotate(-2deg) scale(1)' },
          '50%': { transform: 'rotate(2deg) scale(1.03)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        jump: 'jump 1s ease-in-out infinite',
        dance: 'dance 0.8s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
      },
    },
  },
  plugins: [],
}
