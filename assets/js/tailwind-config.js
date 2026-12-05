tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['Manrope', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif']
      },
      colors: {
        forest: {
          950: '#091510',
          900: '#11241C',
          850: '#162E24',
          800: '#1B3B2E',
          700: '#254D3D',
          600: '#336350'
        },
        sand: {
          50: '#FAF6EE',
          100: '#F3ECE1',
          200: '#E8DCCB',
          300: '#D8C5AC',
          400: '#C3A988',
          500: '#A98B66'
        },
        terracotta: {
          400: '#D27654',
          500: '#B85D3B',
          600: '#9A482A',
          700: '#7E3920'
        },
        gold: {
          300: '#E5CD96',
          400: '#D1B06C',
          500: '#C49D52',
          600: '#A17D37'
        },
        ivory: '#FBF8F3',
        'ivory-muted': '#F5EFE6',
        ink: '#14261E',
        'ink-muted': '#4C5D55'
      }
    }
  }
};
