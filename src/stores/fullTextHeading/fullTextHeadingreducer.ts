import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FulltextHeadingState {
  fullTextHeadingData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: FulltextHeadingState = {
                                fullTextHeadingData: [],
                                loading: false,
                                error: null,
                            };



const fullTextHeadingSlice = createSlice({
  name: 'fullTextHeading',
  initialState,
  reducers: {
    fullTextHeadingRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fullTextHeadingSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.fullTextHeadingData = action.payload;
    },
    fullTextHeadingFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fullTextHeadingRequest, fullTextHeadingSuccess, fullTextHeadingFailure } = fullTextHeadingSlice.actions;
export default fullTextHeadingSlice.reducer;