import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FulltextState {
  fullTextData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: FulltextState = {
                                fullTextData: [],
                                loading: false,
                                error: null,
                            };



const fullTextSlice = createSlice({
  name: 'fullText',
  initialState,
  reducers: {
    fullTextRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fullTextSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.fullTextData = action.payload;
    },
    fullTextFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fullTextRequest, fullTextSuccess, fullTextFailure } = fullTextSlice.actions;
export default fullTextSlice.reducer;