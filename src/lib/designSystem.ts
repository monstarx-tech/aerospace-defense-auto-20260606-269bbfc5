export const designSystem = {
  colors: {
    bg: '#05070B',
    text: '#E5E8F0',
    accent: '#6EE7FF',
    secondary: '#1B2331'
  },
  
  typography: {
    display: {
      fontFamily: '"Cormorant Garamond", serif',
      weights: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700
      }
    },
    body: {
      fontFamily: '"IBM Plex Sans", sans-serif',
      weights: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600
      }
    }
  },
  
  spacing: {
    baseUnit: 4,
    rhythm: {
      small: 8,
      medium: 16,
      large: 24,
      xlarge: 32,
      section: {
        desktop: '80px 96px',
        mobile: '40px 56px'
      }
    }
  },
  
  borders: {
    hairline: '1px solid rgba(229, 232, 240, 0.1)'
  }
};

export default designSystem;