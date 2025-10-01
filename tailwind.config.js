/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 토스 브랜드 컬러
        'toss-blue': '#0064FF',
        'toss-dark': '#1B1C1E',
        'toss-success': '#00C853',
        'toss-error': '#FF3B30',
        'toss-background': '#F9FAFB',
        'toss-text-primary': '#191F28',
        'toss-text-secondary': '#4E5968',
        'toss-border': '#E5E8EB',
      },
      fontFamily: {
        pretendard: ['Pretendard', 'system-ui', '-apple-system', 'sans-serif'],
      },
      aspectRatio: {
        'kiosk': '9 / 16', // 세로형 키오스크 비율
      },
    },
  },
  plugins: [],
}

