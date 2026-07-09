/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary: Deep walnut/cedar brown inspired by Kashmiri wood carving
        primary: {
          50: '#f5f0eb',
          100: '#e8ddd0',
          200: '#d4c0a8',
          300: '#bca07d',
          400: '#a8875a',
          500: '#8b6f47',
          600: '#6d5738',
          700: '#4a3728',
          800: '#3a2b1f',
          900: '#2a1f16',
          950: '#1a120d',
        },
        // Accent: Antique gold / vintage brass
        accent: {
          50: '#fbf7ed',
          100: '#f5edcf',
          200: '#ecd99e',
          300: '#e1c36d',
          400: '#d7ad45',
          500: '#c99a2e',
          600: '#a87d24',
          700: '#8b6914',
          800: '#6d5218',
          900: '#5a4418',
          950: '#33250b',
        },
        // Warm: Cream, wool, stone textures
        warm: {
          50: '#fefcf8',
          100: '#fcf7ed',
          200: '#f8edd3',
          300: '#f0dca8',
          400: '#e5c77a',
          500: '#d4a84e',
          600: '#b8893a',
          700: '#8b6914',
          800: '#6d5218',
          900: '#5a4418',
          950: '#33250b',
        },
        // Dark: Deep charcoal/black-brown
        dark: {
          50: '#f6f5f4',
          100: '#e7e5e2',
          200: '#d1cdc8',
          300: '#b0aaa2',
          400: '#8c847a',
          500: '#71695f',
          600: '#5c5550',
          700: '#4c4642',
          800: '#423c39',
          900: '#2d2826',
          950: '#1a1614',
        },
        // Light: Soft cream/off-white
        light: {
          50: '#fefdfb',
          100: '#fdf9f2',
          200: '#f9f0df',
          300: '#f3e2c4',
          400: '#ebcea1',
          500: '#e0b47c',
          600: '#d49a5b',
          700: '#b87d40',
          800: '#9a6536',
          900: '#7f532f',
          950: '#432a17',
        },
        // Fur: Natural goat fur tones
        fur: {
          50: '#faf8f6',
          100: '#f2eee8',
          200: '#e4dad0',
          300: '#d1c0b0',
          400: '#bba08a',
          500: '#a8886e',
          600: '#9a755c',
          700: '#81624d',
          800: '#6a5144',
          900: '#58453a',
          950: '#2f241e',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Display: Hero-level typography — serif, dramatic, generous
        'display-xl': ['6rem', { lineHeight: '0.95', letterSpacing: '-0.03em' }],     // 96px — Hero headline (desktop)
        'display-lg': ['4.5rem', { lineHeight: '1', letterSpacing: '-0.03em' }],      // 72px — Hero headline (mobile)
        'display-md': ['3.5rem', { lineHeight: '1.05', letterSpacing: '-0.02em' }],   // 56px — Page headers, stat numbers

        // Heading: Section-level typography — serif, structured, deliberate
        'heading-xl': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],      // 48px — Major section headers
        'heading-lg': ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.01em' }],  // 36px — Section headers
        'heading-md': ['1.75rem', { lineHeight: '1.25', letterSpacing: '-0.01em' }],  // 28px — Card / product titles
        'heading-sm': ['1.25rem', { lineHeight: '1.35', letterSpacing: '0' }],        // 20px — Small card titles, nav brand

        // Body: Paragraph-level typography — sans-serif, highly readable
        'body-lg': ['1.125rem', { lineHeight: '1.6', letterSpacing: '0' }],           // 18px — Hero subtitle, prominent body
        'body-md': ['1rem', { lineHeight: '1.6', letterSpacing: '0' }],               // 16px — Standard body text
        'body-sm': ['0.875rem', { lineHeight: '1.55', letterSpacing: '0' }],          // 14px — Secondary / supporting text

        // Caption: Smallest utility — labels, metadata, legal
        'caption': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.05em' }],       // 12px — Labels, meta, badges
      },
      zIndex: {
        '15': '15',
      },
      spacing: {
        'section': '6rem',
        'section-lg': '8rem',
        'section-xl': '10rem',
      },
      borderRadius: {
        'soft': '0.375rem',
        'smooth': '0.75rem',
        'gentle': '1rem',
        'round': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.06), 0 2px 6px -2px rgba(0, 0, 0, 0.03)',
        'elegant': '0 4px 25px -5px rgba(0, 0, 0, 0.08), 0 2px 10px -4px rgba(0, 0, 0, 0.03)',
        'premium': '0 8px 40px -8px rgba(0, 0, 0, 0.12), 0 4px 16px -6px rgba(0, 0, 0, 0.04)',
        'warm': '0 4px 20px -6px rgba(74, 55, 40, 0.15)',
        'hover': '0 12px 45px -10px rgba(0, 0, 0, 0.15), 0 4px 20px -8px rgba(0, 0, 0, 0.05)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(1.5rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-2rem)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'fade-in-right': {
          '0%': { opacity: '0', transform: 'translateX(2rem)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(3rem)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-0.5rem)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'accordion-down': {
          '0%': { maxHeight: '0', opacity: '0' },
          '100%': { maxHeight: '40rem', opacity: '1' },
        },
        'accordion-up': {
          '0%': { maxHeight: '40rem', opacity: '1' },
          '100%': { maxHeight: '0', opacity: '0' },
        },
        'modal-in': {
          '0%': { opacity: '0', transform: 'scale(0.96) translateY(1rem)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.8s ease-out forwards',
        'fade-in-left': 'fade-in-left 0.8s ease-out forwards',
        'fade-in-right': 'fade-in-right 0.8s ease-out forwards',
        'scale-in': 'scale-in 0.5s ease-out forwards',
        'slide-up': 'slide-up 0.8s ease-out forwards',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'spin-slow': 'spin-slow 12s linear infinite',
        'accordion-down': 'accordion-down 0.4s ease-out forwards',
        'accordion-up': 'accordion-up 0.4s ease-out forwards',
        'modal-in': 'modal-in 0.4s ease-out forwards',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
