module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: '#FFD600',
          black: '#000000',
          white: '#FFFFFF'
        }
      }
    }
  },
  plugins: []
};
