/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",       // Root App file
      "./src/screens/**/*.{js,jsx,ts,tsx}", // All screens
    "./src/components/**/*.{js,jsx,ts,tsx}",  // All files in src folder
  ],
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        secondary: '#6B7280',
        accent: '#3B82F6',
        success: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
      },
    },
  },
  presets: [require("nativewind/preset")],
  plugins: [],
};
