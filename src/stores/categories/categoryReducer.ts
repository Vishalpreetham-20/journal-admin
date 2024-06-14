import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CategoryState {
  categoryData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: CategoryState = {
                                categoryData: [],
                                loading: false,
                                error: null,
                            };



const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {
    categoryListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    categoryListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.categoryData = action.payload;
    },
    categoryListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { categoryListRequest, categoryListSuccess, categoryListFailure } = categorySlice.actions;
export default categorySlice.reducer;