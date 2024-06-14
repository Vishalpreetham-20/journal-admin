import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface JournalClassificationState {
  journalClassificationData: any; // Define your user state
  loading: boolean;
  error: string | null;
}

let initialState: JournalClassificationState = {
                                journalClassificationData: [],
                                loading: false,
                                error: null,
                            };



const journaClassificationlSlice = createSlice({
  name: 'journalclassification',
  initialState,
  reducers: {
    journalClassificationListRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    journalClassificationListSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.journalClassificationData = action.payload;
    },
    journalClassificationListFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { journalClassificationListRequest, journalClassificationListSuccess, journalClassificationListFailure } = journaClassificationlSlice.actions;
export default journaClassificationlSlice.reducer;