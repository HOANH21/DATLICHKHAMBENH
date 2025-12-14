/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Bảng màu mới - Cyan to Teal gradient
                'primary-cyan': '#7DD3C0',
                'primary-teal': '#4DB8AC',
                'primary-light': '#A8E6CF',
                'primary-dark': '#2D9B8D',
                'accent-cyan': '#6DD5ED',
                'accent-blue': '#2193B0',
                'soft-gray': '#F5F5F5',
                'text-dark': '#424242',
                'text-light': '#757575',
                primary: {
                    50: '#E0F7F4',
                    100: '#B3EDE5',
                    200: '#80E2D4',
                    300: '#4DD7C3',
                    400: '#26CFB6',
                    500: '#00C7A9', // Main cyan-teal
                    600: '#00B199',
                    700: '#009A85',
                    800: '#008271',
                    900: '#00604F',
                },
                secondary: {
                    50: '#E1F5FE',
                    100: '#B3E5FC',
                    200: '#81D4FA',
                    300: '#4FC3F7',
                    400: '#29B6F6',
                    500: '#03A9F4',
                    600: '#039BE5',
                    700: '#0288D1',
                    800: '#0277BD',
                    900: '#01579B',
                },
            },
            fontFamily: {
                'poppins': ['Poppins', 'sans-serif'],
                'inter': ['Inter', 'sans-serif'],
                'mulish': ['Mulish', 'sans-serif'],
            },
            borderRadius: {
                'xl': '1rem',
                '2xl': '1.5rem',
                '3xl': '2rem',
            },
            boxShadow: {
                'soft': '0 8px 30px rgba(0, 0, 0, 0.08)',
                'soft-lg': '0 12px 40px rgba(0, 0, 0, 0.12)',
                'primary': '0 4px 15px rgba(0, 199, 169, 0.3)',
                'primary-lg': '0 6px 20px rgba(0, 199, 169, 0.4)',
                'cyan': '0 4px 15px rgba(125, 211, 192, 0.3)',
                'cyan-lg': '0 6px 20px rgba(125, 211, 192, 0.4)',
            },
            backgroundImage: {
                'gradient-primary': 'linear-gradient(135deg, #6DD5ED 0%, #2193B0 100%)',
                'gradient-primary-soft': 'linear-gradient(135deg, #A8E6CF 0%, #7DD3C0 100%)',
                'gradient-primary-dark': 'linear-gradient(135deg, #2193B0 0%, #00604F 100%)',
            },
            scale: {
                '102': '1.02',
            },
        },
    },
    plugins: [],
}
