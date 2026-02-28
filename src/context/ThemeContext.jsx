import React, { createContext, useState, useMemo } from 'react';
import { createTheme } from '@mui/material/styles';

// This is the "Ice & Ink" theme we designed earlier, now with both light and dark palettes.
const getDesignTokens = (mode) => ({
  palette: {
    mode, // This can be 'light' or 'dark'
    ...(mode === 'light'
      ? { // Palette values for light mode
          primary: { main: '#406E86' }, // Slate Blue
          background: { default: '#BDC1C8', paper: '#E0E3E7' },
          text: { primary: '#162735', secondary: '#406E86' },
          // --- NEW: Scrollbar colors for Light Mode ---
          scrollbar: {
            track: 'transparent', // A light grey for the track
            thumb: '#424242', // A darker grey for the thumb
            thumbHover: '#757575' // Even darker on hover
          }
        }
      : { // Palette values for dark mode
          primary: { main: '#94B3CA' }, // Cornflower Blue
           background: { default: '#162735', paper: '#1E2F40' },
          text: { primary: '#BDC1C8', secondary: '#9ABBCB' },
          // --- NEW: Scrollbar colors for Dark Mode ---
          scrollbar: {
            track: 'transparent', // A very dark grey for the track
            thumb: '#9e9e9e', // A lighter grey for the thumb
            thumbHover: '#616161' // Even lighter on hover
          }
        }),
  },
  typography: {
    fontFamily: ['sans-serif'].join(','),
  },
});

// 1. Create the context
export const ThemeContext = createContext({
  toggleColorMode: () => {},
});

// 2. Create the provider component
export function ThemeContextProvider({ children }) {
  const [mode, setMode] = useState('dark'); // Default to dark mode

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
    }),
    [],
  );

  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  return (
    <ThemeContext.Provider value={colorMode}>
      {/* This passes the generated theme to Material-UI, not our context */}
      {children(theme)}
    </ThemeContext.Provider>
  );
}