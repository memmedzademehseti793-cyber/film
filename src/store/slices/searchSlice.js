import { createSlice } from '@reduxjs/toolkit';

const searchSlice = createSlice({
  name: 'search',
  initialState: {
    query: '',
    dropdownOpen: false,
  },
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload;
      state.dropdownOpen = action.payload.length > 0;
    },
    clearQuery: (state) => {
      state.query = '';
      state.dropdownOpen = false;
    },
    closeDropdown: (state) => {
      state.dropdownOpen = false;
    },
    openDropdown: (state) => {
      if (state.query.length > 0) state.dropdownOpen = true;
    },
  },
});

export const { setQuery, clearQuery, closeDropdown, openDropdown } = searchSlice.actions;
export default searchSlice.reducer;
