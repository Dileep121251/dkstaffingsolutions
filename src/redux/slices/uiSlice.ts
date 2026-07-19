import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  navScrolled: boolean;
  mobileMenuOpen: boolean;
  activeSection: string;
  formSubmitStatus: 'idle' | 'loading' | 'success' | 'error';
}

const initialState: UIState = {
  navScrolled: false,
  mobileMenuOpen: false,
  activeSection: 'home',
  formSubmitStatus: 'idle',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setNavScrolled: (state, action: PayloadAction<boolean>) => {
      state.navScrolled = action.payload;
    },
    setMobileMenuOpen: (state, action: PayloadAction<boolean>) => {
      state.mobileMenuOpen = action.payload;
    },
    setActiveSection: (state, action: PayloadAction<string>) => {
      state.activeSection = action.payload;
    },
    setFormSubmitStatus: (state, action: PayloadAction<UIState['formSubmitStatus']>) => {
      state.formSubmitStatus = action.payload;
    },
  },
});

export const { setNavScrolled, setMobileMenuOpen, setActiveSection, setFormSubmitStatus } = uiSlice.actions;
export default uiSlice.reducer;
