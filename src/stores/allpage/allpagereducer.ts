import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AllPageState {
  allpageData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: AllPageState = {
                                allpageData: [],
                                loading: false,
                                error: null,
                            };



const allPageSlice = createSlice({
  name: 'allpage',
  initialState,
  reducers: {
    allpageListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    allpageListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.allpageData = action.payload;
    },
    allpageListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { allpageListRequest, allpageListSuccess, allpageListFailure } = allPageSlice.actions;
export default allPageSlice.reducer;