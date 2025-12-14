/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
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
                admin: '#00C7A9',
                doctor: '#2193B0',
                receptionist: '#FFB74D',
                manager: '#7DD3C0',
            },
            backgroundImage: {
                'gradient-primary': 'linear-gradient(135deg, #6DD5ED 0%, #2193B0 100%)',
                'gradient-cyan': 'linear-gradient(135deg, #A8E6CF 0%, #7DD3C0 100%)',
                'gradient-teal': 'linear-gradient(135deg, #2193B0 0%, #00604F 100%)',
            },
        },
    },
    plugins: [],
}
