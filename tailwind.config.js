/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/components/**/*.{js,ts,jsx,tsx}',
    './src/app/**/*.{js,ts,jsx,tsx}',
    './src/**/*.stories.@(js|jsx|ts|tsx)', // добавьте все сторис для tailwind
    './.storybook/**/*.{js,ts,jsx,tsx}',  // добавьте это если есть css классы в конфиге storybook
  
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF5A30',
        secondary: '#9333ea',
        accent: '#f59e0b',
      },
      fontFamily: {
        sans: ['Ubuntu',, 'ui-sans-serif', 'system-ui'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
