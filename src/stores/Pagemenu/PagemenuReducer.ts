import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PageMenuState {
  pageMenuData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: PageMenuState = {
                                    pageMenuData: [],
                                    loading: false,
                                    error: null,
                                  };



const PageMenuSlice = createSlice({
  name: 'pagemenu',
  initialState,
  reducers: {
    pageMenuListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    pageMenuListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.pageMenuData = action.payload;
    },
    pageMenuListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { pageMenuListRequest, pageMenuListSuccess, pageMenuListFailure } = PageMenuSlice.actions;
export default PageMenuSlice.reducer;