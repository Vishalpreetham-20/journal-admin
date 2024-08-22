import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface JournalHighlightState {
  journalHighlightData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: JournalHighlightState = {
                                journalHighlightData: [],
                                loading: false,
                                error: null,
                            };



const journalHighlightSlice = createSlice({
  name: 'journalHighlight',
  initialState,
  reducers: {
    journalHighlightListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    journalHighlightListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.journalHighlightData = action.payload;
    },
    journalHighlightListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { journalHighlightListRequest, journalHighlightListSuccess, journalHighlightListFailure } = journalHighlightSlice.actions;
export default journalHighlightSlice.reducer;