/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#23A6F0',
        'text-dark': '#252B42',
        'text-second': '#737373',
        muted: '#BDBDBD',
        success: '#23856D',
        alert: '#E77C40',
        danger: '#E74040',
        'hover-text': '#2A7CC7',
        'light-gray': '#FAFAFA',
        'border-gray': '#E6E6E6',
        disabled: '#8EC2F2',
        star: '#FFCE31',
        'accent-purple': '#977DF4',
        'input-bg': '#F9F9F9',
        'card-overlay': 'rgba(45, 139, 192, 0.75)',
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
      fontSize: {
        h1: ['58px', { lineHeight: '80px', letterSpacing: '0.2px', fontWeight: '700' }],
        h2: ['40px', { lineHeight: '50px', letterSpacing: '0.2px', fontWeight: '700' }],
        h3: ['24px', { lineHeight: '32px', letterSpacing: '0.1px', fontWeight: '700' }],
        h4: ['20px', { lineHeight: '30px', letterSpacing: '0.2px', fontWeight: '400' }],
        h5: ['16px', { lineHeight: '24px', letterSpacing: '0.1px', fontWeight: '700' }],
        h6: ['14px', { lineHeight: '24px', letterSpacing: '0.2px', fontWeight: '700' }],
        link: ['14px', { lineHeight: '24px', letterSpacing: '0.2px', fontWeight: '700' }],
        paragraph: ['14px', { lineHeight: '20px', letterSpacing: '0.2px', fontWeight: '400' }],
        btn: ['14px', { lineHeight: '22px', letterSpacing: '0.2px', fontWeight: '700' }],
        small: ['12px', { lineHeight: '16px', letterSpacing: '0.2px', fontWeight: '400' }],
        'mobile-menu': ['30px', { lineHeight: '45px', letterSpacing: '0.2px', fontWeight: '400' }],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(90deg, #96E9FB 0%, #ABECD6 100%)',
      },
    },
  },
  plugins: [],
}
