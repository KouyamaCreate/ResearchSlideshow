/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#f8f8f8',
        foreground: '#181818',
        primary: '#33b3dd',
        secondary: '#8fe4f4',
        darkgray: '#303030',
        gray: '#808080',
        lightgray: '#e0e0e0',
      },
      fontFamily: {
        'sans': ['"Inter Tight"', 'ryo-gothic-plusn', '"Noto Sans JP"', '-apple-system', 'BlinkMacSystemFont', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      fontWeight: {
        'regular-ryo': '400',
        'bold-ryo': '700',
        'regular-inter': '500',
        'bold-inter': '600',
      },
      fontSize: {
        // H1: PC=40px, SP=28px
        'h1': ['2.5rem', { lineHeight: '1.5', letterSpacing: '0.001em' }],
        'h1-sm': ['1.75rem', { lineHeight: '1.5', letterSpacing: '0.001em' }],
        
        // H2: PC=32px, SP=20px
        'h2': ['2rem', { lineHeight: '1.5', letterSpacing: '0.004em' }],
        'h2-sm': ['1.25rem', { lineHeight: '1.5', letterSpacing: '0.004em' }],
        
        // H3: PC=24px, SP=20px
        'h3': ['1.5rem', { lineHeight: '1.33', letterSpacing: '0.007em' }],
        'h3-sm': ['1.25rem', { lineHeight: '1.5', letterSpacing: '0.007em' }],
        
        // H4: PC=18px, SP=16px
        'h4': ['1.125rem', { lineHeight: '1.5', letterSpacing: '0.007em' }],
        'h4-sm': ['1rem', { lineHeight: '1.5', letterSpacing: '0.007em' }],
        
        // Body: PC=14px, SP=13px
        'body': ['0.875rem', { lineHeight: '2', letterSpacing: '0.01em' }],
        'body-sm': ['0.8125rem', { lineHeight: '2', letterSpacing: '0.01em' }],
        
        // Caption: PC=11px, SP=10px
        'caption': ['0.6875rem', { lineHeight: '1.5', letterSpacing: '0.007em' }],
        'caption-sm': ['0.625rem', { lineHeight: '1.5', letterSpacing: '0.007em' }],
      },
      borderRadius: {
        'sm': '0.25rem',
        'md': '0.5rem',
        'lg': '0.75rem',
      },
      screens: {
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
}