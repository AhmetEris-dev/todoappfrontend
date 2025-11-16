import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../index';

export interface UIState {
  themeMode: 'light' | 'dark';
}

const initialState: UIState = {
  themeMode: 'light',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.themeMode = state.themeMode === 'light' ? 'dark' : 'light';
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.themeMode = action.payload;
    },
  },
});

export const { toggleTheme, setTheme } = uiSlice.actions;

// ✅ Bu iki selector’u ekle (Navbar bunları kullanıyor)
export const selectThemeMode = (state: RootState) => state.ui.themeMode;

export default uiSlice.reducer;
