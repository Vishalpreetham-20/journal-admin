import { createSlice } from '@reduxjs/toolkit';
let initialState = {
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
        journalHighlightListSuccess: (state, action) => {
            state.loading = false;
            state.journalHighlightData = action.payload;
        },
        journalHighlightListFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});
export const { journalHighlightListRequest, journalHighlightListSuccess, journalHighlightListFailure } = journalHighlightSlice.actions;
export default journalHighlightSlice.reducer;
