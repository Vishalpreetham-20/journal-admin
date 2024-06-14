import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SubCategoryState {
  subcategoryData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: SubCategoryState = {
                                subcategoryData: [],
                                loading: false,
                                error: null,
                            };



const subcategorySlice = createSlice({
  name: 'subcategory',
  initialState,
  reducers: {
    subcategoryListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    subcategoryListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.subcategoryData = action.payload;
    },
    subcategoryListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { subcategoryListRequest, subcategoryListSuccess, subcategoryListFailure } = subcategorySlice.actions;
export default subcategorySlice.reducer;