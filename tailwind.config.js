/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                charcoal: {
                    900: '#121212',
                    800: '#1e1e1e',
                    700: '#2a2a2a',
                },
                elevator: {
                    light: '#fde047', // warm yellow
                    gold: '#d97706',  // gold accents
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
