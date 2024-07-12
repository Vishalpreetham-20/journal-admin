import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface journalState {
  journalData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: journalState = {
                                    journalData: [],
                                    loading: false,
                                    error: null,
                                  };



const journalSlice = createSlice({
  name: 'journal',
  initialState,
  reducers: {
    journalListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    journalListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.journalData = action.payload;
    },
    journalListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { journalListRequest, journalListSuccess, journalListFailure } = journalSlice.actions;
export default journalSlice.reducer;