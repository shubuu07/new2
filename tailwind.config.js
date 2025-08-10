/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './App.{js,jsx,ts,tsx}',
        './src/**/*.{js,jsx,ts,tsx}',
        './navigation/**/*.{js,jsx,ts,tsx}',
    ],
    theme: {
        extend: {
            fontFamily: {
                lex: ['Lexend-Regular'],
                lexMed: ['Lexend-Medium'],
                lexSemi: ['Lexend-SemiBold'],
                lexBold: ['Lexend-Bold'],
                lexBlack: ['Lexend-ExtraBold']
            },
            backgroundColor: {
                primary: '#256fef',
                secondary: 'rgb(252, 124, 59)',
                'light-black': '#162522',
                'slate1': '#eff2fa',
                'slate2': '#EFF2F9',
                'light-dark': '#9ca3af',
            },
            textColor: {
                primary: '#256fef',
                'slate1': '#eff2fa',
                'light-black': '#162522',
                'light-white': '#F9F9F9',
                'light-white1': '#ECEDF1',
                'light-dark': '#9ca3af',
            },
            borderColor: {
                primary: '#256fef',
                'slate1': '#eff2fa',
                'light-black': '#162522',
                'light-white': '#F9F9F9',
                'light-white1': '#ECEDF1',
                'light-dark': '#9ca3af',
            },
        },
    },
    plugins: [],
};
