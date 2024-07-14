import { createSlice, PayloadAction } from "@reduxjs/toolkit";




const themeSlice = createSlice({
  name: "ThemeMode",
  initialState: false,
  reducers: {
    changetheme: (state, action: PayloadAction<boolean>) => {
      state = action.payload;
      return state;
    },
  },
});

export const { changetheme } = themeSlice.actions;
export const themeMode = themeSlice.reducer;
