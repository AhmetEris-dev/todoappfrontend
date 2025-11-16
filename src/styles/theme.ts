import { createTheme, Theme } from '@mui/material/styles';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1976d2' },
    secondary: { main: '#9c27b0' },
    background: { default: '#f9f9f9', paper: '#ffffff' },
  },
});

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#90caf9' },
    secondary: { main: '#ce93d8' },
    background: { default: '#121212', paper: '#1d1d1d' },
  },
});

export function useAppTheme(): Theme {
  const mode = useSelector((state: RootState) => state.ui.themeMode);
  return mode === 'dark' ? darkTheme : lightTheme;
}
