/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: "#1E3A8A", // Blue
                secondary: "#FFFFFF", // White
                success: "#22C55E", // Green for correct answers
                danger: "#EF4444", // Red for incorrect answers
            }
        },
    },
    plugins: [],
}
